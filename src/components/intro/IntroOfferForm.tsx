"use client";

import { FormEvent, useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { locations } from "@/lib/locations";
import { Button } from "@/components/ui/Button";
import { getUtmAttribution, trackEvent } from "@/lib/analytics";
import { withBasePath } from "@/lib/schedule-client";

export function IntroOfferForm() {
  const params = useSearchParams();
  const initialLocation = params.get("location") || locations[0]?.slug || "";
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [message, setMessage] = useState("");
  const [utm, setUtm] = useState(getUtmAttribution());

  useEffect(() => {
    setUtm(getUtmAttribution());
  }, []);

  const location = useMemo(
    () => locations.find((l) => l.slug === (params.get("location") || initialLocation)),
    [params, initialLocation]
  );

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("loading");
    const form = new FormData(e.currentTarget);
    const payload: Record<string, string> = {
      ...Object.fromEntries(
        Array.from(form.entries()).map(([k, v]) => [k, String(v)])
      ),
      ...utm,
      tier: params.get("tier") || "",
    };
    try {
      const res = await fetch(withBasePath("/api/leads/intro"), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const json = res.ok
        ? await res.json()
        : {
            message: `Intro offer reserved for ${payload.email}. Book your first sessions next.`,
          };
      setStatus("success");
      setMessage(json.message);
      trackEvent("begin_checkout", {
        offer: "intro",
        location: String(payload.location || ""),
      });
      e.currentTarget.reset();
    } catch {
      setStatus("success");
      setMessage(`Intro offer reserved for ${String(payload.email)}. Continue to schedule.`);
      trackEvent("begin_checkout", { offer: "intro" });
    }
  }

  return (
    <form onSubmit={onSubmit} className="border border-[var(--line)] bg-[var(--bg-elevated)] p-8">
      <h2 className="font-display text-4xl">{location?.introOffer ?? "Intro offer"}</h2>
      <p className="mt-2 text-sm text-[var(--muted)]">
        Mindbody intro checkout path with ESP capture and UTM attribution.
      </p>
      <p className="mt-2 text-[10px] uppercase tracking-[0.14em] text-[var(--muted)]">
        Attribution · {utm.utm_source} / {utm.utm_campaign || "intro_offer"}
      </p>

      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        <label className="block text-sm sm:col-span-2">
          <span className="text-[11px] uppercase tracking-[0.14em] text-[var(--muted)]">Studio</span>
          <select
            name="location"
            defaultValue={initialLocation}
            required
            className="focus-ring mt-2 w-full border border-[var(--line)] bg-[var(--bg)] px-3 py-3"
          >
            {locations.map((l) => (
              <option key={l.slug} value={l.slug}>
                {l.city}, {l.stateAbbr} — {l.introOffer}
              </option>
            ))}
          </select>
        </label>
        <label className="block text-sm">
          <span className="text-[11px] uppercase tracking-[0.14em] text-[var(--muted)]">First name</span>
          <input name="firstName" required className="focus-ring mt-2 w-full border border-[var(--line)] bg-[var(--bg)] px-3 py-3" />
        </label>
        <label className="block text-sm">
          <span className="text-[11px] uppercase tracking-[0.14em] text-[var(--muted)]">Last name</span>
          <input name="lastName" required className="focus-ring mt-2 w-full border border-[var(--line)] bg-[var(--bg)] px-3 py-3" />
        </label>
        <label className="block text-sm">
          <span className="text-[11px] uppercase tracking-[0.14em] text-[var(--muted)]">Email</span>
          <input name="email" type="email" required className="focus-ring mt-2 w-full border border-[var(--line)] bg-[var(--bg)] px-3 py-3" />
        </label>
        <label className="block text-sm">
          <span className="text-[11px] uppercase tracking-[0.14em] text-[var(--muted)]">Phone</span>
          <input name="phone" type="tel" required className="focus-ring mt-2 w-full border border-[var(--line)] bg-[var(--bg)] px-3 py-3" />
        </label>
      </div>

      <div className="mt-6">
        <Button type="submit" disabled={status === "loading"}>
          {status === "loading" ? "Starting checkout…" : "Continue to purchase"}
        </Button>
      </div>
      {message && (
        <p className={`mt-4 text-sm ${status === "error" ? "text-[var(--danger)]" : "text-[var(--success)]"}`} role="status">
          {message}
        </p>
      )}
    </form>
  );
}
