"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useTranslations } from "next-intl";

export function RoadmapSection() {
  const t = useTranslations("roadmap");
  const reduce = useReducedMotion();
  const items = [
    { label: "Q1", text: t("q1") },
    { label: "Q2", text: t("q2") },
    { label: "Q3", text: t("q3") },
    { label: "Q4", text: t("q4") },
  ];

  return (
    <section className="border-y border-[var(--border)] bg-[var(--bg)] px-4 py-20 md:px-6">
      <div className="mx-auto max-w-6xl">
        <h2 className="text-3xl font-bold text-[var(--foreground)]">{t("title")}</h2>
        <div className="relative mt-10 grid gap-6 md:grid-cols-4">
          {!reduce && (
            <div className="absolute left-0 top-8 hidden h-px w-full bg-gradient-to-r from-[var(--lavender)]/40 via-[var(--cyan)]/40 to-transparent md:block" />
          )}
          {items.map((item, i) =>
            reduce ? (
              <div key={item.label} className="rounded-xl border border-[var(--border)] p-4">
                <p className="font-mono text-sm text-[var(--cyan)]">{item.label}</p>
                <p className="mt-2 text-sm text-[var(--foreground)]">{item.text}</p>
              </div>
            ) : (
              <motion.div
                key={item.label}
                className="rounded-xl border border-[var(--border)] p-4"
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.07, duration: 0.35 }}
              >
                <p className="font-mono text-sm text-[var(--cyan)]">{item.label}</p>
                <p className="mt-2 text-sm text-[var(--foreground)]">{item.text}</p>
              </motion.div>
            )
          )}
        </div>
      </div>
    </section>
  );
}
