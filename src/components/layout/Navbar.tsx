"use client";

import Image from "next/image";
import { useTranslations } from "next-intl";
import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { useWaitlistModal } from "@/context/WaitlistModalContext";
import Link from "next/link";

const links: { href: string; key: "features" | "missions" | "leaderboard" | "faq" }[] = [
  { href: "#features", key: "features" },
  { href: "#missions", key: "missions" },
  { href: "#leaderboard", key: "leaderboard" },
  { href: "#faq", key: "faq" },
];

export function Navbar() {
  const t = useTranslations("nav");
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { openModal } = useWaitlistModal();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleNavClick = () => setMenuOpen(false);
  const handleWaitlistClick = () => {
    setMenuOpen(false);
    openModal();
  };

  return (
    <header
      role="banner"
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "border-b border-white/10 backdrop-blur-xl shadow-[0_4px_32px_rgba(184,126,255,0.08)]"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 md:px-6">
        {/* Logo */}
        <Link
          href="/"
          aria-label="Frenshot — home"
          className="flex items-center gap-2.5 shrink-0 group"
        >
          <div className="relative w-8 h-8 md:w-9 md:h-9 transition-transform duration-200 group-hover:scale-105">
            <Image
              src="/Logo.png"
              alt="Frenshot logo"
              fill
              sizes="36px"
              priority
              className="object-contain drop-shadow-[0_0_10px_rgba(184,126,255,0.5)]"
            />
          </div>
          <span className="text-xl font-bold tracking-tight bg-gradient-to-r from-[#B87EFF] to-[#00E2E2] bg-clip-text text-transparent">
            {t("brand")}
          </span>
        </Link>

        {/* Desktop nav */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-6 text-sm text-[#A0A0AE] ml-auto mr-4"
        >
          {links.map((l) => (
            <a
              key={l.key}
              href={l.href}
              className="relative py-1 transition-colors duration-150 hover:text-white after:absolute after:bottom-0 after:left-0 after:h-px after:w-0 after:bg-gradient-to-r after:from-[#B87EFF] after:to-[#00E2E2] after:transition-[width] after:duration-200 hover:after:w-full"
            >
              {t(l.key)}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          {/* CTA */}
          <button
            type="button"
            onClick={handleWaitlistClick}
            className="hidden md:inline-flex items-center px-4 py-2 rounded-lg text-sm font-semibold bg-gradient-to-r from-[#B87EFF] to-[#00E2E2] text-[#0B0B0F] shadow-lg shadow-[#B87EFF]/20 hover:opacity-90 active:scale-95 transition-all duration-150"
          >
            {t("waitlist")}
          </button>

          {/* Mobile hamburger */}
          <button
            type="button"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            onClick={() => setMenuOpen((v) => !v)}
            className="md:hidden flex items-center justify-center w-9 h-9 rounded-md text-[#A0A0AE] hover:text-white transition-colors"
          >
            {menuOpen
              ? <X size={20} strokeWidth={2} />
              : <Menu size={20} strokeWidth={2} />
            }
          </button>
        </div>
      </div>

      {/* Mobile dropdown */}
      <div
        id="mobile-nav"
        className={`md:hidden overflow-hidden transition-all duration-300 ${
          menuOpen ? "max-h-80 border-t border-white/10" : "max-h-0"
        } bg-[#0B0B0F]/95 backdrop-blur-xl`}
      >
        <nav aria-label="Mobile navigation" className="flex flex-col px-4 py-4 gap-1">
          {links.map((l) => (
            <a
              key={l.key}
              href={l.href}
              onClick={handleNavClick}
              className="py-2.5 px-3 rounded-lg text-sm text-[#A0A0AE] hover:text-white hover:bg-white/5 transition-colors"
            >
              {t(l.key)}
            </a>
          ))}
          <button
            type="button"
            onClick={handleWaitlistClick}
            className="mt-2 py-2.5 px-4 rounded-lg text-sm font-semibold text-center bg-gradient-to-r from-[#B87EFF] to-[#00E2E2] text-[#0B0B0F] w-full"
          >
            {t("waitlist")}
          </button>
        </nav>
      </div>
    </header>
  );
}
