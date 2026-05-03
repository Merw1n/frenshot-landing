"use client";

import { useTranslations } from "next-intl";

export function ActivityTicker() {
  const t = useTranslations("ticker");
  const events = [t("e1"), t("e2"), t("e3"), t("e4")];
  const doubled = [...events, ...events];

  return (
    <div
      className="relative overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--card)]/50 py-2 text-sm text-[var(--muted)]"
      aria-hidden
    >
      <div className="activity-ticker-track whitespace-nowrap">
        {doubled.map((text, i) => (
          <span key={`${i}-${text}`} className="mx-6 inline-block">
            · {text}
          </span>
        ))}
      </div>
    </div>
  );
}
