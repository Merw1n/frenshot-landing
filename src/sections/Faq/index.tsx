"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { useTranslations } from "next-intl";
import { ChevronDown } from "lucide-react";
import { FAQ_IDS } from "@/content/faq";
import { Container } from "@/components/layout/Container";

/* ─── Single accordion item ────────────────────────────────────────────────── */
function FaqItem({
  num,
  q,
  a,
  defaultOpen,
}: {
  num: string;
  q: string;
  a: string;
  defaultOpen?: boolean;
}) {
  const [isOpen, setIsOpen] = useState(!!defaultOpen);
  const reduce = useReducedMotion();

  return (
    /* details is always open so the browser never hides the motion.div;
       visual open/close is fully owned by Framer Motion */
    <details
      open
      className="group/item"
      aria-label={q}
    >
      <summary
        aria-expanded={isOpen}
        onClick={(e) => {
          e.preventDefault();
          setIsOpen((o) => !o);
        }}
        className={[
          "flex cursor-pointer select-none list-none items-start gap-4 px-5 py-5",
          "transition-colors duration-200",
          "[&::-webkit-details-marker]:hidden",
        ].join(" ")}
      >
        {/* Number badge */}
        <span
          className={[
            "mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full",
            "text-[10px] font-bold tabular-nums transition-colors duration-300",
            isOpen
              ? "bg-[var(--brand-cyan)]/15 text-[var(--brand-cyan)]"
              : "bg-white/5 text-[var(--fg-muted)]",
          ].join(" ")}
        >
          {num}
        </span>

        {/* Question text */}
        <span
          className={[
            "flex-1 text-sm font-medium leading-snug transition-colors duration-200 sm:text-base",
            isOpen ? "text-[var(--fg)]" : "text-[var(--fg-muted)]",
          ].join(" ")}
        >
          {q}
        </span>

        {/* Chevron */}
        <motion.span
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.28, ease: [0.4, 0, 0.2, 1] }}
          className={[
            "mt-0.5 shrink-0 transition-colors duration-200",
            isOpen ? "text-[var(--brand-cyan)]" : "text-[var(--fg-muted)]",
          ].join(" ")}
          aria-hidden
        >
          <ChevronDown className="h-4 w-4" strokeWidth={2} />
        </motion.span>
      </summary>

      {/* Animated body */}
      <motion.div
        initial={false}
        animate={
          reduce
            ? {}
            : {
                height: isOpen ? "auto" : 0,
                opacity: isOpen ? 1 : 0,
              }
        }
        style={
          reduce
            ? { display: isOpen ? "block" : "none" }
            : { overflow: "hidden" }
        }
        transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
      >
        <p className="px-5 pb-5 pt-0 text-sm leading-relaxed text-[var(--fg-muted)] pl-[3.25rem]">
          {a}
        </p>
      </motion.div>
    </details>
  );
}

/* ─── Section ───────────────────────────────────────────────────────────────── */
export function Faq() {
  const t = useTranslations("faq");

  const items = FAQ_IDS.map((k) => ({
    id: k,
    num: k.padStart(2, "0"),
    q: t(`q${k}` as "q1"),
    a: t(`a${k}` as "a1"),
  }));

  return (
    <section id="faq" className="relative py-20 md:py-28">
      {/* Ambient glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="absolute left-1/2 top-1/2 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[var(--brand-lavender)]/5 blur-[120px]" />
      </div>

      <Container className="relative max-w-2xl px-4 md:px-6">
        {/* Header */}
        <div className="mb-12 text-center">
          <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-[var(--brand-lavender)]/25 bg-[var(--brand-lavender)]/8 px-3 py-1 text-xs font-medium text-[var(--brand-lavender)]">
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--brand-lavender)]" />
            {t("eyebrow")}
          </span>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-[var(--fg)] sm:text-4xl">
            {t("title")}
          </h2>
          <p className="mt-3 text-sm text-[var(--fg-muted)]">{t("intro")}</p>
        </div>

        {/* Accordion list */}
        <div className="space-y-2">
          {items.map((item, i) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.4, delay: i * 0.05, ease: [0.4, 0, 0.2, 1] }}
              className="overflow-hidden rounded-xl border border-white/[0.07] bg-white/[0.03] backdrop-blur-sm transition-colors duration-200 hover:border-white/[0.12] hover:bg-white/[0.05]"
            >
              <FaqItem
                num={item.num}
                q={item.q}
                a={item.a}
                defaultOpen={i === 0}
              />
            </motion.div>
          ))}
        </div>

        {/* Bottom hint */}
        <p className="mt-8 text-center text-xs text-[var(--fg-muted)]/60">
          {t.rich("ctaRich", {
            link: (chunks) => (
              <a href="#waitlist" className="text-[var(--brand-cyan)] underline-offset-2 hover:underline">
                {chunks}
              </a>
            ),
          })}
        </p>
      </Container>
    </section>
  );
}
