"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useTranslations } from "next-intl";
import { CheckCircle2, Circle, Zap } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { ROADMAP_MILESTONES, type RoadmapStatus } from "@/content/roadmap";

/* ─── helpers ──────────────────────────────────────────────────── */

const STATUS_DOT_COLOR: Record<RoadmapStatus, string> = {
  done: "bg-[var(--brand-cyan)]",
  active: "bg-[var(--brand-lavender)]",
  upcoming: "bg-[var(--fg-muted)]/30",
};

const STATUS_RING_COLOR: Record<RoadmapStatus, string> = {
  done: "border-[var(--brand-cyan)]",
  active: "border-[var(--brand-lavender)]",
  upcoming: "border-[var(--fg-muted)]/30",
};

const STATUS_LABEL_COLOR: Record<RoadmapStatus, string> = {
  done: "text-[var(--brand-cyan)]",
  active: "text-[var(--brand-lavender)]",
  upcoming: "text-[var(--fg-muted)]",
};

function StatusIcon({ status }: { status: RoadmapStatus }) {
  if (status === "done") return <CheckCircle2 className="h-3.5 w-3.5" />;
  if (status === "active") return <Zap className="h-3.5 w-3.5" />;
  return <Circle className="h-3.5 w-3.5" />;
}

/* ─── component ─────────────────────────────────────────────────── */

export function Roadmap() {
  const t = useTranslations("roadmap");
  const reduce = useReducedMotion();

  return (
    <section
      id="roadmap"
      className="border-y border-[var(--border)] bg-[var(--bg)] px-4 py-20 md:px-6"
    >
      <Container>
        <motion.h2
          className="text-3xl font-bold text-[var(--fg)]"
          initial={reduce ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
        >
          {t("title")}
        </motion.h2>
        <p className="mt-2 text-sm text-[var(--fg-muted)]">{t("subtitle")}</p>

        {/* ── Desktop: horizontal ───────────────────────────────── */}
        <div className="relative mt-14 hidden md:block">
          {/* track line */}
          <div className="absolute top-[22px] left-0 right-0 h-px bg-[var(--border)]" />
          <div
            className="absolute top-[22px] left-0 h-px bg-gradient-to-r from-[var(--brand-cyan)] to-[var(--brand-lavender)]"
            style={{
              width: `${
                ((ROADMAP_MILESTONES.filter((m) => m.status === "done").length +
                  (ROADMAP_MILESTONES.some((m) => m.status === "active") ? 0.5 : 0)) /
                  (ROADMAP_MILESTONES.length - 1)) *
                100
              }%`,
            }}
          />

          <div className="relative grid grid-cols-4 gap-4">
            {ROADMAP_MILESTONES.map((milestone, i) => (
              <motion.div
                key={milestone.key}
                className="flex flex-col items-center"
                initial={reduce ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.35 }}
              >
                {/* dot */}
                <div className="relative z-10 mb-4 flex items-center justify-center">
                  <div
                    className={`h-11 w-11 rounded-full border-2 ${STATUS_RING_COLOR[milestone.status]} bg-[var(--bg)] flex items-center justify-center`}
                  >
                    <div
                      className={`h-4 w-4 rounded-full ${STATUS_DOT_COLOR[milestone.status]}`}
                    />
                  </div>
                  {milestone.status === "active" && !reduce && (
                    <span className="absolute inline-flex h-11 w-11 animate-ping rounded-full bg-[var(--brand-lavender)] opacity-20" />
                  )}
                </div>

                {/* label */}
                <p className="text-center text-sm font-semibold text-[var(--fg)]">
                  {t(`${milestone.key}.label`)}
                </p>
                <p className="mt-1 text-center text-xs text-[var(--fg-muted)] leading-snug px-1">
                  {t(`${milestone.key}.body`)}
                </p>

                {/* status badge */}
                <span
                  className={`mt-3 inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[10px] font-mono font-medium uppercase tracking-wider ${STATUS_LABEL_COLOR[milestone.status]} ${STATUS_RING_COLOR[milestone.status]}`}
                >
                  <StatusIcon status={milestone.status} />
                  {t(`status.${milestone.status}`)}
                </span>
              </motion.div>
            ))}
          </div>
        </div>

        {/* ── Mobile: vertical ─────────────────────────────────── */}
        <div className="relative mt-10 flex flex-col gap-0 md:hidden">
          {/* vertical track */}
          <div className="absolute left-[21px] top-0 bottom-0 w-px bg-[var(--border)]" />
          <div
            className="absolute left-[21px] top-0 w-px bg-gradient-to-b from-[var(--brand-cyan)] to-[var(--brand-lavender)]"
            style={{
              height: `${
                ((ROADMAP_MILESTONES.filter((m) => m.status === "done").length +
                  (ROADMAP_MILESTONES.some((m) => m.status === "active") ? 0.5 : 0)) /
                  (ROADMAP_MILESTONES.length - 1)) *
                100
              }%`,
            }}
          />

          {ROADMAP_MILESTONES.map((milestone, i) => (
            <motion.div
              key={milestone.key}
              className="relative flex items-start gap-4 pb-8 last:pb-0"
              initial={reduce ? false : { opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.35 }}
            >
              {/* dot */}
              <div className="relative z-10 flex-shrink-0">
                <div
                  className={`h-11 w-11 rounded-full border-2 ${STATUS_RING_COLOR[milestone.status]} bg-[var(--bg)] flex items-center justify-center`}
                >
                  <div
                    className={`h-4 w-4 rounded-full ${STATUS_DOT_COLOR[milestone.status]}`}
                  />
                </div>
                {milestone.status === "active" && !reduce && (
                  <span className="absolute inset-0 inline-flex animate-ping rounded-full bg-[var(--brand-lavender)] opacity-20" />
                )}
              </div>

              {/* content */}
              <div className="pt-2">
                <div className="flex flex-wrap items-center gap-2">
                  <p className="text-sm font-semibold text-[var(--fg)]">
                    {t(`${milestone.key}.label`)}
                  </p>
                  <span
                    className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[10px] font-mono font-medium uppercase tracking-wider ${STATUS_LABEL_COLOR[milestone.status]} ${STATUS_RING_COLOR[milestone.status]}`}
                  >
                    <StatusIcon status={milestone.status} />
                    {t(`status.${milestone.status}`)}
                  </span>
                </div>
                <p className="mt-1 text-xs text-[var(--fg-muted)] leading-snug max-w-xs">
                  {t(`${milestone.key}.body`)}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}
