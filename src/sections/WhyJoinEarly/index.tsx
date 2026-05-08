"use client";

import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";
import { useRef } from "react";
import { useTranslations } from "next-intl";
import { Coins, ShieldCheck, Rocket, MessageCircleMore } from "lucide-react";
import { Container } from "@/components/layout/Container";

/* ─── Per-benefit design tokens ─────────────────────────────────────────────── */
const BENEFITS = [
  {
    key: "fren",
    accent: "#FFB23F",
    glow: "rgba(255,178,63,0.28)",
    bg: "rgba(255,178,63,0.08)",
    border: "rgba(255,178,63,0.38)",
    Icon: Coins,
  },
  {
    key: "sbt",
    accent: "#B87EFF",
    glow: "rgba(184,126,255,0.28)",
    bg: "rgba(184,126,255,0.08)",
    border: "rgba(184,126,255,0.38)",
    Icon: ShieldCheck,
  },
  {
    key: "access",
    accent: "#00E2E2",
    glow: "rgba(0,226,226,0.25)",
    bg: "rgba(0,226,226,0.07)",
    border: "rgba(0,226,226,0.38)",
    Icon: Rocket,
  },
  {
    key: "discord",
    accent: "#FF6B9D",
    glow: "rgba(255,107,157,0.25)",
    bg: "rgba(255,107,157,0.07)",
    border: "rgba(255,107,157,0.38)",
    Icon: MessageCircleMore,
  },
] as const;

/* ─── Component ─────────────────────────────────────────────────────────────── */
export function WhyJoinEarly() {
  const t = useTranslations("whyEarly");
  const reduce = useReducedMotion();

  const items = BENEFITS.map((b) => ({
    ...b,
    title: t(`${b.key}Title` as "frenTitle"),
    body:  t(`${b.key}Body`  as "frenBody"),
  }));

  if (reduce) {
    return (
      <section id="why-early" className="px-4 py-24 md:px-6">
        <Container>
          <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[rgba(255,178,63,0.3)] bg-[rgba(255,178,63,0.08)] px-3 py-1 text-xs font-semibold uppercase tracking-widest text-[#FFB23F]">
            Founding perks
          </div>
          <h2 className="mt-3 text-3xl font-bold text-[var(--foreground)] md:text-4xl">
            {t("title")}
          </h2>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {items.map((item) => (
              <div
                key={item.key}
                className="relative rounded-2xl border p-6"
                style={{ borderColor: item.border, background: item.bg }}
              >
                <div
                  className="mb-5 flex h-14 w-14 items-center justify-center rounded-xl"
                  style={{ background: item.bg, color: item.accent }}
                >
                  <item.Icon size={28} strokeWidth={1.6} />
                </div>
                <h3 className="text-lg font-bold text-[var(--foreground)]">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">{item.body}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>
    );
  }

  return (
    <section id="why-early" className="relative overflow-hidden px-4 py-24 md:px-6">
      {/* Ambient glows */}
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/3 top-0 h-72 w-72 -translate-x-1/2 rounded-full blur-[110px]"
        style={{ background: "rgba(184,126,255,0.10)" }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute right-1/4 bottom-0 h-72 w-72 translate-x-1/2 rounded-full blur-[110px]"
        style={{ background: "rgba(255,178,63,0.09)" }}
      />

      <Container className="relative">
        {/* Label badge */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          className="mb-3 inline-flex items-center gap-2 rounded-full border border-[rgba(255,178,63,0.3)] bg-[rgba(255,178,63,0.08)] px-3 py-1 text-xs font-semibold uppercase tracking-widest text-[#FFB23F]"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-[#FFB23F]" />
          Founding perks
        </motion.div>

        {/* Heading */}
        <motion.h2
          className="mt-3 text-3xl font-bold md:text-4xl"
          style={{
            background: "linear-gradient(135deg, #F5F5F7 30%, #FFB23F 100%)",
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
          className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-6%" }}
          variants={{
            hidden: {},
            show: { transition: { staggerChildren: 0.1 } },
          }}
        >
          {items.map((item) => (
            <BenefitCard key={item.key} item={item} />
          ))}
        </motion.div>
      </Container>
    </section>
  );
}

/* ─── Tilt card ──────────────────────────────────────────────────────────────── */
function BenefitCard({
  item,
}: {
  item: (typeof BENEFITS)[number] & { title: string; body: string; };
}) {
  const ref = useRef<HTMLDivElement>(null);

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);

  const springConfig = { stiffness: 220, damping: 22 };
  const rotateY = useSpring(useTransform(rawX, [-0.5, 0.5], [-10, 10]), springConfig);
  const rotateX = useSpring(useTransform(rawY, [-0.5, 0.5], [10, -10]), springConfig);

  function onMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    const el = ref.current;
    if (!el) return;
    const { left, top, width, height } = el.getBoundingClientRect();
    rawX.set((e.clientX - left) / width - 0.5);
    rawY.set((e.clientY - top) / height - 0.5);
  }

  function onMouseLeave() {
    rawX.set(0);
    rawY.set(0);
  }

  return (
    <motion.div
      ref={ref}
      className="group relative cursor-default"
      style={{ perspective: 900 }}
      variants={{
        hidden: { opacity: 0, y: 28 },
        show: { opacity: 1, y: 0 },
      }}
      transition={{ duration: 0.45, ease: [0.25, 0.46, 0.45, 0.94] }}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
    >
      {/* Tilt wrapper */}
      <motion.div
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        className="relative rounded-2xl p-px h-full"
      >
        {/* Gradient border ring */}
        <span
          aria-hidden
          className="pointer-events-none absolute inset-0 rounded-2xl opacity-60 transition-opacity duration-300 group-hover:opacity-100"
          style={{
            background: `linear-gradient(135deg, ${item.border}, transparent 70%)`,
          }}
        />

        {/* Glow halo */}
        <span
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
            transformStyle: "preserve-3d",
          }}
        >
          {/* Icon — lifted slightly in z */}
          <div
            className="mb-5 flex h-14 w-14 items-center justify-center rounded-xl transition-transform duration-300 group-hover:scale-105"
            style={{
              background: item.bg,
              color: item.accent,
              transform: "translateZ(24px)",
            }}
          >
            <item.Icon size={28} strokeWidth={1.6} />
          </div>

          {/* Title */}
          <h3
            className="text-lg font-bold text-[var(--foreground)]"
            style={{ transform: "translateZ(12px)" }}
          >
            {item.title}
          </h3>

          {/* Body */}
          <p
            className="mt-2 text-sm leading-relaxed text-[var(--muted)]"
            style={{ transform: "translateZ(8px)" }}
          >
            {item.body}
          </p>

          {/* Bottom accent line */}
          <div
            className="mt-6 h-px w-0 rounded-full transition-[width] duration-500 ease-out group-hover:w-full"
            style={{ background: `linear-gradient(90deg, ${item.accent}, transparent)` }}
          />
        </div>
      </motion.div>
    </motion.div>
  );
}
