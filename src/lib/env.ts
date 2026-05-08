import { z } from "zod";

const envSchema = z.object({
  NEXT_PUBLIC_SITE_URL: z.string().optional(),
  NEXT_PUBLIC_MIXPANEL_TOKEN: z.string().optional(),
  WAITLIST_API_URL: z.string().optional(),
});

export type PublicEnv = z.infer<typeof envSchema>;

let cached: PublicEnv | null = null;

export function getEnv(): PublicEnv {
  if (cached) return cached;
  cached = envSchema.parse({
    NEXT_PUBLIC_SITE_URL: process.env.NEXT_PUBLIC_SITE_URL,
    NEXT_PUBLIC_MIXPANEL_TOKEN: process.env.NEXT_PUBLIC_MIXPANEL_TOKEN,
    WAITLIST_API_URL: process.env.WAITLIST_API_URL,
  });
  return cached;
}
