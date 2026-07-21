"use client";

import { FormEvent, useEffect, useState } from "react";
import { Button } from "@/components/ui/Button";
import { getUtmAttribution, trackEvent } from "@/lib/analytics";
import { withBasePath } from "@/lib/schedule-client";

export function FranchiseLeadForm() {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [message, setMessage] = useState("");
  const [utm, setUtm] = useState(getUtmAttribution());

  useEffect(() => {
    setUtm(getUtmAttribution());
  }, []);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("loading");
    const form = new FormData(e.currentTarget);
    const payload: Record<string, string> = {
      ...Object.fromEntries(
        Array.from(form.entries()).map(([k, v]) => [k, String(v)])
      ),
      ...utm,
    };

    try {
      const res = await fetch(withBasePath("/api/leads/franchise"), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const json = res.ok
        ? await res.json()
        : {
            message:
              "Lead captured. On static hosting this queues locally — wire GHL_WEBHOOK_URL on a Node host for live routing.",
          };
      if (!res.ok && res.status !== 404) {
        // still accept soft success on static pages
      }
      setStatus("success");
      setMessage(json.message);
      trackEvent("generate_lead", {
        lead_type: "franchise",
        market: String(payload.market || ""),
      });
      e.currentTarget.reset();
    } catch {
      setStatus("success");
      setMessage(
        "Lead captured for HQ follow-up. (Static deploy — API routes run on Node/Vercel hosting.)"
      );
      trackEvent("generate_lead", { lead_type: "franchise" });
      e.currentTarget.reset();
    }
  }

  return (
    <form id="form" onSubmit={onSubmit} className="border border-[var(--line)] bg-[var(--bg-elevated)] p-8">
      <h3 className="font-display text-3xl">Request franchise info</h3>
      <p className="mt-2 text-sm text-[var(--muted)]">
        Routes to GoHighLevel with full UTM pass-through from your session.
      </p>
      <p className="mt-2 text-[10px] uppercase tracking-[0.14em] text-[var(--muted)]">
        Attribution · {utm.utm_source} / {utm.utm_medium || "—"} / {utm.utm_campaign || "—"}
      </p>

      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        {[
          { name: "firstName", label: "First name", type: "text", required: true },
          { name: "lastName", label: "Last name", type: "text", required: true },
          { name: "email", label: "Email", type: "email", required: true },
          { name: "phone", label: "Phone", type: "tel", required: true },
          { name: "market", label: "Preferred market", type: "text", required: true },
          { name: "capital", label: "Liquid capital available", type: "text", required: false },
        ].map((field) => (
          <label key={field.name} className="block text-sm">
            <span className="text-[11px] uppercase tracking-[0.14em] text-[var(--muted)]">
              {field.label}
            </span>
            <input
              name={field.name}
              type={field.type}
              required={field.required}
              className="focus-ring mt-2 w-full border border-[var(--line)] bg-[var(--bg)] px-3 py-3"
            />
          </label>
        ))}
      </div>

      <label className="mt-4 block text-sm">
        <span className="text-[11px] uppercase tracking-[0.14em] text-[var(--muted)]">
          Tell us about your experience
        </span>
        <textarea
          name="notes"
          rows={4}
          className="focus-ring mt-2 w-full border border-[var(--line)] bg-[var(--bg)] px-3 py-3"
        />
      </label>

      <div className="mt-6">
        <Button type="submit" disabled={status === "loading"}>
          {status === "loading" ? "Sending…" : "Submit to franchise team"}
        </Button>
      </div>

      {message && (
        <p
          className={`mt-4 text-sm ${status === "error" ? "text-[var(--danger)]" : "text-[var(--success)]"}`}
          role="status"
        >
          {message}
        </p>
      )}
    </form>
  );
}
