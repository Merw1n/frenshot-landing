"use client";

import { useTranslations } from "next-intl";
import type { WaitlistSuccess } from "@/lib/actions/waitlist";
import { track } from "@/lib/analytics";

export function PostSubmitCard({ data }: { data: WaitlistSuccess }) {
  const t = useTranslations("postSubmit");

  const referralUrl =
    typeof window !== "undefined"
      ? `${window.location.origin}${window.location.pathname}?ref=${data.referralCode}`
      : `/?ref=${data.referralCode}`;

  const shareText = t("shareBody", { code: data.referralCode });

  const xHref = `https://twitter.com/intent/tweet?${new URLSearchParams({
    text: shareText,
    url: referralUrl,
  }).toString()}`;
  const tgHref = `https://t.me/share/url?${new URLSearchParams({
    url: referralUrl,
    text: shareText,
  }).toString()}`;
  const waHref = `https://wa.me/?text=${encodeURIComponent(`${shareText} ${referralUrl}`)}`;

  return (
    <div className="relative w-full max-w-md overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--card)]/90 p-8 shadow-[0_24px_80px_rgba(0,226,226,0.10)]">
      {/* ambient glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-16 left-1/2 h-40 w-64 -translate-x-1/2 rounded-full bg-[var(--brand-lavender)]/20 blur-3xl"
      />

      {/* checkmark */}
      <div className="relative mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-[var(--brand-lavender)]/30 to-[var(--brand-cyan)]/30 ring-1 ring-[var(--brand-cyan)]/30">
        <svg
          viewBox="0 0 24 24"
          fill="none"
          strokeWidth={2.2}
          stroke="currentColor"
          className="h-7 w-7 text-[var(--brand-cyan)]"
          aria-hidden
        >
          <polyline points="20 6 9 17 4 12" />
        </svg>
      </div>

      {/* headline */}
      <div className="relative mt-6 text-center">
        <h3 className="text-2xl font-bold tracking-tight text-[var(--fg)]">
          {t("title")}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-[var(--fg-muted)]">
          {t("notifyHint")}
        </p>
      </div>

      {/* divider */}
      <div className="relative my-6 h-px bg-gradient-to-r from-transparent via-[var(--border)] to-transparent" />

      {/* invite hint */}
      <p className="relative text-center text-sm text-[var(--fg-muted)]">
        {t("inviteHint")}
      </p>

      {/* share */}
      <div className="relative mt-5 flex justify-center gap-2">
        <a
          href={xHref}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={t("shareXAria")}
          onClick={() => track("referral_share", { channel: "x" })}
          className="rounded-lg border border-[var(--border)] px-4 py-2 text-xs font-medium text-[var(--fg-muted)] transition-colors hover:border-[var(--brand-lavender)]/50 hover:text-[var(--fg)]"
        >
          X
        </a>
        <a
          href={tgHref}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={t("shareTgAria")}
          onClick={() => track("referral_share", { channel: "telegram" })}
          className="rounded-lg border border-[var(--border)] px-4 py-2 text-xs font-medium text-[var(--fg-muted)] transition-colors hover:border-[var(--brand-cyan)]/50 hover:text-[var(--fg)]"
        >
          Telegram
        </a>
        <a
          href={waHref}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={t("shareWaAria")}
          onClick={() => track("referral_share", { channel: "whatsapp" })}
          className="rounded-lg border border-[var(--border)] px-4 py-2 text-xs font-medium text-[var(--fg-muted)] transition-colors hover:border-[var(--brand-lavender)]/50 hover:text-[var(--fg)]"
        >
          WhatsApp
        </a>
      </div>

      {/* pulsing status */}
      <div className="relative mt-6 flex items-center justify-center gap-2">
        <span className="relative flex h-1.5 w-1.5 shrink-0">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--brand-cyan)] opacity-60" />
          <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[var(--brand-cyan)]" />
        </span>
        <span className="text-xs text-[var(--fg-muted)]/60">{t("statusLive")}</span>
      </div>
    </div>
  );
}
