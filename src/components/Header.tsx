"use client"

import { useState, useEffect } from "react";
import { AnimatedThemeToggler } from "./ui/animated-theme-toggler";
import { navItems } from "@/data/site";
import { FestiveToggle } from "./festive/FestiveToggle";
import { ChristmasLights } from "./festive/ChristmasLights";
import { LanguageToggle } from "./LanguageToggle";
import { useLang } from "@/i18n/LanguageProvider";

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { t } = useLang();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Fecha o menu mobile com Esc
  useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMobileOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [mobileOpen]);

  return (
    <header
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        scrolled ? "bg-background/80 backdrop-blur-xl border-b border-border/50 shadow-lg shadow-black/5" : "bg-transparent"
      }`}
    >
      <nav className="relative z-10 max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">
        <a href="#hero" className="shrink-0 font-bold text-[15px] min-[400px]:text-base sm:text-lg" aria-label={t.nav.backHome}>
          <span className="gradient-text">MARIAJULIAFELIX</span>
          <span className="hidden min-[360px]:inline text-muted-foreground font-normal">.dev</span>
        </a>

        {/* Desktop nav */}
        <ul className="hidden md:flex gap-1 text-sm">
          {navItems.map((item) => (
            <li key={item.key}>
              <a
                href={item.href}
                className="px-4 py-2 rounded-lg text-muted-foreground hover:text-foreground hover:bg-card transition-all duration-200"
              >
                {t.nav[item.key]}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-0.5 sm:gap-2">
          <LanguageToggle />
          <FestiveToggle />
          <AnimatedThemeToggler variant="star" />
          {/* Mobile toggle */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden p-2 rounded-lg hover:bg-card transition"
            aria-label={mobileOpen ? t.nav.closeMenu : t.nav.openMenu}
            aria-controls="mobile-menu"
            aria-expanded={mobileOpen}
          >
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
              {mobileOpen ? (
                <path d="M5 5L15 15M15 5L5 15" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              ) : (
                <path d="M3 5h14M3 10h14M3 15h14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              )}
            </svg>
          </button>
        </div>
      </nav>
      <ChristmasLights />

      {/* Mobile menu */}
      <div
        id="mobile-menu"
        aria-hidden={!mobileOpen}
        className={`md:hidden fixed inset-0 top-[65px] z-40 transition-all duration-300 ${
          mobileOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      >
        {/* Backdrop */}
        <div
          className="absolute inset-0 bg-background/60 backdrop-blur-sm"
          onClick={() => setMobileOpen(false)}
        />

        {/* Menu panel */}
        <div
          className={`relative mx-4 mt-4 rounded-2xl border border-border/50 bg-card/95 backdrop-blur-xl shadow-2xl shadow-black/20 overflow-hidden transition-all duration-300 ${
            mobileOpen ? "translate-y-0 scale-100" : "-translate-y-4 scale-95"
          }`}
        >
          <ul className="flex flex-col p-3 gap-1">
            {navItems.map((item, i) => (
              <li key={item.key}>
                <a
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  tabIndex={mobileOpen ? 0 : -1}
                  className="flex items-center gap-3 py-3.5 px-4 rounded-xl text-base font-medium text-muted-foreground hover:text-foreground hover:bg-brand-500/10 transition-all duration-200"
                  style={{ transitionDelay: mobileOpen ? `${i * 50}ms` : "0ms" }}
                >
                  {t.nav[item.key]}
                </a>
              </li>
            ))}
          </ul>

          {/* Decorative gradient */}
          <div className="h-1 bg-gradient-to-r from-brand-500 via-brand2-500 to-brand-500" />
        </div>
      </div>
    </header>
  );
}
