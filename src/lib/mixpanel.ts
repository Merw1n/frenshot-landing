import mixpanel from "mixpanel-browser";

let initialized = false;

export function initMixpanel(token: string): void {
  if (typeof window === "undefined" || initialized || !token) return;
  

  mixpanel.init(token, {
    debug: process.env.NODE_ENV === "development",
    track_pageview: "full-url",
    persistence: "localStorage",
    ignore_dnt: false,
  });

  initialized = true;
}

export function trackMixpanel(
  event: string,
  props?: Record<string, string | number | boolean>,
): void {
  if (typeof window === "undefined" || !initialized) return;
  mixpanel.track(event, props);
}
