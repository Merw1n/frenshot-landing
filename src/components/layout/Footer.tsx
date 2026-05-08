import Image from "next/image";
import Link from "next/link";
import { getTranslations } from "next-intl/server";

const socialLinks = [
  {
    label: "X (Twitter)",
    href: "https://x.com/frenshot",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.74l7.73-8.835L1.254 2.25H8.08l4.253 5.622zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    ),
  },
  {
    label: "Telegram",
    href: "https://t.me/frenshot",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z" />
      </svg>
    ),
  },
  {
    label: "Discord",
    href: "https://discord.gg/frenshot",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028 14.09 14.09 0 0 0 1.226-1.994.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z" />
      </svg>
    ),
  },
];

const footerLinks = [
  { href: "#features", labelKey: "features" as const },
  { href: "#missions", labelKey: "missions" as const },
  { href: "#leaderboard", labelKey: "leaderboard" as const },
  { href: "#faq", labelKey: "faq" as const },
];

export async function Footer() {
  const t = await getTranslations("footer");
  const tNav = await getTranslations("nav");

  const year = new Date().getFullYear();

  return (
    <footer
      role="contentinfo"
      className="relative mt-16 border-t border-white/8 bg-[#0B0B0F]"
    >
      {/* Subtle top glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#B87EFF]/40 to-transparent"
      />

      <div className="mx-auto max-w-6xl px-4 md:px-6">
        {/* Main footer grid */}
        <div className="grid grid-cols-1 gap-10 py-14 md:grid-cols-3">
          {/* Brand column */}
          <div className="flex flex-col gap-4">
            <Link
              href="/"
              aria-label="Frenshot — home"
              className="flex items-center gap-2.5 w-fit group"
            >
              <div className="relative w-8 h-8 transition-transform duration-200 group-hover:scale-105">
                <Image
                  src="/Logo.png"
                  alt="Frenshot logo"
                  fill
                  sizes="32px"
                  className="object-contain drop-shadow-[0_0_8px_rgba(184,126,255,0.5)]"
                />
              </div>
              <span className="text-xl font-bold tracking-tight bg-gradient-to-r from-[#B87EFF] to-[#00E2E2] bg-clip-text text-transparent">
                Frenshot
              </span>
            </Link>
            <p className="text-sm leading-relaxed text-[#A0A0AE] max-w-[260px]">
              {t("tagline")}
            </p>

            {/* Social links */}
            <div className="flex items-center gap-3 mt-1">
              {socialLinks.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  aria-label={s.label}
                  rel="noopener noreferrer"
                  target="_blank"
                  className="flex items-center justify-center w-9 h-9 rounded-lg border border-white/8 text-[#A0A0AE] hover:text-white hover:border-[#B87EFF]/40 hover:bg-[#B87EFF]/8 transition-all duration-150"
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Nav links */}
          <nav aria-label="Footer navigation" className="flex flex-col gap-2">
            <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-[#A0A0AE]">
              {t("navTitle")}
            </p>
            {footerLinks.map((l) => (
              <a
                key={l.labelKey}
                href={l.href}
                className="text-sm text-[#A0A0AE] hover:text-white transition-colors w-fit"
              >
                {tNav(l.labelKey)}
              </a>
            ))}
          </nav>

          {/* Early access CTA */}
          <div className="flex flex-col gap-4">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#A0A0AE]">
              {t("earlyAccessTitle")}
            </p>
            <p className="text-sm text-[#A0A0AE] leading-relaxed">
              {t("earlyAccessBody")}
            </p>
            <a
              href="#waitlist"
              className="inline-flex items-center justify-center w-fit px-5 py-2.5 rounded-lg text-sm font-semibold bg-gradient-to-r from-[#B87EFF] to-[#00E2E2] text-[#0B0B0F] shadow-lg shadow-[#B87EFF]/20 hover:opacity-90 active:scale-95 transition-all duration-150"
            >
              {tNav("waitlist")}
            </a>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col gap-2 border-t border-white/8 py-6 text-xs text-[#A0A0AE] md:flex-row md:items-center md:justify-between">
          <p>© {year} Frenshot. {t("rights")}</p>
          <p className="opacity-70">{t("note")}</p>
        </div>
      </div>
    </footer>
  );
}
