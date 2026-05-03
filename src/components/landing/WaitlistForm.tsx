"use client";

import { useActionState, useEffect, useRef } from "react";
import { useTranslations } from "next-intl";
import {
  submitWaitlist,
  type WaitlistSuccess,
} from "@/lib/actions/waitlist";

type Props = {
  onSuccess: (data: WaitlistSuccess) => void;
};

export function WaitlistForm({ onSuccess }: Props) {
  const t = useTranslations("waitlist");
  const [state, formAction, isPending] = useActionState(submitWaitlist, null);
  const fired = useRef(false);

  useEffect(() => {
    if (state?.ok && !fired.current) {
      fired.current = true;
      onSuccess(state);
    }
  }, [state, onSuccess]);

  const fieldErrors = state && !state.ok ? state.fieldErrors : undefined;

  return (
    <form action={formAction} className="flex w-full max-w-md flex-col gap-3">
      <div className="flex flex-col gap-1">
        <label htmlFor="email" className="text-sm text-[var(--muted)]">
          {t("email")}
        </label>
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          required
          className="rounded-lg border border-[var(--border)] bg-[var(--card)] px-3 py-2 text-[var(--foreground)] outline-none ring-[var(--lavender)]/40 placeholder:text-[var(--muted)] focus:ring-2"
          placeholder="you@example.com"
        />
        {fieldErrors?.email?.[0] && (
          <p className="text-xs text-red-400">{fieldErrors.email[0]}</p>
        )}
      </div>
      <div className="flex flex-col gap-1">
        <label htmlFor="handle" className="text-sm text-[var(--muted)]">
          {t("handle")}
        </label>
        <input
          id="handle"
          name="handle"
          type="text"
          autoComplete="username"
          className="rounded-lg border border-[var(--border)] bg-[var(--card)] px-3 py-2 text-[var(--foreground)] outline-none ring-[var(--lavender)]/40 placeholder:text-[var(--muted)] focus:ring-2"
          placeholder={t("handlePlaceholder")}
        />
        {fieldErrors?.handle?.[0] && (
          <p className="text-xs text-red-400">{fieldErrors.handle[0]}</p>
        )}
      </div>
      {state && !state.ok && !fieldErrors?.email?.length && !fieldErrors?.handle?.length ? (
        <p className="text-sm text-red-400" role="alert">
          {state.error ?? t("error")}
        </p>
      ) : null}
      <button
        type="submit"
        disabled={isPending}
        className="rounded-lg bg-gradient-to-r from-[var(--lavender)] to-[var(--cyan)] px-4 py-2.5 font-semibold text-[var(--bg)] shadow-lg shadow-[var(--lavender)]/20 transition hover:opacity-95 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {isPending ? t("pending") : t("submit")}
      </button>
    </form>
  );
}
