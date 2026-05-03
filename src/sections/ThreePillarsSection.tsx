"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useTranslations } from "next-intl";

export function ThreePillarsSection() {
  const t = useTranslations("pillars");
  const reduce = useReducedMotion();

  const items = [
    { title: t("p1Title"), body: t("p1Body") },
    { title: t("p2Title"), body: t("p2Body") },
    { title: t("p3Title"), body: t("p3Body") },
  ];

  const grid = (
    <div className="mt-10 grid gap-6 md:grid-cols-3">
      {items.map((item, i) => (
        <div
          key={item.title}
          className="rounded-2xl border border-[var(--border)] bg-[var(--card)]/50 p-6"
        >
          <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-[var(--lavender)]/15 text-sm font-bold text-[var(--lavender)]">
            {i + 1}
          </div>
          <h3 className="text-lg font-semibold text-[var(--foreground)]">{item.title}</h3>
          <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">{item.body}</p>
        </div>
      ))}
    </div>
  );

  if (reduce) {
    return (
      <section id="features" className="px-4 py-20 md:px-6">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-3xl font-bold text-[var(--foreground)]">{t("title")}</h2>
          {grid}
        </div>
      </section>
    );
  }

  return (
    <section id="features" className="px-4 py-20 md:px-6">
      <div className="mx-auto max-w-6xl">
        <motion.h2
          className="text-3xl font-bold text-[var(--foreground)]"
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
        >
          {t("title")}
        </motion.h2>
        <motion.div
          className="mt-10 grid gap-6 md:grid-cols-3"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-10%" }}
          variants={{
            hidden: {},
            show: {
              transition: { staggerChildren: 0.08 },
            },
          }}
        >
          {items.map((item, i) => (
            <motion.div
              key={item.title}
              className="rounded-2xl border border-[var(--border)] bg-[var(--card)]/50 p-6"
              variants={{
                hidden: { opacity: 0, y: 16 },
                show: { opacity: 1, y: 0 },
              }}
              transition={{ duration: 0.35 }}
            >
              <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-[var(--lavender)]/15 text-sm font-bold text-[var(--lavender)]">
                {i + 1}
              </div>
              <h3 className="text-lg font-semibold text-[var(--foreground)]">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">{item.body}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
