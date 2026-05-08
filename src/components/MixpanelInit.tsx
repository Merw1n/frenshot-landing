"use client";

import { useEffect } from "react";
import { initMixpanel } from "@/lib/mixpanel";

export function MixpanelInit({ token }: { token: string }) {
  useEffect(() => {
    initMixpanel(token);
  }, [token]);

  return null;
}
