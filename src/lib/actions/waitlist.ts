"use server";

import { waitlistSchema } from "@/lib/waitlistSchema";

export type WaitlistSuccess = {
  ok: true;
  position: number;
  tier: string;
  referralCode: string;
};

export type WaitlistFailure = {
  ok: false;
  error?: string;
  /** Values are translation key suffixes under `waitlist.errors.*` */
  fieldErrors?: Record<string, string[]>;
};

export type WaitlistResult = WaitlistSuccess | WaitlistFailure;

/**
 * MOCK: replace with API call to frenshot_be waitlist endpoint.
 */
export async function submitWaitlist(
  _prev: WaitlistResult | null,
  formData: FormData
): Promise<WaitlistResult> {
  const raw = {
    email: String(formData.get("email") ?? ""),
    handle: formData.get("handle"),
  };

  const parsed = waitlistSchema.safeParse(raw);

  if (!parsed.success) {
    const flat = parsed.error.flatten();
    return {
      ok: false,
      fieldErrors: flat.fieldErrors as Record<string, string[]>,
      error: flat.formErrors[0],
    };
  }

  await new Promise((r) => setTimeout(r, 300));

  return {
    ok: true,
    position: 1247,
    tier: "FOUNDING",
    referralCode: "DEMO123",
  };
}
