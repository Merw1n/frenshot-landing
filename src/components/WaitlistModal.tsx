"use client";

import { useCallback, useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import { useTranslations } from "next-intl";
import { WaitlistForm } from "@/sections/Hero/WaitlistForm";
import { PostSubmitCard } from "@/sections/Hero/PostSubmitCard";
import type { WaitlistSuccess } from "@/lib/actions/waitlist";

interface Props {
  onClose: () => void;
  initialReferral?: string;
  initialSource?: string;
}

export function WaitlistModal({ onClose, initialReferral = "", initialSource = "" }: Props) {
  const t = useTranslations("waitlistModal");
  const [success, setSuccess] = useState<WaitlistSuccess | null>(null);

  const onSuccess = useCallback((data: WaitlistSuccess) => {
    setSuccess(data);
  }, []);

  /* Close on Escape key */
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handler);
    return () => document.removeEventListener("keydown", handler);
  }, [onClose]);

  /* Prevent body scroll while open */
  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, []);

  return (
    <AnimatePresence>
      <motion.div
        key="backdrop"
        className="fixed inset-0 z-[100] flex items-center justify-center px-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.2 }}
      >
        {/* Backdrop */}
        <div
          className="absolute inset-0 bg-black/70 backdrop-blur-sm"
          onClick={onClose}
          aria-hidden
        />

        {/* Panel */}
        <motion.div
          key="panel"
          className="relative z-10 w-full max-w-md rounded-2xl border border-[var(--border)] bg-[var(--bg-elev)] p-8 shadow-[0_32px_80px_rgba(0,0,0,0.5)]"
          initial={{ opacity: 0, scale: 0.94, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.94, y: 16 }}
          transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
          role="dialog"
          aria-modal="true"
          aria-label={t("ariaDialog")}
        >
          {/* Close button */}
          <button
            type="button"
            onClick={onClose}
            aria-label={t("ariaClose")}
            className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-lg text-[var(--fg-muted)] transition-colors hover:bg-white/10 hover:text-[var(--fg)]"
          >
            <X size={18} strokeWidth={2} />
          </button>

          {success ? (
            <PostSubmitCard data={success} />
          ) : (
            <div className="flex flex-col gap-6">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--brand-lavender)]">
                  {t("headerEyebrow")}
                </p>
                <h2 className="mt-1 text-2xl font-bold tracking-tight text-[var(--fg)]">{t("headerTitle")}</h2>
                <p className="mt-1.5 text-sm text-[var(--fg-muted)]">{t("headerBody")}</p>
              </div>

              <WaitlistForm
                onSuccess={onSuccess}
                initialReferral={initialReferral}
                initialSource={initialSource}
              />
            </div>
          )}
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
