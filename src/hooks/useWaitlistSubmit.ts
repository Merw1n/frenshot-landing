"use client";

import { useActionState, useEffect, useRef } from "react";
import {
  submitWaitlist,
  type WaitlistResult,
  type WaitlistSuccess,
} from "@/lib/actions/waitlist";

export function useWaitlistSubmit(onSuccess: (data: WaitlistSuccess) => void) {
  const [state, formAction, isPending] = useActionState<WaitlistResult | null, FormData>(
    submitWaitlist,
    null,
  );
  const fired = useRef(false);

  useEffect(() => {
    if (state?.ok && !fired.current) {
      fired.current = true;
      onSuccess(state);
    }
  }, [state, onSuccess]);

  return { state, formAction, isPending };
}
