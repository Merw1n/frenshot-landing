"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useTranslations } from "next-intl";

export function FinalCtaSection() {
  const t = useTranslations("finalCta");
  const reduce = useReducedMotion();

  const inner = (
    <div className="rounded-2xl border border-[var(--border)] bg-gradient-to-br from-[var(--lavender)]/15 via-[var(--card)] to-[var(--cyan)]/10 p-8 text-center md:p-12">
      <h2 className="text-2xl font-bold text-[var(--foreground)] md:text-3xl">
        {t("title")}
      </h2>
      <p className="mx-auto mt-3 max-w-xl text-[var(--muted)]">{t("body")}</p>
      <a
        href="#waitlist"
        className="mt-6 inline-flex rounded-lg bg-gradient-to-r from-[var(--lavender)] to-[var(--cyan)] px-6 py-3 font-semibold text-[var(--bg)] shadow-lg shadow-[var(--lavender)]/20"
      >
        {t("cta")}
      </a>
    </div>
  );

  if (reduce) {
    return (
      <section className="px-4 py-16 md:px-6">
        <div className="mx-auto max-w-6xl">{inner}</div>
      </section>
    );
  }

  return (
    <section className="px-4 py-16 md:px-6">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
        >
          {inner}
        </motion.div>
      </div>
    </section>
  );
}
