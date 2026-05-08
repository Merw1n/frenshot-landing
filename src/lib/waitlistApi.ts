import type { WaitlistInput } from "./waitlistSchema";

export type WaitlistApiSuccess = {
  position: number;
  tier: string;
  referralCode: string;
};

function getBaseUrl(): string | null {
  const raw = process.env.WAITLIST_API_URL?.trim();
  if (!raw) return null;
  return raw.replace(/\/$/, "");
}

/**
 * POST /waitlist on frenshot_be. Server-only (call from Server Actions).
 */
export async function postWaitlistToApi(
  input: WaitlistInput,
  referralCode?: string | null,
  source?: string | null,
): Promise<
  | { ok: true; data: WaitlistApiSuccess }
  | { ok: false; status: number; body: string }
> {
  const base = getBaseUrl();
  if (!base) {
    return { ok: false, status: 0, body: "WAITLIST_API_URL is not set" };
  }

  const payload: Record<string, string | undefined> = {
    email: input.email,
    handle: input.handle,
    referralCode: referralCode?.trim() || undefined,
    source: source?.trim() || undefined,
  };
  if (!payload.handle) delete payload.handle;
  if (!payload.referralCode) delete payload.referralCode;
  if (!payload.source) delete payload.source;

  let res: Response;
  try {
    res = await fetch(`${base}/waitlist`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(20_000),
    });
  } catch {
    return { ok: false, status: 0, body: "network_error" };
  }

  const text = await res.text();
  if (!res.ok) {
    return { ok: false, status: res.status, body: text };
  }

  try {
    const data = JSON.parse(text) as WaitlistApiSuccess;
    if (
      typeof data.position !== "number" ||
      typeof data.referralCode !== "string" ||
      typeof data.tier !== "string"
    ) {
      return { ok: false, status: res.status, body: "invalid_response" };
    }
    return { ok: true, data };
  } catch {
    return { ok: false, status: res.status, body: "invalid_json" };
  }
}

export function isApiConfigured(): boolean {
  return Boolean(getBaseUrl());
}
