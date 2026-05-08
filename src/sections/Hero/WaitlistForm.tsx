"use client";

import { useActionState, useEffect, useRef } from "react";
import { useTranslations } from "next-intl";
import {
  submitWaitlist,
  type WaitlistSuccess,
} from "@/lib/actions/waitlist";
import type { WaitlistIssueMessage } from "@/lib/waitlistSchema";
import { useReferralCode } from "@/hooks/useReferralCode";
import { Input } from "@/components/ui/Input";
import { track } from "@/lib/analytics";

type Props = {
  onSuccess: (data: WaitlistSuccess) => void;
  initialReferral?: string;
  initialSource?: string;
  variant?: "default" | "inverted";
};

function isIssueMessage(s: string): s is WaitlistIssueMessage {
  return (
    s === "emailRequired" ||
    s === "invalidEmail" ||
    s === "handleInvalidChars"
  );
}

export function WaitlistForm({
  onSuccess,
  initialReferral = "",
  initialSource = "",
  variant = "default",
}: Props) {
  const inv = variant === "inverted";
  const t = useTranslations("waitlist");
  const { code: referralCode } = useReferralCode(initialReferral);
  const [state, formAction, isPending] = useActionState(submitWaitlist, null);
  const fired = useRef(false);

  useEffect(() => {
    if (state?.ok && !fired.current) {
      fired.current = true;
      track("waitlist_joined", {
        referral_code: state.referralCode ?? "",
        source: initialSource,
      });
      onSuccess(state);
    }
  }, [state, onSuccess, initialSource]);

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

  const labelClass = inv
    ? "text-xs font-semibold uppercase tracking-widest text-[#0B0B0F]/60"
    : "text-xs font-semibold uppercase tracking-widest text-[var(--fg-muted)]/70";

  const inputClass = inv
    ? "bg-white/20 border-white/40 text-[#0B0B0F] placeholder:text-[#0B0B0F]/35 focus:border-white/70 focus:shadow-[0_0_0_3px_rgba(255,255,255,0.15)]"
    : "";

  const errorClass = inv
    ? "text-xs text-red-800 font-medium"
    : "text-xs text-red-400/90";

  return (
    <form
      action={formAction}
      aria-busy={isPending}
      className="flex w-full max-w-md flex-col gap-4"
    >
      <div className="flex flex-col gap-1.5">
        <label htmlFor="email" className={labelClass}>
          {t("email")}
        </label>
        <Input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          required
          aria-invalid={emailMsg ? true : undefined}
          aria-describedby={emailMsg ? "email-error" : undefined}
          placeholder={t("emailPlaceholder")}
          className={inputClass}
        />
        {emailMsg ? (
          <p id="email-error" className={errorClass} role="alert">
            {emailMsg}
          </p>
        ) : null}
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="handle" className={labelClass}>
          {t("username")}
        </label>
        <Input
          id="handle"
          name="handle"
          type="text"
          autoComplete="username"
          aria-invalid={handleMsg ? true : undefined}
          aria-describedby={handleMsg ? "handle-error" : undefined}
          placeholder={t("usernamePlaceholder")}
          className={inputClass}
        />
        {handleMsg ? (
          <p id="handle-error" className={errorClass} role="alert">
            {handleMsg}
          </p>
        ) : null}
      </div>

      <input type="hidden" name="referralCode" value={referralCode} />
      <input type="hidden" name="source" value={initialSource} />

      {state && !state.ok && !emailCode && !handleCode ? (
        <p
          className={`text-xs ${inv ? "text-red-800 font-medium" : "text-red-400/90"}`}
          role="alert"
        >
          {state.errorCode === "apiUnavailable"
            ? t("errors.apiUnavailable")
            : (state.error ?? t("error"))}
        </p>
      ) : null}

      <button
        type="submit"
        disabled={isPending}
        className={
          inv
            ? "mt-1 w-full rounded-xl bg-[#0B0B0F] px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-black/25 transition-[opacity,transform] duration-150 hover:opacity-85 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50"
            : "mt-1 w-full rounded-xl bg-gradient-to-r from-[var(--brand-lavender)] to-[var(--brand-cyan)] px-4 py-3 text-sm font-semibold text-[var(--bg)] shadow-[0_4px_28px_rgba(184,126,255,0.30)] transition-[opacity,transform] duration-150 hover:opacity-90 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50"
        }
      >
        {isPending ? t("pending") : t("submit")}
      </button>
    </form>
  );
}
