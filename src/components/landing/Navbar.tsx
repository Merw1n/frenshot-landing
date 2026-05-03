"use client";

import { useTranslations } from "next-intl";
import { LocaleSwitcher } from "./LocaleSwitcher";

const links: { href: string; key: "waitlist" | "features" | "missions" | "leaderboard" | "faq" }[] = [
  { href: "#waitlist", key: "waitlist" },
  { href: "#features", key: "features" },
  { href: "#missions", key: "missions" },
  { href: "#leaderboard", key: "leaderboard" },
  { href: "#faq", key: "faq" },
];

export function Navbar() {
  const t = useTranslations("nav");

  return (
    <header className="sticky top-0 z-50 border-b border-[var(--border)] bg-[var(--bg)]/75 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 md:px-6">
        <a href="#waitlist" className="font-semibold tracking-tight text-[var(--foreground)]">
          {t("brand")}
        </a>
        <nav className="hidden flex-1 items-center justify-center gap-6 text-sm text-[var(--muted)] md:flex">
          {links.map((l) => (
            <a
              key={l.key}
              href={l.href}
              className="transition-colors hover:text-[var(--cyan)]"
            >
              {t(l.key)}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <LocaleSwitcher />
        </div>
      </div>
      <div className="flex flex-wrap gap-3 border-t border-[var(--border)] px-4 py-2 md:hidden">
        {links.map((l) => (
          <a
            key={l.key}
            href={l.href}
            className="text-xs text-[var(--muted)] hover:text-[var(--cyan)]"
          >
            {t(l.key)}
          </a>
        ))}
      </div>
    </header>
  );
}
