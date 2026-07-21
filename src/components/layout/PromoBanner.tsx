"use client";

import Link from "next/link";
import { X } from "lucide-react";
import { useEffect, useState } from "react";
import { getActivePromo } from "@/lib/cms";

export function PromoBanner() {
  const [visible, setVisible] = useState(false);
  const [promo, setPromo] = useState<ReturnType<typeof getActivePromo>>();

  useEffect(() => {
    const active = getActivePromo();
    if (!active) return;
    const dismissed = sessionStorage.getItem(`promo-dismissed:${active.id}`);
    if (!dismissed) {
      setPromo(active);
      setVisible(true);
    }
  }, []);

  if (!visible || !promo) return null;

  return (
    <div role="region" aria-label="Promotion" className="relative z-[60] bg-[var(--accent)] text-[var(--accent-ink)]">
      <div className="container-wide flex items-center justify-center gap-4 py-2.5 pr-10 text-center text-[12px] font-semibold uppercase tracking-[0.12em]">
        <p>
          {promo.message}{" "}
          <Link href={promo.ctaHref} className="underline underline-offset-4">
            {promo.ctaLabel}
          </Link>
        </p>
        <button
          type="button"
          className="absolute right-3 top-1/2 -translate-y-1/2 p-1 focus-ring"
          aria-label="Dismiss promotion"
          onClick={() => {
            sessionStorage.setItem(`promo-dismissed:${promo.id}`, "1");
            setVisible(false);
          }}
        >
          <X size={16} />
        </button>
      </div>
    </div>
  );
}
