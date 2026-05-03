"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useTranslations } from "next-intl";

export function WhyJoinEarlySection() {
  const t = useTranslations("whyEarly");
  const reduce = useReducedMotion();
  const bullets = [t("b1"), t("b2"), t("b3")];

  return (
    <section className="px-4 py-20 md:px-6">
      <div className="mx-auto max-w-6xl">
        <h2 className="text-3xl font-bold text-[var(--foreground)]">{t("title")}</h2>
        <ul className="mt-8 space-y-4">
          {bullets.map((text, i) =>
            reduce ? (
              <li
                key={text}
                className="flex gap-3 text-[var(--muted)]"
              >
                <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-[var(--lavender)]" />
                {text}
              </li>
            ) : (
              <motion.li
                key={text}
                className="flex gap-3 text-[var(--muted)]"
                initial={{ opacity: 0, y: 8 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06, duration: 0.35 }}
              >
                <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-[var(--lavender)]" />
                {text}
              </motion.li>
            )
          )}
        </ul>
      </div>
    </section>
  );
}
