"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useTranslations } from "next-intl";

export function MissionsPreviewSection() {
  const t = useTranslations("missionsPreview");
  const reduce = useReducedMotion();
  const cards = [
    { title: t("card1"), hue: "from-[var(--lavender)]/30" },
    { title: t("card2"), hue: "from-[var(--cyan)]/25" },
    { title: t("card3"), hue: "from-[var(--lavender)]/20" },
  ];

  return (
    <section id="missions" className="px-4 py-20 md:px-6">
      <div className="mx-auto max-w-6xl">
        <h2 className="text-3xl font-bold text-[var(--foreground)]">{t("title")}</h2>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {cards.map((c, i) =>
            reduce ? (
              <div
                key={c.title}
                className={`rounded-2xl border border-[var(--border)] bg-gradient-to-br ${c.hue} to-[var(--card)] p-6`}
              >
                <h3 className="font-semibold text-[var(--foreground)]">{c.title}</h3>
                <p className="mt-3 text-sm text-[var(--muted)]">{t("mockNote")}</p>
              </div>
            ) : (
              <motion.div
                key={c.title}
                className={`rounded-2xl border border-[var(--border)] bg-gradient-to-br ${c.hue} to-[var(--card)] p-6`}
                initial={{ opacity: 0, scale: 0.97 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08, duration: 0.35 }}
                whileHover={{ y: -4 }}
              >
                <h3 className="font-semibold text-[var(--foreground)]">{c.title}</h3>
                <p className="mt-3 text-sm text-[var(--muted)]">{t("mockNote")}</p>
              </motion.div>
            )
          )}
        </div>
      </div>
    </section>
  );
}
