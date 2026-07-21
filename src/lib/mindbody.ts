/**
 * Mindbody Public API v6 schedule client with franchise-scale caching.
 *
 * - Real sandbox calls when MINDBODY_API_KEY is set (site -99)
 * - Token-bucket rate limiting to protect API quota
 * - Per-location memory cache + stale-while-revalidate + request coalescing
 */

export type ClassSession = {
  id: string;
  locationSlug: string;
  name: string;
  coach: string;
  start: string;
  end: string;
  capacity: number;
  booked: number;
  intensity: "Build" | "Push" | "Peak";
  room: string;
  source?: "mindbody" | "mock";
};

type CacheEntry = {
  data: ClassSession[];
  fetchedAt: number;
  staleAt: number;
  expiresAt: number;
  provider: "mindbody" | "mock";
};

const FRESH_TTL_MS = 90_000;
const STALE_TTL_MS = 300_000;
const RATE_LIMIT_WINDOW_MS = 60_000;
const RATE_LIMIT_MAX = 40;
const MB_BASE = "https://api.mindbodyonline.com/public/v6";

const memoryCache = new Map<string, CacheEntry>();
const inFlight = new Map<string, Promise<{ sessions: ClassSession[]; provider: "mindbody" | "mock" }>>();
const rateBucket = { tokens: RATE_LIMIT_MAX, lastRefill: Date.now() };

const CLASS_NAMES = [
  "ISI Strength Circuit",
  "Engine & Power",
  "Athletic Conditioning",
  "Foundations Lab",
  "MetCon Drive",
  "Mobility + Reset",
];

const COACHES = [
  "Coach Maya",
  "Coach Trent",
  "Coach Aria",
  "Coach Devon",
  "Coach Lena",
  "Coach Kai",
];

function isSandboxConfigured() {
  return Boolean(
    process.env.MINDBODY_USE_SANDBOX !== "false" && process.env.MINDBODY_API_KEY?.trim()
  );
}

function mbHeaders(): HeadersInit {
  return {
    "Api-Key": process.env.MINDBODY_API_KEY!.trim(),
    SiteId: process.env.MINDBODY_SITE_ID?.trim() || "-99",
    "Content-Type": "application/json",
  };
}

function refillTokens() {
  const now = Date.now();
  if (now - rateBucket.lastRefill >= RATE_LIMIT_WINDOW_MS) {
    rateBucket.tokens = RATE_LIMIT_MAX;
    rateBucket.lastRefill = now;
  }
}

function takeToken(): boolean {
  refillTokens();
  if (rateBucket.tokens <= 0) return false;
  rateBucket.tokens -= 1;
  return true;
}

function generateSessions(locationSlug: string, dayOffset: number): ClassSession[] {
  const base = new Date();
  base.setHours(0, 0, 0, 0);
  base.setDate(base.getDate() + dayOffset);
  const slots = [5.5, 6.5, 8, 9.5, 12, 16.5, 17.5, 18.5, 19.5];
  return slots.map((hour, i) => {
    const start = new Date(base);
    start.setHours(Math.floor(hour), (hour % 1) * 60, 0, 0);
    const end = new Date(start.getTime() + 50 * 60_000);
    const capacity = 12;
    const booked = Math.min(capacity, 3 + ((i * 3 + dayOffset * 2 + locationSlug.length) % capacity));
    return {
      id: `${locationSlug}-${dayOffset}-${i}`,
      locationSlug,
      name: CLASS_NAMES[(i + dayOffset) % CLASS_NAMES.length],
      coach: COACHES[(i + locationSlug.length) % COACHES.length],
      start: start.toISOString(),
      end: end.toISOString(),
      capacity,
      booked,
      intensity: (["Build", "Push", "Peak"] as const)[i % 3],
      room: i % 2 === 0 ? "Performance Floor" : "Turf Lane",
      source: "mock" as const,
    };
  });
}

type MbClass = {
  Id?: number;
  ClassDescription?: { Name?: string };
  Staff?: { Name?: string; FirstName?: string; LastName?: string };
  StartDateTime?: string;
  EndDateTime?: string;
  MaxCapacity?: number;
  WebCapacity?: number;
  TotalBooked?: number;
  WebBooked?: number;
  Location?: { Name?: string };
  Resource?: { Name?: string };
};

function mapMindbodyClasses(locationSlug: string, classes: MbClass[]): ClassSession[] {
  return classes
    .filter((c) => c.StartDateTime)
    .map((c, i) => {
      const capacity = c.MaxCapacity || c.WebCapacity || 12;
      const booked = c.TotalBooked ?? c.WebBooked ?? 0;
      const staff =
        c.Staff?.Name ||
        [c.Staff?.FirstName, c.Staff?.LastName].filter(Boolean).join(" ") ||
        "ISI Coach";
      return {
        id: String(c.Id ?? `${locationSlug}-mb-${i}`),
        locationSlug,
        name: c.ClassDescription?.Name || "Mindbody Class",
        coach: staff,
        start: new Date(c.StartDateTime!).toISOString(),
        end: new Date(c.EndDateTime || c.StartDateTime!).toISOString(),
        capacity,
        booked: Math.min(capacity, booked),
        intensity: (["Build", "Push", "Peak"] as const)[i % 3],
        room: c.Resource?.Name || c.Location?.Name || "Studio Floor",
        source: "mindbody" as const,
      };
    })
    .sort((a, b) => a.start.localeCompare(b.start));
}

async function fetchMindbodyClasses(locationSlug: string): Promise<ClassSession[]> {
  if (!takeToken()) throw new Error("RATE_LIMITED");

  const start = new Date();
  start.setHours(0, 0, 0, 0);
  const end = new Date(start);
  end.setDate(end.getDate() + 7);

  const url = new URL(`${MB_BASE}/class/classes`);
  url.searchParams.set("StartDateTime", start.toISOString());
  url.searchParams.set("EndDateTime", end.toISOString());
  // Limit payload; sandbox may ignore some filters
  url.searchParams.set("Limit", "200");

  const res = await fetch(url.toString(), {
    method: "GET",
    headers: mbHeaders(),
    cache: "no-store",
  });

  if (!res.ok) {
    const body = await res.text().catch(() => "");
    throw new Error(`Mindbody ${res.status}: ${body.slice(0, 240)}`);
  }

  const json = (await res.json()) as { Classes?: MbClass[] };
  const mapped = mapMindbodyClasses(locationSlug, json.Classes || []);

  // Sandbox sometimes has sparse schedules — keep UI useful with a light mock fill if empty
  if (mapped.length === 0) {
    return generateSessions(locationSlug, 0).map((s) => ({
      ...s,
      name: `[Sandbox empty] ${s.name}`,
      source: "mock" as const,
    }));
  }

  return mapped;
}

async function fetchFromUpstream(
  locationSlug: string
): Promise<{ sessions: ClassSession[]; provider: "mindbody" | "mock" }> {
  if (isSandboxConfigured()) {
    try {
      const sessions = await fetchMindbodyClasses(locationSlug);
      const provider = sessions.some((s) => s.source === "mindbody") ? "mindbody" : "mock";
      return { sessions, provider };
    } catch (err) {
      console.error("[mindbody]", err);
      // Fail soft to mock so the demo site never blanks
      return {
        sessions: [0, 1, 2, 3, 4, 5, 6].flatMap((d) => generateSessions(locationSlug, d)),
        provider: "mock",
      };
    }
  }

  await new Promise((r) => setTimeout(r, 80 + Math.random() * 120));
  if (!takeToken()) throw new Error("RATE_LIMITED");
  return {
    sessions: [0, 1, 2, 3, 4, 5, 6].flatMap((d) => generateSessions(locationSlug, d)),
    provider: "mock",
  };
}

export type ScheduleResult = {
  sessions: ClassSession[];
  cache: "HIT" | "STALE" | "MISS" | "COALESCED";
  rateLimitRemaining: number;
  fetchedAt: string;
  provider: "mindbody" | "mock";
  sandboxConfigured: boolean;
};

export async function getLocationSchedule(locationSlug: string): Promise<ScheduleResult> {
  const key = `schedule:${locationSlug}`;
  const now = Date.now();
  const cached = memoryCache.get(key);
  const sandboxConfigured = isSandboxConfigured();

  if (cached && now < cached.staleAt) {
    refillTokens();
    return {
      sessions: cached.data,
      cache: "HIT",
      rateLimitRemaining: rateBucket.tokens,
      fetchedAt: new Date(cached.fetchedAt).toISOString(),
      provider: cached.provider,
      sandboxConfigured,
    };
  }

  if (cached && now < cached.expiresAt) {
    if (!inFlight.has(key)) {
      const p = fetchFromUpstream(locationSlug)
        .then((result) => {
          const t = Date.now();
          memoryCache.set(key, {
            data: result.sessions,
            fetchedAt: t,
            staleAt: t + FRESH_TTL_MS,
            expiresAt: t + STALE_TTL_MS,
            provider: result.provider,
          });
          return result;
        })
        .catch(() => ({ sessions: cached.data, provider: cached.provider }))
        .finally(() => inFlight.delete(key));
      inFlight.set(key, p);
    }
    refillTokens();
    return {
      sessions: cached.data,
      cache: "STALE",
      rateLimitRemaining: rateBucket.tokens,
      fetchedAt: new Date(cached.fetchedAt).toISOString(),
      provider: cached.provider,
      sandboxConfigured,
    };
  }

  let promise = inFlight.get(key);
  let cacheStatus: ScheduleResult["cache"] = "MISS";
  if (promise) {
    cacheStatus = "COALESCED";
  } else {
    promise = fetchFromUpstream(locationSlug)
      .then((result) => {
        const t = Date.now();
        memoryCache.set(key, {
          data: result.sessions,
          fetchedAt: t,
          staleAt: t + FRESH_TTL_MS,
          expiresAt: t + STALE_TTL_MS,
          provider: result.provider,
        });
        return result;
      })
      .finally(() => inFlight.delete(key));
    inFlight.set(key, promise);
  }

  try {
    const result = await promise;
    refillTokens();
    return {
      sessions: result.sessions,
      cache: cacheStatus,
      rateLimitRemaining: rateBucket.tokens,
      fetchedAt: new Date().toISOString(),
      provider: result.provider,
      sandboxConfigured,
    };
  } catch {
    if (cached) {
      refillTokens();
      return {
        sessions: cached.data,
        cache: "STALE",
        rateLimitRemaining: rateBucket.tokens,
        fetchedAt: new Date(cached.fetchedAt).toISOString(),
        provider: cached.provider,
        sandboxConfigured,
      };
    }
    throw new Error("Unable to load schedule");
  }
}

export function getCacheStats() {
  refillTokens();
  return {
    entries: memoryCache.size,
    rateLimitRemaining: rateBucket.tokens,
    rateLimitMax: RATE_LIMIT_MAX,
    freshTtlSeconds: FRESH_TTL_MS / 1000,
    staleTtlSeconds: STALE_TTL_MS / 1000,
    sandboxConfigured: isSandboxConfigured(),
    siteId: process.env.MINDBODY_SITE_ID || "-99",
    sourceName: process.env.MINDBODY_SOURCE_NAME || "",
  };
}

/** Direct probe for proposal demos / health checks */
export async function probeMindbodyConnection() {
  if (!isSandboxConfigured()) {
    return { ok: false, error: "MINDBODY_API_KEY not configured" };
  }
  try {
    const url = new URL(`${MB_BASE}/site/sites`);
    const res = await fetch(url.toString(), {
      headers: mbHeaders(),
      cache: "no-store",
    });
    const text = await res.text();
    return {
      ok: res.ok,
      status: res.status,
      preview: text.slice(0, 300),
    };
  } catch (e) {
    return { ok: false, error: e instanceof Error ? e.message : "probe failed" };
  }
}
