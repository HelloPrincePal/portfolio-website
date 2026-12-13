"use client";

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    clarity?: (...args: unknown[]) => void;
  }
}

type Params = { src?: string; from?: string };

/** One call fans out to: Google Analytics (if loaded), Microsoft Clarity (if loaded) and our own counters (/api/track). */
export function track(event: string, params: Params = {}) {
  window.gtag?.("event", event, params);
  window.clarity?.("event", event);
  const body = JSON.stringify({ event, ...params });
  if (!navigator.sendBeacon?.("/api/track", new Blob([body], { type: "application/json" }))) {
    fetch("/api/track", { method: "POST", headers: { "Content-Type": "application/json" }, body, keepalive: true }).catch(() => {});
  }
}

/** Attach the link's source to the Clarity session, so recordings and heatmaps can be filtered by it. */
export function tagSession(params: Params) {
  Object.entries(params).forEach(([k, v]) => v && window.clarity?.("set", k, v));
}
