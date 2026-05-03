import { defineRouting } from "next-intl/routing";

/**
 * Default locale: English (`en`). With `localePrefix: 'as-needed'`, the default
 * locale is served at `/` (no `/en` prefix); Russian uses `/ru`.
 */
export const routing = defineRouting({
  locales: ["en", "ru"],
  defaultLocale: "en",
  localePrefix: "as-needed",
});
