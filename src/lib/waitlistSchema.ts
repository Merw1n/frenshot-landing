import { z } from "zod";

/** Machine-readable codes; mapped to `waitlist.errors.*` via next-intl (not user-facing). */
export const waitlistIssueMessages = {
  emailRequired: "emailRequired",
  invalidEmail: "invalidEmail",
  handleInvalidChars: "handleInvalidChars",
} as const;

export type WaitlistIssueMessage =
  (typeof waitlistIssueMessages)[keyof typeof waitlistIssueMessages];

export const waitlistSchema = z.object({
  email: z
    .string()
    .trim()
    .min(1, { message: waitlistIssueMessages.emailRequired })
    .email({ message: waitlistIssueMessages.invalidEmail }),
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
          .regex(/^[a-zA-Z0-9_]+$/, {
            message: waitlistIssueMessages.handleInvalidChars,
          }),
      ])
  ),
});

export type WaitlistInput = z.infer<typeof waitlistSchema>;
