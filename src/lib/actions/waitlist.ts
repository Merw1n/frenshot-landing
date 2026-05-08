"use server";

import { waitlistSchema } from "@/lib/waitlistSchema";
import { isApiConfigured, postWaitlistToApi } from "@/lib/waitlistApi";

export type WaitlistSuccess = {
  ok: true;
  position: number;
  tier: string;
  referralCode: string;
};

export type WaitlistFailure = {
  ok: false;
  error?: string;
  errorCode?: "apiUnavailable";
  /** Values are translation key suffixes under `waitlist.errors.*` */
  fieldErrors?: Record<string, string[]>;
};

export type WaitlistResult = WaitlistSuccess | WaitlistFailure;

function mockSuccess(): WaitlistSuccess {
  return {
    ok: true,
    position: 1247,
    tier: "FOUNDING",
    referralCode: "DEMO123",
  };
}

export async function submitWaitlist(
  _prev: WaitlistResult | null,
  formData: FormData,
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

  const referralRaw = formData.get("referralCode");
  const referralCode =
    typeof referralRaw === "string" && referralRaw.trim().length > 0
      ? referralRaw.trim()
      : undefined;

  const sourceRaw = formData.get("source");
  const source =
    typeof sourceRaw === "string" && sourceRaw.trim().length > 0
      ? sourceRaw.trim().slice(0, 64)
      : undefined;

  if (!isApiConfigured()) {
    await new Promise((r) => setTimeout(r, 300));
    return mockSuccess();
  }

  const api = await postWaitlistToApi(parsed.data, referralCode, source);

  if (!api.ok) {
    return {
      ok: false,
      errorCode: "apiUnavailable",
      error:
        api.status >= 400 && api.status < 500
          ? undefined
          : `waitlist_http_${api.status}`,
    };
  }

  return {
    ok: true,
    position: api.data.position,
    tier: api.data.tier,
    referralCode: api.data.referralCode,
  };
}
