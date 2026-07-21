"use client";

import { useEffect, useMemo, useState } from "react";
import type { ClassSession, ScheduleResult } from "@/lib/schedule-client";
import { buildMockSchedule, withBasePath } from "@/lib/schedule-client";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

function dayKey(iso: string) {
  return iso.slice(0, 10);
}

function formatTime(iso: string) {
  return new Date(iso).toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
  });
}

function formatDay(iso: string) {
  return new Date(iso + "T12:00:00").toLocaleDateString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
  });
}

export function ScheduleBoard({ locationSlug }: { locationSlug: string }) {
  const [data, setData] = useState<ScheduleResult | null>(null);
  const [loading, setLoading] = useState(true);
  const [selectedDay, setSelectedDay] = useState<string>("");
  const [bookingId, setBookingId] = useState<string | null>(null);
  const [bookedIds, setBookedIds] = useState<string[]>([]);

  useEffect(() => {
    let cancelled = false;
    async function load() {
      setLoading(true);
      try {
        const res = await fetch(
          withBasePath(`/api/mindbody/schedule?location=${encodeURIComponent(locationSlug)}`)
        );
        if (!res.ok) throw new Error("Failed to load schedule");
        const json = (await res.json()) as ScheduleResult;
        if (cancelled) return;
        setData(json);
        const days = Array.from(new Set(json.sessions.map((s) => dayKey(s.start))));
        setSelectedDay(days[0] ?? "");
      } catch {
        if (cancelled) return;
        const mock = buildMockSchedule(locationSlug);
        setData(mock);
        const days = Array.from(new Set(mock.sessions.map((s) => dayKey(s.start))));
        setSelectedDay(days[0] ?? "");
      } finally {
        if (!cancelled) setLoading(false);
      }
    }
    load();
    return () => {
      cancelled = true;
    };
  }, [locationSlug]);

  const days = useMemo(() => {
    if (!data) return [];
    return Array.from(new Set(data.sessions.map((s) => dayKey(s.start))));
  }, [data]);

  const sessions = useMemo(() => {
    if (!data || !selectedDay) return [];
    return data.sessions
      .filter((s) => dayKey(s.start) === selectedDay)
      .sort((a, b) => a.start.localeCompare(b.start));
  }, [data, selectedDay]);

  async function book(session: ClassSession) {
    setBookingId(session.id);
    await new Promise((r) => setTimeout(r, 600));
    setBookedIds((ids) => [...ids, session.id]);
    setBookingId(null);
  }

  return (
    <div>
      <div className="flex flex-wrap items-center gap-3 justify-between">
        <div>
          <h2 className="font-display text-4xl">Live schedule</h2>
          <p className="mt-1 text-sm text-[var(--muted)]">
            Mindbody-style feed with rate-limit aware caching
          </p>
        </div>
        {data && (
          <div className="flex flex-wrap gap-2 text-[11px] uppercase tracking-[0.14em]">
            <span
              className={
                data.provider === "mindbody"
                  ? "border border-[var(--accent)] bg-[var(--accent)] px-3 py-1.5 text-[var(--accent-ink)]"
                  : "border border-[var(--line)] px-3 py-1.5 text-[var(--muted)]"
              }
            >
              {data.provider === "mindbody" ? "Mindbody API" : "Mock fallback"}
            </span>
            <span className="border border-[var(--line)] px-3 py-1.5 text-[var(--muted)]">
              Cache {data.cache}
            </span>
            <span className="border border-[var(--line)] px-3 py-1.5 text-[var(--muted)]">
              API tokens {data.rateLimitRemaining}
            </span>
          </div>
        )}
      </div>

      {loading && <p className="mt-8 text-[var(--muted)]">Loading classes…</p>}

      {!loading && data && (
        <>
          <div className="mt-8 flex gap-2 overflow-x-auto pb-2" role="tablist" aria-label="Schedule days">
            {days.map((d) => (
              <button
                key={d}
                type="button"
                role="tab"
                aria-selected={selectedDay === d}
                className={cn(
                  "focus-ring shrink-0 border px-4 py-2 text-[12px] uppercase tracking-[0.12em] transition-colors",
                  selectedDay === d
                    ? "border-[var(--accent)] bg-[var(--accent)] text-[var(--accent-ink)]"
                    : "border-[var(--line)] text-[var(--muted)] hover:text-[var(--text)]"
                )}
                onClick={() => setSelectedDay(d)}
              >
                {formatDay(d)}
              </button>
            ))}
          </div>

          <ul className="mt-6 divide-y divide-[var(--line)] border border-[var(--line)]">
            {sessions.map((session) => {
              const spots = session.capacity - session.booked;
              const isBooked = bookedIds.includes(session.id);
              const full = spots <= 0 && !isBooked;
              return (
                <li
                  key={session.id}
                  className="flex flex-col gap-4 p-5 md:flex-row md:items-center md:justify-between"
                >
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.16em] text-[var(--accent)]">
                      {formatTime(session.start)} – {formatTime(session.end)} · {session.intensity}
                    </p>
                    <p className="mt-1 font-display text-3xl">{session.name}</p>
                    <p className="mt-1 text-sm text-[var(--muted)]">
                      {session.coach} · {session.room} ·{" "}
                      {isBooked ? "You’re in" : `${spots} spots left`}
                    </p>
                  </div>
                  <Button
                    variant={isBooked || full ? "secondary" : "primary"}
                    disabled={isBooked || full || bookingId === session.id}
                    onClick={() => book(session)}
                    className="!py-2.5"
                  >
                    {isBooked
                      ? "Booked"
                      : full
                        ? "Waitlist"
                        : bookingId === session.id
                          ? "Booking…"
                          : "Book"}
                  </Button>
                </li>
              );
            })}
          </ul>
        </>
      )}
    </div>
  );
}
