"use client";

import { useId, useMemo, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { useTranslations } from "next-intl";
import { ratingReward } from "@/lib/ratingFormula";

const DEFAULT_CONSENSUS = 7.9;

type Props = { consensus?: number };

export function RatingPlayground({ consensus = DEFAULT_CONSENSUS }: Props) {
  const t = useTranslations("rating");
  const reduce = useReducedMotion();
  const [value, setValue] = useState(7.9);
  const sliderId = useId();
  const reward = useMemo(() => ratingReward(value, consensus), [value, consensus]);

  const bar = (
    <div className="mt-6 space-y-2">
      <div className="flex justify-between text-sm text-[var(--muted)]">
        <label htmlFor={sliderId} className="cursor-pointer">
          {t("sliderLabel")}
        </label>
        <span className="tabular-nums text-[var(--foreground)]">{value.toFixed(1)}</span>
      </div>
      <input
        id={sliderId}
        type="range"
        min={0}
        max={10}
        step={0.1}
        value={value}
        onChange={(e) => setValue(Number(e.target.value))}
        className="w-full accent-[var(--cyan)]"
      />
      <div className="flex justify-between text-sm">
        <span className="text-[var(--muted)]">{t("consensusLabel")}</span>
        <span className="tabular-nums text-[var(--lavender)]">{consensus.toFixed(1)}</span>
      </div>
      <div className="flex justify-between rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-sm">
        <span className="text-[var(--muted)]">{t("rewardLabel")}</span>
        <span className="text-xl font-bold tabular-nums text-[var(--cyan)]">{reward}</span>
      </div>
    </div>
  );

  if (reduce) {
    return (
      <section className="rounded-2xl border border-[var(--border)] bg-[var(--card)]/60 p-6 md:p-8">
        <h3 className="text-lg font-semibold text-[var(--foreground)]">{t("title")}</h3>
        {bar}
      </section>
    );
  }

  return (
    <motion.section
      className="rounded-2xl border border-[var(--border)] bg-[var(--card)]/60 p-6 md:p-8"
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-20%" }}
      transition={{ duration: 0.4 }}
    >
      <h3 className="text-lg font-semibold text-[var(--foreground)]">{t("title")}</h3>
      {bar}
    </motion.section>
  );
}
