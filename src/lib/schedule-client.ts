/** Client-safe schedule mock for GitHub Pages static hosting (no API routes). */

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

export type ScheduleResult = {
  sessions: ClassSession[];
  cache: "HIT" | "STALE" | "MISS" | "COALESCED";
  rateLimitRemaining: number;
  fetchedAt: string;
  provider: "mindbody" | "mock";
  sandboxConfigured: boolean;
};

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

export function buildMockSchedule(locationSlug: string): ScheduleResult {
  const sessions = [0, 1, 2, 3, 4, 5, 6].flatMap((d) => generateSessions(locationSlug, d));
  return {
    sessions,
    cache: "MISS",
    rateLimitRemaining: 40,
    fetchedAt: new Date().toISOString(),
    provider: "mock",
    sandboxConfigured: false,
  };
}

export function withBasePath(path: string) {
  const base = process.env.NEXT_PUBLIC_BASE_PATH || "";
  if (!path.startsWith("/")) return `${base}/${path}`;
  return `${base}${path}`;
}
