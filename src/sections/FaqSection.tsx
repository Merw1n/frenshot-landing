"use client";

import { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { useTranslations } from "next-intl";

const KEYS = ["1", "2", "3"] as const;

export function FaqSection() {
  const t = useTranslations("faq");
  const reduce = useReducedMotion();
  const [open, setOpen] = useState<string | null>("1");

  const items = KEYS.map((k) => ({
    id: k,
    panelId: `faq-panel-${k}`,
    q: t(`q${k}` as "q1"),
    a: t(`a${k}` as "a1"),
  }));

  return (
    <section id="faq" className="px-4 py-20 md:px-6">
      <div className="mx-auto max-w-3xl">
        <h2 className="text-3xl font-bold text-[var(--foreground)]">{t("title")}</h2>
        <div className="mt-8 space-y-3">
          {items.map((item) => {
            const isOpen = open === item.id;
            return (
              <div
                key={item.id}
                className="rounded-xl border border-[var(--border)] bg-[var(--card)]/40"
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={item.panelId}
                  id={`faq-trigger-${item.id}`}
                  className="flex w-full items-center justify-between gap-4 px-4 py-4 text-left text-base font-medium text-[var(--foreground)]"
                  onClick={() => setOpen(isOpen ? null : item.id)}
                >
                  {item.q}
                  <span className="text-[var(--cyan)]">{isOpen ? "−" : "+"}</span>
                </button>
                {reduce ? (
                  isOpen ? (
                    <div
                      id={item.panelId}
                      role="region"
                      aria-labelledby={`faq-trigger-${item.id}`}
                      className="border-t border-[var(--border)] px-4 py-3 text-sm leading-relaxed text-[var(--muted)]"
                    >
                      {item.a}
                    </div>
                  ) : null
                ) : (
                  <AnimatePresence initial={false}>
                    {isOpen ? (
                      <motion.div
                        key="c"
                        id={item.panelId}
                        role="region"
                        aria-labelledby={`faq-trigger-${item.id}`}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.28 }}
                        className="overflow-hidden border-t border-[var(--border)]"
                      >
                        <p className="px-4 py-3 text-sm leading-relaxed text-[var(--muted)]">
                          {item.a}
                        </p>
                      </motion.div>
                    ) : null}
                  </AnimatePresence>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
