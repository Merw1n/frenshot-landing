"use client";

import { useTranslations } from "next-intl";
import { ACTIVITY_TICKER_KEYS } from "@/data/activityFeed";

type EventKey = (typeof ACTIVITY_TICKER_KEYS)[number];

const EVENT_META: Record<EventKey, { text: string; dot: string }> = {
  e1: { text: "text-[var(--brand-lavender)]", dot: "bg-[var(--brand-lavender)] shadow-[0_0_6px_var(--brand-lavender)]" },
  e2: { text: "text-[var(--brand-cyan)]",     dot: "bg-[var(--brand-cyan)]     shadow-[0_0_6px_var(--brand-cyan)]" },
  e3: { text: "text-[var(--accent-warn)]",    dot: "bg-[var(--accent-warn)]    shadow-[0_0_6px_var(--accent-warn)]" },
  e4: { text: "text-[var(--fg-muted)]",       dot: "bg-[var(--fg-muted)]" },
};

export function ActivityTicker() {
  const t = useTranslations("ticker");
  const events = ACTIVITY_TICKER_KEYS.map((k) => ({ key: k, text: t(k) }));
  const doubled = [...events, ...events];

  return (
    <div
      className="flex items-center overflow-hidden border border-[var(--border)] bg-[var(--bg-elev)]"
      aria-hidden
    >
      {/* LIVE badge */}
      <div className="relative z-10 flex shrink-0 items-center gap-2 border-r border-[var(--border)] px-3 py-2.5">
        <span className="live-pulse-dot h-1.5 w-1.5 rounded-full bg-[var(--brand-cyan)]" />
        <span className="text-[10px] font-semibold uppercase tracking-widest text-[var(--brand-cyan)]">
          Live
        </span>
      </div>

      {/* Scrolling track with edge fade */}
      <div
        className="min-w-0 flex-1 overflow-hidden"
        style={{
          maskImage: "linear-gradient(to right, transparent, black 8%, black 92%, transparent)",
          WebkitMaskImage: "linear-gradient(to right, transparent, black 8%, black 92%, transparent)",
        }}
      >
        <div className="activity-ticker-track whitespace-nowrap py-2.5 text-sm">
          {doubled.map(({ key, text }, i) => (
            <span key={`${i}-${key}`} className="mx-6 inline-flex items-center gap-2">
              <span className={`inline-block h-1.5 w-1.5 shrink-0 rounded-full ${EVENT_META[key].dot}`} />
              <span className={EVENT_META[key].text}>{text}</span>
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
