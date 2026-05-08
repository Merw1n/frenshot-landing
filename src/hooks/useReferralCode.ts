"use client";

import { useEffect, useState } from "react";
import { getReferralCookie, setReferralCookie } from "@/lib/cookies";

/**
 * Persists `?ref=` into `fs_ref` cookie (30d) and returns the active referral code.
 */
export function useReferralCode(initialFromUrl?: string) {
  const [code, setCode] = useState("");

  useEffect(() => {
    const fromUrl = initialFromUrl?.trim();
    if (fromUrl) {
      const existing = getReferralCookie();
      if (!existing || existing !== fromUrl) {
        setReferralCookie(fromUrl);
      }
    }
    setCode(getReferralCookie() ?? fromUrl ?? "");
  }, [initialFromUrl]);

  return { code, hasCode: Boolean(code) };
}
