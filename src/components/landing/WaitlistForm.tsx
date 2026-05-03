"use client";

import { useActionState, useEffect, useRef } from "react";
import { useTranslations } from "next-intl";
import {
  submitWaitlist,
  type WaitlistSuccess,
} from "@/lib/actions/waitlist";
import type { WaitlistIssueMessage } from "@/lib/waitlistSchema";

type Props = {
  onSuccess: (data: WaitlistSuccess) => void;
};

function isIssueMessage(s: string): s is WaitlistIssueMessage {
  return (
    s === "emailRequired" ||
    s === "invalidEmail" ||
    s === "handleInvalidChars"
  );
}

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

  const emailCode = fieldErrors?.email?.[0];
  const handleCode = fieldErrors?.handle?.[0];

  const emailMsg =
    emailCode && isIssueMessage(emailCode)
      ? t(`errors.${emailCode}` as `errors.${WaitlistIssueMessage}`)
      : undefined;
  const handleMsg =
    handleCode && isIssueMessage(handleCode)
      ? t(`errors.${handleCode}` as `errors.${WaitlistIssueMessage}`)
      : undefined;

  return (
    <form
      action={formAction}
      aria-busy={isPending}
      className="flex w-full max-w-md flex-col gap-3"
    >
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
          aria-invalid={emailMsg ? true : undefined}
          aria-describedby={emailMsg ? "email-error" : undefined}
          className="rounded-lg border border-[var(--border)] bg-[var(--card)] px-3 py-2 text-[var(--foreground)] outline-none ring-[var(--lavender)]/40 placeholder:text-[var(--muted)] focus:ring-2"
          placeholder={t("emailPlaceholder")}
        />
        {emailMsg ? (
          <p id="email-error" className="text-xs text-red-400" role="alert">
            {emailMsg}
          </p>
        ) : null}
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
          aria-invalid={handleMsg ? true : undefined}
          aria-describedby={handleMsg ? "handle-error" : undefined}
          className="rounded-lg border border-[var(--border)] bg-[var(--card)] px-3 py-2 text-[var(--foreground)] outline-none ring-[var(--lavender)]/40 placeholder:text-[var(--muted)] focus:ring-2"
          placeholder={t("handlePlaceholder")}
        />
        {handleMsg ? (
          <p id="handle-error" className="text-xs text-red-400" role="alert">
            {handleMsg}
          </p>
        ) : null}
      </div>
      {state && !state.ok && !emailCode && !handleCode ? (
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
