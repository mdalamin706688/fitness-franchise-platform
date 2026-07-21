"use client";

import Script from "next/script";
import { useEffect, useState } from "react";

const GTM_ID = process.env.NEXT_PUBLIC_GTM_ID || "GTM-ISI-DEMO";
const GA4_ID = process.env.NEXT_PUBLIC_GA4_ID || "G-ISI-DEMO";
const META_PIXEL_ID = process.env.NEXT_PUBLIC_META_PIXEL_ID || "META-ISI-DEMO";
const TIKTOK_PIXEL_ID = process.env.NEXT_PUBLIC_TIKTOK_PIXEL_ID || "TT-ISI-DEMO";

export function TrackingProvider() {
  const [consent, setConsent] = useState<"unknown" | "granted" | "denied">("unknown");

  useEffect(() => {
    const saved = localStorage.getItem("tracking-consent") as "granted" | "denied" | null;
    if (saved) setConsent(saved);
  }, []);

  function choose(value: "granted" | "denied") {
    localStorage.setItem("tracking-consent", value);
    setConsent(value);
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({
      event: "consent_update",
      analytics_storage: value === "granted" ? "granted" : "denied",
      ad_storage: value === "granted" ? "granted" : "denied",
    });
  }

  return (
    <>
      {consent === "granted" && (
        <>
          <Script id="gtm-init" strategy="afterInteractive">{`
            window.dataLayer = window.dataLayer || [];
            window.dataLayer.push({'gtm.start': new Date().getTime(), event: 'gtm.js'});
            window.gtag = function(){window.dataLayer.push(arguments);};
            window.gtag('js', new Date());
            window.gtag('config', '${GA4_ID}', { anonymize_ip: true });
          `}</Script>
          <Script id="meta-pixel" strategy="afterInteractive">{`
            !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?
            n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;
            n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;
            t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}
            (window, document,'script','https://connect.facebook.net/en_US/fbevents.js');
            fbq('init', '${META_PIXEL_ID}');
            fbq('track', 'PageView');
          `}</Script>
          <Script id="tiktok-pixel" strategy="afterInteractive">{`
            window.ttq = window.ttq || { track: function(e,d){ (window.dataLayer=window.dataLayer||[]).push({event:'tiktok_'+e, ...((d)||{})}); } };
            window.ttq.track('PageView');
          `}</Script>
          <noscript>
            <iframe
              title="Google Tag Manager"
              src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`}
              height="0"
              width="0"
              style={{ display: "none", visibility: "hidden" }}
            />
          </noscript>
        </>
      )}

      {consent === "unknown" && (
        <div
          role="dialog"
          aria-label="Cookie preferences"
          className="fixed inset-x-0 bottom-0 z-[80] border-t border-[var(--line)] bg-[var(--bg-elevated)] p-4 md:p-5"
        >
          <div className="container-shell flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <p className="max-w-2xl text-sm text-[var(--muted)]">
              We use GA4, Google Tag Manager, Meta Pixel, and TikTok Pixel for performance marketing
              and conversion measurement. UTM parameters are preserved into Mindbody and franchise
              lead forms. Choose your preference.
            </p>
            <div className="flex shrink-0 gap-2">
              <button
                type="button"
                className="focus-ring border border-[var(--line)] px-4 py-2 text-[12px] uppercase tracking-[0.12em] text-[var(--muted)] hover:text-[var(--text)]"
                onClick={() => choose("denied")}
              >
                Essential only
              </button>
              <button
                type="button"
                className="focus-ring bg-[var(--accent)] px-4 py-2 text-[12px] uppercase tracking-[0.12em] text-[var(--accent-ink)]"
                onClick={() => choose("granted")}
              >
                Accept analytics
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
