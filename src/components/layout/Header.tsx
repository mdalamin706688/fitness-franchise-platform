"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { NAV, SITE } from "@/lib/site";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-colors duration-300",
        scrolled || open ? "bg-[rgba(7,7,8,0.92)] backdrop-blur-md border-b border-[var(--line)]" : "bg-transparent"
      )}
    >
      <div className="container-wide flex h-[72px] items-center justify-between gap-6">
        <Link href="/" className="focus-ring group flex items-baseline gap-2" aria-label={`${SITE.name} home`}>
          <span className="font-display text-[34px] leading-none tracking-[0.04em] text-[var(--text)] group-hover:text-[var(--accent)] transition-colors">
            ISI®
          </span>
          <span className="hidden sm:inline text-[11px] uppercase tracking-[0.22em] text-[var(--muted)]">
            Elite Training
          </span>
        </Link>

        <nav className="hidden lg:flex items-center gap-7" aria-label="Primary">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="focus-ring text-[12px] uppercase tracking-[0.16em] text-[var(--muted)] hover:text-[var(--text)] transition-colors"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-3">
          <Button href="/intro-offer" variant="secondary" className="!py-2.5 !px-4">
            Intro offer
          </Button>
          <Button href="/locations" className="!py-2.5 !px-4">
            Find a studio
          </Button>
        </div>

        <button
          type="button"
          className="focus-ring lg:hidden p-2 text-[var(--text)]"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      <div
        id="mobile-nav"
        className={cn(
          "lg:hidden border-t border-[var(--line)] bg-[var(--bg)] transition-[max-height,opacity] duration-300 overflow-hidden",
          open ? "max-h-[80vh] opacity-100" : "max-h-0 opacity-0"
        )}
      >
        <nav className="container-wide flex flex-col gap-1 py-6" aria-label="Mobile">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="focus-ring py-3 text-[15px] uppercase tracking-[0.14em] text-[var(--text)]"
            >
              {item.label}
            </Link>
          ))}
          <div className="mt-4 flex flex-col gap-3">
            <Button href="/intro-offer" onClick={() => setOpen(false)}>
              Claim intro offer
            </Button>
            <Button href="/locations" variant="secondary" onClick={() => setOpen(false)}>
              Find a studio
            </Button>
          </div>
        </nav>
      </div>
    </header>
  );
}
