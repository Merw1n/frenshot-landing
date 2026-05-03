import { z } from "zod";

export const waitlistSchema = z.object({
  email: z.string().trim().min(1, "Required").email("Invalid email"),
  handle: z.preprocess(
    (v) => {
      if (v === undefined || v === null || v === "") return undefined;
      const s = String(v).trim();
      if (!s) return undefined;
      return s.startsWith("@") ? s.slice(1) : s;
    },
    z
      .union([
        z.undefined(),
        z
          .string()
          .min(1)
          .max(32)
          .regex(/^[a-zA-Z0-9_]+$/, "Use letters, numbers, underscore"),
      ])
  ),
});

export type WaitlistInput = z.infer<typeof waitlistSchema>;
