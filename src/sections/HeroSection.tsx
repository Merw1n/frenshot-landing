"use client";

import { useCallback, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { useTranslations } from "next-intl";
import { AuroraBackground } from "@/components/landing/AuroraBackground";
import { ActivityTicker } from "@/components/landing/ActivityTicker";
import { PhotoWall } from "@/components/landing/PhotoWall";
import { WaitlistForm } from "@/components/landing/WaitlistForm";
import { PostSubmitCard } from "@/components/landing/PostSubmitCard";
import type { WaitlistSuccess } from "@/lib/actions/waitlist";

export function HeroSection() {
  const t = useTranslations("hero");
  const reduce = useReducedMotion();
  const [success, setSuccess] = useState<WaitlistSuccess | null>(null);
  const onSuccess = useCallback((data: WaitlistSuccess) => {
    setSuccess(data);
  }, []);

  const headline = (
    <div className="space-y-4">
      <span className="inline-flex rounded-full border border-[var(--border)] bg-[var(--card)] px-3 py-1 text-xs font-medium uppercase tracking-wider text-[var(--cyan)]">
        {t("badge")}
      </span>
      <h1 className="text-balance text-4xl font-bold tracking-tight text-[var(--foreground)] md:text-5xl lg:text-6xl">
        {t("title")}
      </h1>
      <p className="max-w-xl text-lg text-[var(--muted)]">{t("subtitle")}</p>
      <p className="text-xs uppercase tracking-widest text-[var(--muted)]">
        {t("tickerLabel")}
      </p>
      <ActivityTicker />
    </div>
  );

  const formBlock = success ? (
    <PostSubmitCard data={success} />
  ) : (
    <WaitlistForm onSuccess={onSuccess} />
  );

  if (reduce) {
    return (
      <section
        id="waitlist"
        className="relative overflow-hidden border-b border-[var(--border)] px-4 py-16 md:px-6 md:py-24"
      >
        <AuroraBackground />
        <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[1fr_1fr] lg:items-center">
          {headline}
          <div className="flex flex-col items-start gap-8">
            {formBlock}
            <PhotoWall />
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      id="waitlist"
      className="relative overflow-hidden border-b border-[var(--border)] px-4 py-16 md:px-6 md:py-24"
    >
      <AuroraBackground />
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[1fr_1fr] lg:items-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          {headline}
        </motion.div>
        <motion.div
          className="flex flex-col items-start gap-8"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.08 }}
        >
          <motion.div
            key={success ? "done" : "form"}
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.35 }}
          >
            {formBlock}
          </motion.div>
          <PhotoWall />
        </motion.div>
      </div>
    </section>
  );
}
