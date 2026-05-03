"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useTranslations } from "next-intl";

export function MiniDemoSection() {
  const t = useTranslations("miniDemo");
  const reduce = useReducedMotion();

  const steps = [
    { title: t("step1Title"), body: t("step1Body") },
    { title: t("step2Title"), body: t("step2Body") },
    { title: t("step3Title"), body: t("step3Body") },
  ];

  return (
    <section className="border-y border-[var(--border)] bg-[var(--card)]/20 px-4 py-20 md:px-6">
      <div className="mx-auto flex max-w-6xl flex-col gap-10 lg:flex-row lg:items-start">
        <div className="lg:w-1/3">
          <h2 className="text-3xl font-bold text-[var(--foreground)]">{t("title")}</h2>
        </div>
        <div className="flex flex-1 flex-col gap-8">
          {reduce
            ? steps.map((step, i) => (
                <div key={step.title} className="relative flex gap-4 md:gap-6">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-[var(--cyan)]/40 bg-[var(--cyan)]/10 font-mono text-lg font-bold text-[var(--cyan)]">
                    {i + 1}
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-[var(--foreground)]">
                      {step.title}
                    </h3>
                    <p className="mt-1 text-[var(--muted)]">{step.body}</p>
                  </div>
                </div>
              ))
            : steps.map((step, i) => (
                <motion.div
                  key={step.title}
                  className="relative flex gap-4 md:gap-6"
                  initial={{ opacity: 0, x: -12 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.1 }}
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-[var(--cyan)]/40 bg-[var(--cyan)]/10 font-mono text-lg font-bold text-[var(--cyan)]">
                    {i + 1}
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-[var(--foreground)]">
                      {step.title}
                    </h3>
                    <p className="mt-1 text-[var(--muted)]">{step.body}</p>
                  </div>
                </motion.div>
              ))}
        </div>
      </div>
    </section>
  );
}
