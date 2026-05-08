import { trackMixpanel } from "@/lib/mixpanel";

export function track(
  event: string,
  props?: Record<string, string | number | boolean>,
): void {
  if (process.env.NODE_ENV === "development") {
    console.debug("[analytics]", event, props);
  }
  trackMixpanel(event, props);
}
