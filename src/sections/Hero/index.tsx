"use client";

import { useCallback, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { useTranslations } from "next-intl";
import { AuroraBackground } from "@/sections/Hero/AuroraBackground";
import { PhotoWall } from "@/sections/Hero/PhotoWall";
import { RatingPlayground } from "@/sections/Hero/RatingPlayground";
import type { WaitlistSuccess } from "@/lib/actions/waitlist";
import { Pill } from "@/components/ui/Pill";
import { ActivityTicker } from "./ActivityTicker";
import { useWaitlistModal } from "@/context/WaitlistModalContext";
import { ArrowRight } from "lucide-react";

type Props = {
  initialReferral?: string;
  initialSource?: string;
};

export function Hero({ initialReferral = "", initialSource = "" }: Props) {
  const t = useTranslations("hero");
  const reduce = useReducedMotion();
  const [success, setSuccess] = useState<WaitlistSuccess | null>(null);
  const { openModal } = useWaitlistModal();
  const onSuccess = useCallback((data: WaitlistSuccess) => {
    setSuccess(data);
  }, []);

  const headlineTitleClass =
    "text-balance font-bold tracking-tight text-4xl leading-[1.1] md:text-5xl lg:text-6xl";

  const lineVariants = {
    hidden: { opacity: 0, y: 12 },
    visible: (delayMs: number) => ({
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.55,
        ease: [0.22, 1, 0.36, 1] as const,
        delay: delayMs / 1000,
      },
    }),
  };

  const headline = (
    <div className="space-y-4">
      <Pill className="mx-auto bg-[var(--lavender)]/15 capitalize text-[var(--lavender)] lg:mx-0">
        {t("badge")}
      </Pill>
      <h1 className={headlineTitleClass}>
        <span className="block text-[var(--foreground)]">{t("headlineLine1")}</span>
        <span className="block bg-gradient-to-r from-[var(--lavender)] to-[var(--cyan)] bg-clip-text text-transparent">
          {t("headlineLine2")}
        </span>
        <span className="block text-[var(--cyan)]">{t("headlineLine3")}</span>
      </h1>
      <p className="max-w-xl text-lg text-[var(--muted)]">{t("subheadLaunch")}</p>
      <button
        type="button"
        onClick={openModal}
        className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[var(--lavender)] to-[var(--cyan)] px-7 py-3.5 text-base font-semibold text-[var(--bg)] shadow-[0_8px_32px_rgba(184,126,255,0.35)] transition-all duration-150 hover:opacity-90 active:scale-[0.97]"
      >
        {t("ctaWaitlist")}
        <ArrowRight size={16} strokeWidth={2.5} />
      </button>
    </div>
  );

  const headlineMotion = (
    <div className="space-y-5">
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1], delay: 0 }}
      >
        <Pill className="bg-[var(--brand-lavender)]/15 capitalize text-[var(--brand-lavender)]">
          {t("badge")}
        </Pill>
      </motion.div>

      <h1 className={headlineTitleClass}>
        <motion.span
          className="block text-[var(--fg)]"
          variants={lineVariants}
          custom={80}
          initial="hidden"
          animate="visible"
        >
          {t("headlineLine1")}
        </motion.span>
        <motion.span
          className="block bg-gradient-to-r from-[var(--brand-lavender)] to-[var(--brand-cyan)] bg-clip-text text-transparent"
          variants={lineVariants}
          custom={200}
          initial="hidden"
          animate="visible"
        >
          {t("headlineLine2")}
        </motion.span>
        <motion.span
          className="block text-[var(--brand-cyan)]"
          variants={lineVariants}
          custom={310}
          initial="hidden"
          animate="visible"
        >
          {t("headlineLine3")}
        </motion.span>
      </h1>

      <motion.p
        className="max-w-md text-lg text-[var(--fg-muted)]"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1], delay: 0.42 }}
      >
        {t("subheadLaunch")}
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1], delay: 0.58 }}
      >
        <button
          type="button"
          onClick={openModal}
          className="group relative inline-flex items-center gap-2 overflow-hidden rounded-xl bg-gradient-to-r from-[var(--brand-lavender)] to-[var(--brand-cyan)] px-7 py-3.5 text-base font-semibold text-[var(--bg)] shadow-[0_8px_32px_rgba(184,126,255,0.35)] transition-all duration-200 hover:opacity-90 hover:shadow-[0_8px_40px_rgba(184,126,255,0.5)] active:scale-[0.97]"
        >
          {t("ctaWaitlist")}
          <ArrowRight size={16} strokeWidth={2.5} className="transition-transform duration-200 group-hover:translate-x-0.5" />
        </button>
      </motion.div>
    </div>
  );

  if (reduce) {
    return (
      <section
        id="waitlist"
        className="relative min-h-[85svh] overflow-hidden border-b border-[var(--border)] px-4 pt-28 pb-16 md:px-6 md:pt-32 md:pb-24"
      >
        <AuroraBackground />
        <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[1fr_1fr] lg:items-center">
          {headline}
          <div className="flex flex-col items-start gap-8">
            <PhotoWall />
            <RatingPlayground consensus={7.9} />
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      id="waitlist"
      className="relative min-h-[85svh] overflow-hidden border-b border-[var(--border)]"
    >
      <AuroraBackground />
      <PhotoWall />

      {/* Main content — sits above the photo wall */}
      <div className="relative z-20 mx-auto grid max-w-6xl gap-10 px-4 pb-24 pt-24 md:px-6 md:pt-32 lg:grid-cols-[1.15fr_1fr] lg:items-center lg:pb-28">
        {headlineMotion}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1], delay: 0.55 }}
        >
          <RatingPlayground consensus={7.9} />
        </motion.div>
      </div>

      {/* Live ticker pinned to the bottom edge */}
      <motion.div
        className="absolute inset-x-0 bottom-0 z-30"
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, ease: "easeOut", delay: 1 }}
      >
        <ActivityTicker />
      </motion.div>
    </section>
  );
}
