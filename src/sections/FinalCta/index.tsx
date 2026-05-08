"use client";

import { useCallback, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { useTranslations } from "next-intl";
import { WaitlistForm } from "@/sections/Hero/WaitlistForm";
import { PostSubmitCard } from "@/sections/Hero/PostSubmitCard";
import type { WaitlistSuccess } from "@/lib/actions/waitlist";

type Props = {
  initialReferral?: string;
  initialSource?: string;
};

export function FinalCta({ initialReferral = "", initialSource = "" }: Props) {
  const t = useTranslations("finalCta");
  const reduce = useReducedMotion();
  const [success, setSuccess] = useState<WaitlistSuccess | null>(null);
  const onSuccess = useCallback((data: WaitlistSuccess) => setSuccess(data), []);

  const inner = (
    <section
      id="final-cta"
      className="relative overflow-hidden border-t border-[var(--border)]"
      style={{ background: "#14141B" }}
    >
      {/* Ambient glows */}
      <div
        aria-hidden
        className="pointer-events-none absolute -left-32 top-0 h-[480px] w-[480px] rounded-full blur-[130px]"
        style={{ background: "rgba(184,126,255,0.12)" }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -right-32 bottom-0 h-[400px] w-[400px] rounded-full blur-[120px]"
        style={{ background: "rgba(0,226,226,0.10)" }}
      />

      <div className="relative mx-auto flex max-w-2xl flex-col items-center gap-6 px-4 py-24 text-center md:py-32">
        {/* Eyebrow pill */}
        <div
          className="inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-semibold uppercase tracking-widest"
          style={{
            borderColor: "rgba(184,126,255,0.30)",
            background: "rgba(184,126,255,0.08)",
            color: "var(--brand-lavender)",
          }}
        >
          <span
            className="h-1.5 w-1.5 rounded-full"
            style={{ background: "var(--brand-lavender)" }}
          />
          {t("eyebrow")}
        </div>

        {/* Heading — gradient clip text */}
        <h2
          className="text-balance text-4xl font-bold tracking-tight md:text-5xl lg:text-[3.25rem] leading-[1.1]"
          style={{
            background: "linear-gradient(135deg, #F5F5F7 20%, var(--brand-lavender) 60%, var(--brand-cyan) 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text",
          }}
        >
          {t("title")}
        </h2>

        {/* Subtext */}
        <p className="max-w-sm text-base leading-relaxed text-[var(--fg-muted)] md:text-lg">
          {t("body")}
        </p>

        {/* Form area */}
        <div className="mt-2 w-full max-w-md">
          {success ? (
            <PostSubmitCard data={success} />
          ) : (
            <WaitlistForm
              onSuccess={onSuccess}
              initialReferral={initialReferral}
              initialSource={initialSource}
            />
          )}
        </div>
      </div>
    </section>
  );

  if (reduce) return inner;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
    >
      {inner}
    </motion.div>
  );
}
