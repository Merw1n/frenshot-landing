"use client";

import { useCallback, useId, useState } from "react";
import { useTranslations } from "next-intl";
import type { WaitlistSuccess } from "@/lib/actions/waitlist";

export function PostSubmitCard({ data }: { data: WaitlistSuccess }) {
  const t = useTranslations("postSubmit");
  const referralInputId = useId();
  const [copied, setCopied] = useState(false);

  const referralUrl =
    typeof window !== "undefined"
      ? `${window.location.origin}${window.location.pathname}?ref=${data.referralCode}`
      : `/?ref=${data.referralCode}`;

  const tierLabel =
    data.tier === "FOUNDING" || /founding/i.test(data.tier)
      ? t("tierBadge")
      : data.tier;

  const copy = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(referralUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }, [referralUrl]);

  return (
    <div className="w-full max-w-md rounded-2xl border border-[var(--border)] bg-[var(--card)]/90 p-6 shadow-[0_24px_80px_rgba(0,226,226,0.08)]">
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--cyan)]">
        {t("title")}
      </p>
      <div className="mt-4 flex flex-wrap items-end gap-4">
        <div>
          <p className="text-sm text-[var(--muted)]">{t("positionLabel")}</p>
          <p className="text-4xl font-bold tabular-nums text-[var(--foreground)]">
            #{data.position.toLocaleString()}
          </p>
        </div>
        <div className="rounded-full border border-[var(--lavender)]/50 bg-[var(--lavender)]/15 px-3 py-1 text-sm font-medium text-[var(--lavender)]">
          {tierLabel}
        </div>
      </div>
      <p className="mt-1 text-xs text-[var(--muted)]">{t("tierLabel")}</p>

      <div className="mt-6 flex flex-col gap-2">
        <label htmlFor={referralInputId} className="text-sm text-[var(--muted)]">
          {t("referralLabel")}
        </label>
        <div className="flex gap-2">
          <input
            id={referralInputId}
            readOnly
            value={referralUrl}
            className="min-w-0 flex-1 truncate rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-xs text-[var(--foreground)]"
          />
          <button
            type="button"
            aria-label={t("copyLinkAria")}
            onClick={copy}
            className="shrink-0 rounded-lg border border-[var(--cyan)]/50 bg-[var(--cyan)]/10 px-4 py-2 text-sm font-medium text-[var(--cyan)] hover:bg-[var(--cyan)]/20"
          >
            {copied ? t("copied") : t("copy")}
          </button>
        </div>
        <span aria-live="polite" className="sr-only">
          {copied ? t("copied") : ""}
        </span>
      </div>
      <p className="mt-4 text-sm leading-relaxed text-[var(--muted)]">{t("inviteHint")}</p>
    </div>
  );
}
