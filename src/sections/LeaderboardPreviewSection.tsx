"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useTranslations } from "next-intl";

export function LeaderboardPreviewSection() {
  const t = useTranslations("leaderboardPreview");
  const reduce = useReducedMotion();
  const rows = [
    { user: t("mockA"), srp: "2,840" },
    { user: t("mockB"), srp: "2,612" },
    { user: t("mockC"), srp: "2,501" },
  ];

  const table = (
    <div className="mt-8 overflow-hidden rounded-xl border border-[var(--border)]">
      <table className="w-full text-left text-sm">
        <thead className="bg-[var(--card)] text-[var(--muted)]">
          <tr>
            <th className="px-4 py-3 font-medium">#</th>
            <th className="px-4 py-3 font-medium">{t("colUser")}</th>
            <th className="px-4 py-3 font-medium text-right">{t("colSrp")}</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={r.user} className="border-t border-[var(--border)]">
              <td className="px-4 py-3 text-[var(--muted)]">{i + 1}</td>
              <td className="px-4 py-3 font-medium text-[var(--foreground)]">{r.user}</td>
              <td className="px-4 py-3 text-right tabular-nums text-[var(--cyan)]">
                {r.srp}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );

  if (reduce) {
    return (
      <section id="leaderboard" className="border-t border-[var(--border)] px-4 py-20 md:px-6">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-3xl font-bold text-[var(--foreground)]">{t("title")}</h2>
          {table}
        </div>
      </section>
    );
  }

  return (
    <section id="leaderboard" className="border-t border-[var(--border)] px-4 py-20 md:px-6">
      <div className="mx-auto max-w-6xl">
        <motion.h2
          className="text-3xl font-bold text-[var(--foreground)]"
          initial={{ opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          {t("title")}
        </motion.h2>
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.06 }}
        >
          {table}
        </motion.div>
      </div>
    </section>
  );
}
