export function getCookie(name: string): string {
  if (typeof document === "undefined") return "";
  const match = document.cookie.match(new RegExp(`(?:^|; )${name}=([^;]*)`));
  return match ? decodeURIComponent(match[1]) : "";
}

export function getUtmAttribution() {
  return {
    utm_source: getCookie("utm_source") || "direct",
    utm_medium: getCookie("utm_medium") || "none",
    utm_campaign: getCookie("utm_campaign") || "",
    utm_term: getCookie("utm_term") || "",
    utm_content: getCookie("utm_content") || "",
  };
}

declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[];
    gtag?: (...args: unknown[]) => void;
    fbq?: (...args: unknown[]) => void;
    ttq?: { track: (event: string, data?: Record<string, unknown>) => void };
  }
}

export function trackEvent(event: string, payload: Record<string, unknown> = {}) {
  if (typeof window === "undefined") return;
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ event, ...payload });
  window.gtag?.("event", event, payload);
  if (event === "Lead" || event === "generate_lead") {
    window.fbq?.("track", "Lead", payload);
    window.ttq?.track("SubmitForm", payload);
  }
  if (event === "Purchase" || event === "begin_checkout") {
    window.fbq?.("track", "InitiateCheckout", payload);
    window.ttq?.track("ClickButton", payload);
  }
}
