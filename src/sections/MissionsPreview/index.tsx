"use client";

import { useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { useTranslations } from "next-intl";
import { Target, Sparkles, Link2, Trophy } from "lucide-react";
import { Container } from "@/components/layout/Container";

/* ─── Static layout + progress (copy from messages) ─────────────────────────── */
const MISSION_CONFIG = [
  {
    Icon: Target,
    cardKey: "card1" as const,
    progress: 3,
    total: 5,
    reward: 120,
    barGrad: "linear-gradient(135deg,#FFD74A 0%,#FFA726 100%)",
    accent: "#FFD74A",
    bg: "rgba(255,215,74,0.07)",
    border: "rgba(255,215,74,0.28)",
    glow: "rgba(255,200,0,0.18)",
  },
  {
    Icon: Sparkles,
    cardKey: "card2" as const,
    progress: 7,
    total: 10,
    reward: 300,
    barGrad: "linear-gradient(135deg,#B87EFF 0%,#D4A7FF 100%)",
    accent: "#B87EFF",
    bg: "rgba(184,126,255,0.07)",
    border: "rgba(184,126,255,0.28)",
    glow: "rgba(184,126,255,0.18)",
  },
  {
    Icon: Link2,
    cardKey: "card3" as const,
    progress: 1,
    total: 3,
    reward: 500,
    barGrad: "linear-gradient(135deg,#00E2E2 0%,#4AEFD5 100%)",
    accent: "#00E2E2",
    bg: "rgba(0,226,226,0.07)",
    border: "rgba(0,226,226,0.28)",
    glow: "rgba(0,226,226,0.16)",
  },
  {
    Icon: Trophy,
    cardKey: "card4" as const,
    progress: 45,
    total: 100,
    reward: 750,
    barGrad: "linear-gradient(135deg,#FF5E5B 0%,#FF8A80 100%)",
    accent: "#FF5E5B",
    bg: "rgba(255,94,91,0.07)",
    border: "rgba(255,94,91,0.28)",
    glow: "rgba(255,94,91,0.16)",
  },
] as const;

/* ─── Section ────────────────────────────────────────────────────────────────── */
export function MissionsPreview() {
  const t = useTranslations("missionsPreview");
  const reduce = useReducedMotion();
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeIdx, setActiveIdx] = useState(0);

  const scrollTo = (i: number) => {
    if (!trackRef.current) return;
    const card = trackRef.current.children[i] as HTMLElement | undefined;
    card?.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "start" });
    setActiveIdx(i);
  };

  const handleScroll = () => {
    if (!trackRef.current) return;
    const { scrollLeft } = trackRef.current;
    const cardW = (trackRef.current.firstElementChild as HTMLElement)?.offsetWidth ?? 1;
    setActiveIdx(Math.round(scrollLeft / (cardW + 16)));
  };

  return (
    <section id="missions" className="relative overflow-hidden py-24">
      {/* Ambient glows */}
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/4 top-1/3 h-[28rem] w-[28rem] -translate-x-1/2 rounded-full blur-[130px]"
        style={{ background: "rgba(184,126,255,0.10)" }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute right-1/4 bottom-4 h-64 w-64 rounded-full blur-[100px]"
        style={{ background: "rgba(255,215,74,0.08)" }}
      />

      <Container className="relative">
        {/* ── Section header ── */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          className="mb-3 inline-flex items-center gap-2 rounded-full border border-[rgba(255,215,74,0.35)] bg-[rgba(255,215,74,0.08)] px-3 py-1 text-xs font-semibold uppercase tracking-widest text-[#FFD74A]"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-[#FFD74A]" />
          {t("badge")}
        </motion.div>

        <motion.h2
          className="mt-3 text-3xl font-bold md:text-4xl"
          style={{
            background: "linear-gradient(135deg,#F5F5F7 30%,#FFD74A 100%)",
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

        <motion.p
          className="mt-3 max-w-xl text-sm leading-relaxed text-[var(--fg-muted)]"
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: 0.1 }}
        >
          {t("subtitle")}
        </motion.p>
      </Container>

      {/* ── Carousel track (mobile) ── */}
      <div className="relative mt-10 md:hidden">
        {/* Left fade */}
        <div
          aria-hidden
          className="pointer-events-none absolute left-0 top-0 z-10 h-full w-8"
          style={{ background: "linear-gradient(90deg,var(--bg) 0%,transparent 100%)" }}
        />
        {/* Right fade */}
        <div
          aria-hidden
          className="pointer-events-none absolute right-0 top-0 z-10 h-full w-8"
          style={{ background: "linear-gradient(270deg,var(--bg) 0%,transparent 100%)" }}
        />

        <div
          ref={trackRef}
          onScroll={handleScroll}
          className="flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth px-5 pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {MISSION_CONFIG.map((m) => (
            <div key={m.cardKey} className="w-[82vw] max-w-[320px] shrink-0 snap-start">
              <MissionCard cfg={m} reduce={!!reduce} />
            </div>
          ))}
        </div>

        {/* Dot indicators */}
        <div className="mt-5 flex justify-center gap-2">
          {MISSION_CONFIG.map((m, i) => (
            <button
              key={m.cardKey}
              aria-label={t("missionNav", { n: i + 1 })}
              onClick={() => scrollTo(i)}
              className="h-1.5 rounded-full transition-all duration-300"
              style={{
                width: activeIdx === i ? "28px" : "6px",
                background: activeIdx === i ? "#B87EFF" : "rgba(255,255,255,0.18)",
              }}
            />
          ))}
        </div>
      </div>

      {/* ── Grid (desktop) ── */}
      <Container className="relative mt-10 hidden md:block">
        <motion.div
          className="grid gap-5 md:grid-cols-2 lg:grid-cols-4"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-8%" }}
          variants={{
            hidden: {},
            show: { transition: { staggerChildren: 0.1 } },
          }}
        >
          {MISSION_CONFIG.map((m) => (
            <MissionCard key={m.cardKey} cfg={m} reduce={!!reduce} />
          ))}
        </motion.div>
      </Container>

      <Container className="relative mt-8 md:mt-6">
        <p className="text-center text-xs text-[var(--fg-muted)]/80">{t("mockNote")}</p>
      </Container>
    </section>
  );
}

/* ─── Mission card ───────────────────────────────────────────────────────────── */
type MissionCfg = (typeof MISSION_CONFIG)[number];

function MissionCard({
  cfg,
  reduce,
}: {
  cfg: MissionCfg;
  reduce: boolean;
}) {
  const t = useTranslations("missionsPreview");
  const m = cfg;
  const pct = Math.round((m.progress / m.total) * 100);
  const title = t(`${m.cardKey}.title`);
  const desc = t(`${m.cardKey}.desc`);
  const typeLabel = t(`${m.cardKey}.type`);

  const body = (
    <div
      className="relative flex h-full flex-col rounded-2xl p-5"
      style={{
        background: `linear-gradient(160deg,${m.bg} 0%,rgba(12,12,18,0.97) 100%)`,
        border: `1px solid ${m.border}`,
      }}
    >
      {/* Glow halo (desktop hover) */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 blur-2xl transition-opacity duration-300 group-hover:opacity-100"
        style={{ background: m.glow }}
      />

      {/* Icon + type badge */}
      <div className="relative mb-4 flex items-start justify-between">
        <div
          className="flex h-12 w-12 items-center justify-center rounded-xl"
          style={{ background: `${m.bg}` }}
        >
          <m.Icon size={22} strokeWidth={1.75} color={m.accent} />
        </div>
        <span
          className="self-start rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-widest"
          style={{ background: m.bg, color: m.accent, border: `1px solid ${m.border}` }}
        >
          {typeLabel}
        </span>
      </div>

      {/* Title */}
      <h3 className="relative text-sm font-bold leading-snug text-[var(--fg)]">{title}</h3>

      {/* Description */}
      <p className="relative mt-1.5 flex-1 text-xs leading-relaxed text-[var(--fg-muted)]">{desc}</p>

      {/* Progress */}
      <div className="relative mt-5">
        <div className="mb-1.5 flex items-center justify-between">
          <span
            className="text-[10px] font-semibold uppercase tracking-widest"
            style={{ color: m.accent }}
          >
            {t("progressLabel")}
          </span>
          <span className="text-[10px] tabular-nums text-[var(--fg-muted)]">
            {m.progress}/{m.total}
          </span>
        </div>
        <div
          className="h-1.5 w-full overflow-hidden rounded-full"
          style={{ background: "rgba(255,255,255,0.06)" }}
        >
          <div
            className="h-full rounded-full"
            style={{ width: `${pct}%`, background: m.barGrad }}
          />
        </div>
      </div>

      {/* Reward chip */}
      <div className="relative mt-4 flex items-center justify-between">
        <span
          className="inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-bold"
          style={{ background: "rgba(255,215,74,0.10)", color: "#FFD74A" }}
        >
          ⚡ +{m.reward} FREN
        </span>
        <span className="text-[10px] text-[var(--fg-muted)]">{t("percentDone", { pct })}</span>
      </div>

      {/* Bottom accent line */}
      <div
        className="relative mt-4 h-px w-0 rounded-full transition-all duration-500 group-hover:w-full"
        style={{ background: `linear-gradient(90deg,${m.accent},transparent)` }}
      />
    </div>
  );

  if (reduce) {
    return <div className="h-full">{body}</div>;
  }

  return (
    <motion.div
      className="group h-full cursor-default"
      variants={{
        hidden: { opacity: 0, y: 28 },
        show: { opacity: 1, y: 0 },
      }}
      transition={{ duration: 0.45, ease: [0.25, 0.46, 0.45, 0.94] }}
      whileHover={{ y: -6, transition: { duration: 0.22 } }}
      style={{ willChange: "transform" }}
    >
      {body}
    </motion.div>
  );
}
