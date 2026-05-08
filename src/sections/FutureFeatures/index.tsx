"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useTranslations } from "next-intl";
import {
  Gem,
  Swords,
  CalendarDays,
  Trophy,
  Sparkles,
  Users,
  Zap,
  Star,
  Layers,
  Globe,
} from "lucide-react";
import { Container } from "@/components/layout/Container";

const FEATURE_ICONS = [Gem, Swords, CalendarDays, Trophy, Sparkles, Users, Zap, Star, Layers, Globe];

const FEATURE_KEYS = [
  "snft",
  "squads",
  "seasonal",
  "pvp",
  "thematic",
  "guilds",
  "streakBoosts",
  "starCreators",
  "multiLayer",
  "globalEvents",
] as const;

const ACCENT_CLASSES = [
  "text-[var(--brand-lavender)] border-[var(--brand-lavender)]/20 bg-[var(--brand-lavender)]/5",
  "text-[var(--brand-cyan)] border-[var(--brand-cyan)]/20 bg-[var(--brand-cyan)]/5",
  "text-[var(--accent-warn)] border-[var(--accent-warn)]/20 bg-[var(--accent-warn)]/5",
  "text-[var(--brand-lavender)] border-[var(--brand-lavender)]/20 bg-[var(--brand-lavender)]/5",
  "text-[var(--brand-cyan)] border-[var(--brand-cyan)]/20 bg-[var(--brand-cyan)]/5",
  "text-[var(--accent-warn)] border-[var(--accent-warn)]/20 bg-[var(--accent-warn)]/5",
  "text-[var(--brand-lavender)] border-[var(--brand-lavender)]/20 bg-[var(--brand-lavender)]/5",
  "text-[var(--brand-cyan)] border-[var(--brand-cyan)]/20 bg-[var(--brand-cyan)]/5",
  "text-[var(--accent-warn)] border-[var(--accent-warn)]/20 bg-[var(--accent-warn)]/5",
  "text-[var(--brand-lavender)] border-[var(--brand-lavender)]/20 bg-[var(--brand-lavender)]/5",
];

export function FutureFeatures() {
  const t = useTranslations("futureFeatures");
  const reduce = useReducedMotion();

  return (
    <section
      id="future"
      className="border-b border-[var(--border)] bg-[var(--bg-elev)] px-4 py-20 md:px-6"
    >
      <Container>
        {/* header */}
        <motion.div
          className="max-w-2xl"
          initial={reduce ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
        >
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--brand-lavender)]/30 bg-[var(--brand-lavender)]/10 px-3 py-1 text-xs font-mono font-semibold uppercase tracking-widest text-[var(--brand-lavender)]">
            <Sparkles className="h-3 w-3" />
            {t("badge")}
          </span>
          <h2 className="mt-4 text-3xl font-bold text-[var(--fg)] md:text-4xl">
            {t("title")}
          </h2>
          <p className="mt-3 text-[var(--fg-muted)] leading-relaxed">{t("subtitle")}</p>
        </motion.div>

        {/* feature grid */}
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {FEATURE_KEYS.map((key, i) => {
            const Icon = FEATURE_ICONS[i];
            const accent = ACCENT_CLASSES[i % ACCENT_CLASSES.length];

            return (
              <motion.div
                key={key}
                className="group relative overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--bg)] p-5 transition-colors duration-200 hover:border-[var(--fg-muted)]/20"
                initial={reduce ? false : { opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.055, duration: 0.38 }}
              >
                {/* glow on hover */}
                <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  <div className="absolute -top-10 -right-10 h-32 w-32 rounded-full bg-[var(--brand-lavender)] opacity-[0.04] blur-3xl" />
                </div>

                <div
                  className={`mb-4 inline-flex h-10 w-10 items-center justify-center rounded-xl border ${accent}`}
                >
                  <Icon className="h-5 w-5" />
                </div>

                <h3 className="text-sm font-semibold text-[var(--fg)]">
                  {t(`${key}.title`)}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[var(--fg-muted)]">
                  {t(`${key}.body`)}
                </p>

                {/* "Post-launch" chip */}
                <div className="mt-4 inline-flex items-center gap-1 rounded-full bg-[var(--border)] px-2 py-0.5 text-[10px] font-mono text-[var(--fg-muted)]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent-warn)]" />
                  {t("chip")}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* bottom note */}
        <motion.p
          className="mt-10 text-center text-xs text-[var(--fg-muted)]"
          initial={reduce ? false : { opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4, duration: 0.4 }}
        >
          {t("note")}
        </motion.p>
      </Container>
    </section>
  );
}
