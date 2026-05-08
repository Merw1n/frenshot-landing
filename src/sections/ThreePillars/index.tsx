"use client";

import type React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { useTranslations } from "next-intl";
import { Scale, ListChecks, Sparkles } from "lucide-react";
import { Container } from "@/components/layout/Container";

/* ─── Per-pillar design tokens ─────────────────────────────────────────────── */
const PILLARS = [
  {
    accent: "#B87EFF",
    glow: "rgba(184,126,255,0.25)",
    bg: "rgba(184,126,255,0.08)",
    border: "rgba(184,126,255,0.35)",
    Icon: Scale,
  },
  {
    accent: "#00E2E2",
    glow: "rgba(0,226,226,0.22)",
    bg: "rgba(0,226,226,0.07)",
    border: "rgba(0,226,226,0.35)",
    Icon: ListChecks,
  },
  {
    accent: "#FFB23F",
    glow: "rgba(255,178,63,0.22)",
    bg: "rgba(255,178,63,0.07)",
    border: "rgba(255,178,63,0.35)",
    Icon: Sparkles,
  },
] as const;

/* ─── Component ─────────────────────────────────────────────────────────────── */
export function ThreePillars() {
  const t = useTranslations("pillars");
  const reduce = useReducedMotion();

    const items = PILLARS.map((pillar, i) => ({
    ...pillar,
    title: t(`p${i + 1}Title` as "p1Title"),
    body: t(`p${i + 1}Body` as "p1Body"),
    index: i + 1,
  }));

  /* Static fallback for reduced-motion */
  if (reduce) {
    return (
      <section id="features" className="px-4 py-24 md:px-6">
        <Container>
          <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[rgba(184,126,255,0.3)] bg-[rgba(184,126,255,0.08)] px-3 py-1 text-xs font-semibold uppercase tracking-widest text-[#B87EFF]">
            Core principles
          </div>
          <h2 className="mt-3 text-3xl font-bold text-[var(--foreground)] md:text-4xl">
            {t("title")}
          </h2>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {items.map((item) => (
              <div
                key={item.title}
                className="relative rounded-2xl border p-6"
                style={{ borderColor: item.border, background: item.bg }}
              >
                <div
                  className="mb-5 flex h-14 w-14 items-center justify-center rounded-xl"
                  style={{ background: item.bg, color: item.accent }}
                >
                  <item.Icon size={28} strokeWidth={1.5} />
                </div>
                <span
                  className="mb-2 block text-xs font-bold uppercase tracking-widest"
                  style={{ color: item.accent }}
                >
                  0{item.index}
                </span>
                <h3 className="text-xl font-bold text-[var(--foreground)]">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">{item.body}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>
    );
  }

  return (
    <section id="features" className="relative overflow-hidden px-4 py-24 md:px-6">
      {/* Ambient background glows */}
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/4 top-0 h-64 w-64 -translate-x-1/2 rounded-full blur-[100px]"
        style={{ background: "rgba(184,126,255,0.12)" }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute right-1/4 bottom-0 h-64 w-64 translate-x-1/2 rounded-full blur-[100px]"
        style={{ background: "rgba(0,226,226,0.10)" }}
      />

      <Container className="relative">
        {/* Label badge */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          className="mb-3 inline-flex items-center gap-2 rounded-full border border-[rgba(184,126,255,0.3)] bg-[rgba(184,126,255,0.08)] px-3 py-1 text-xs font-semibold uppercase tracking-widest text-[#B87EFF]"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-[#B87EFF]" />
          Core principles
        </motion.div>

        {/* Heading */}
        <motion.h2
          className="mt-3 text-3xl font-bold md:text-4xl"
          style={{
            background: "linear-gradient(135deg, #F5F5F7 30%, #B87EFF 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text",
          }}
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45, delay: 0.05 }}
        >
          {t("title")}
        </motion.h2>

        {/* Cards grid */}
        <motion.div
          className="mt-12 grid gap-6 md:grid-cols-3"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-8%" }}
          variants={{
            hidden: {},
            show: { transition: { staggerChildren: 0.12 } },
          }}
        >
          {items.map((item) => (
            <PillarCard key={item.title} item={item} />
          ))}
        </motion.div>
      </Container>
    </section>
  );
}

/* ─── Pillar card ────────────────────────────────────────────────────────────── */
function PillarCard({
  item,
}: {
  item: (typeof PILLARS)[number] & { title: string; body: string; index: number; Icon: React.ComponentType<{ size?: number; strokeWidth?: number }> };
}) {
  return (
    <motion.div
      className="group relative cursor-default rounded-2xl p-px"
      variants={{
        hidden: { opacity: 0, y: 24 },
        show: { opacity: 1, y: 0 },
      }}
      transition={{ duration: 0.45, ease: [0.25, 0.46, 0.45, 0.94] }}
      whileHover={{ y: -6, transition: { duration: 0.25 } }}
    >
      {/* Gradient border ring — brightens on hover */}
      <motion.span
        aria-hidden
        className="pointer-events-none absolute inset-0 rounded-2xl"
        style={{
          background: `linear-gradient(135deg, ${item.border}, transparent 70%)`,
          opacity: 0.6,
        }}
        whileHover={{ opacity: 1 }}
        transition={{ duration: 0.25 }}
      />

      {/* Glow halo */}
      <motion.span
        aria-hidden
        className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 blur-xl transition-opacity duration-300 group-hover:opacity-100"
        style={{ background: item.glow }}
      />

      {/* Card body */}
      <div
        className="relative flex h-full flex-col rounded-2xl border p-7"
        style={{
          borderColor: "rgba(255,255,255,0.07)",
          background: `linear-gradient(160deg, ${item.bg} 0%, rgba(20,20,27,0.95) 100%)`,
        }}
      >
        {/* Icon */}
        <motion.div
          className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl"
          style={{ background: item.bg, color: item.accent }}
          whileHover={{ scale: 1.08, rotate: 3 }}
          transition={{ type: "spring", stiffness: 300, damping: 20 }}
        >
          <item.Icon size={30} strokeWidth={1.5} />
        </motion.div>

        {/* Index label */}
        <span
          className="mb-1 block text-xs font-bold uppercase tracking-widest"
          style={{ color: item.accent }}
        >
          0{item.index}
        </span>

        {/* Title */}
        <h3 className="text-xl font-bold text-[var(--foreground)]">{item.title}</h3>

        {/* Body */}
        <p className="mt-3 text-sm leading-relaxed text-[var(--muted)]">{item.body}</p>

        {/* Bottom accent line */}
        <motion.div
          className="mt-6 h-px w-0 rounded-full group-hover:w-full"
          style={{ background: `linear-gradient(90deg, ${item.accent}, transparent)` }}
          transition={{ duration: 0.4, ease: "easeOut" }}
        />
      </div>
    </motion.div>
  );
}
