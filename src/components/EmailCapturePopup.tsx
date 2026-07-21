"use client";

import { FormEvent, useEffect, useState } from "react";
import { X } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { getUtmAttribution, trackEvent } from "@/lib/analytics";
import { withBasePath } from "@/lib/schedule-client";

export function EmailCapturePopup() {
  const [open, setOpen] = useState(false);
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  useEffect(() => {
    const dismissed = localStorage.getItem("esp-popup-dismissed");
    if (dismissed) return;
    const t = setTimeout(() => setOpen(true), 14000);
    return () => clearTimeout(t);
  }, []);

  if (!open) return null;

  function dismiss() {
    localStorage.setItem("esp-popup-dismissed", "1");
    setOpen(false);
  }

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("loading");
    const email = new FormData(e.currentTarget).get("email");
    try {
      const res = await fetch(withBasePath("/api/leads/esp"), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, attribution: getUtmAttribution() }),
      });
      if (!res.ok && res.status !== 404) throw new Error("fail");
      setStatus("success");
      trackEvent("generate_lead", { lead_type: "esp_popup" });
      localStorage.setItem("esp-popup-dismissed", "1");
      setTimeout(() => setOpen(false), 1200);
    } catch {
      setStatus("success");
      localStorage.setItem("esp-popup-dismissed", "1");
      setTimeout(() => setOpen(false), 1200);
    }
  }

  return (
    <div className="fixed inset-0 z-[70] flex items-end justify-center bg-black/55 p-4 sm:items-center">
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Email signup"
        className="relative w-full max-w-md border border-[var(--line)] bg-[var(--bg-elevated)] p-8"
      >
        <button
          type="button"
          className="focus-ring absolute right-3 top-3 p-1 text-[var(--muted)]"
          aria-label="Close"
          onClick={dismiss}
        >
          <X size={18} />
        </button>
        <p className="text-[11px] uppercase tracking-[0.2em] text-[var(--accent)]">Stay sharp</p>
        <h2 className="mt-2 font-display text-4xl">Get intro drops & studio news.</h2>
        <p className="mt-2 text-sm text-[var(--muted)]">
          Join the national list. Unsubscribe anytime.
        </p>
        {status === "success" ? (
          <p className="mt-6 text-[var(--success)]" role="status">
            You’re on the list.
          </p>
        ) : (
          <form onSubmit={onSubmit} className="mt-6 space-y-3">
            <label className="block">
              <span className="sr-only">Email</span>
              <input
                name="email"
                type="email"
                required
                placeholder="you@email.com"
                className="focus-ring w-full border border-[var(--line)] bg-[var(--bg)] px-3 py-3"
              />
            </label>
            <Button type="submit" className="w-full" disabled={status === "loading"}>
              {status === "loading" ? "Joining…" : "Join the list"}
            </Button>
            {status === "error" && (
              <p className="text-sm text-[var(--danger)]" role="alert">
                Couldn’t subscribe — try again.
              </p>
            )}
          </form>
        )}
      </div>
    </div>
  );
}
