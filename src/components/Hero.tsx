"use client"

import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronDown, FileText } from "lucide-react";
import { PixelatedCanvas } from "./ui/pixelated-canvas";
import { AnimatedSpan, Terminal, TypingAnimation } from "./ui/terminal";
import { HyperText } from "./ui/hyper-text";
import { FadeIn } from "./ui/motion-wrapper";
import { GithubIcon, LinkedinIcon } from "./icons";
import { ResumeModal } from "./ResumeModal";
import { resumes, social, type Resume } from "@/data/site";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { DetectionBox } from "./ui/detection-box";
import { useFestive } from "./festive/FestiveProvider";
import { launchFireworks } from "./festive/fireworks";
import { PixelTree } from "./festive/PixelTree";
import { useAchievements } from "./achievements/AchievementsProvider";
import { daysUntilNewYear, newYear } from "@/lib/season";
import { useLang } from "@/i18n/LanguageProvider";
import type { UI } from "@/i18n/ui";

const links = [
  { Icon: GithubIcon, label: "GitHub", href: social.github, gradient: "from-gray-700 to-gray-900 dark:from-gray-600 dark:to-gray-800" },
  { Icon: LinkedinIcon, label: "LinkedIn", href: social.linkedin, gradient: "from-brand-500 to-brand-700" },
];

/** Cor de cada linha do terminal (o texto vem de src/i18n/ui.ts, na mesma ordem). */
const terminalColors = [
  "text-brand-400",
  "text-neutral-200",
  "text-neutral-500",
  "text-brand-400",
  "text-brand2-400",
  "text-brand2-400",
  "text-brand2-400",
];

function terminalLines(t: UI): { text: string; className: string }[] {
  return [
    ...t.hero.terminal.map((text, i) => ({ text, className: terminalColors[i] ?? "text-neutral-200" })),
    { text: " ", className: "text-neutral-500" },
  ];
}

function festiveLines(t: UI): { text: string; className: string }[] {
  const now = new Date();
  const year = newYear(now);
  const days = daysUntilNewYear(now);
  return [
    { text: `→ git commit -m "${t.hero.commitMsg(year)}"`, className: "text-yellow-300" },
    { text: days > 0 ? t.hero.daysLeft(days, year) : t.hero.yearArrived(year), className: "text-red-400" },
    { text: " ", className: "text-neutral-500" },
  ];
}

const canvasProps = {
  src: "/maju.png",
  cellSize: 3,
  dotScale: 0.9,
  shape: "square",
  backgroundColor: "#000000",
  dropoutStrength: 0,
  interactive: true,
  distortionStrength: 3,
  distortionRadius: 80,
  distortionMode: "swirl",
  followSpeed: 0.2,
  jitterStrength: 4,
  jitterSpeed: 4,
  sampleAverage: true,
  tintColor: "#FFFFFF",
  maxFps: 24,
  className: "rounded-xl",
} as const;

export function Hero() {
  const [cvOpen, setCvOpen] = useState(false);
  const [cvPreview, setCvPreview] = useState<Resume | null>(null);
  const cvRef = useRef<HTMLDivElement>(null);
  const isLarge = useMediaQuery("(min-width: 1024px)");
  const closePreview = useCallback(() => setCvPreview(null), []);
  const { enabled: festive } = useFestive();
  const { lang, t } = useLang();
  const lines = festive ? [...terminalLines(t), ...festiveLines(t)] : terminalLines(t);
  // Com o site em inglês, o currículo em inglês vem primeiro.
  const orderedResumes = lang === "en" ? [...resumes].reverse() : resumes;

  const { unlock } = useAchievements();
  const celebrate = (e: React.MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    launchFireworks(rect.left + rect.width / 2, rect.top);
    unlock("fogos");
  };

  useEffect(() => {
    if (!cvOpen) return;
    function handleClickOutside(e: MouseEvent) {
      if (cvRef.current && !cvRef.current.contains(e.target as Node)) setCvOpen(false);
    }
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setCvOpen(false);
    document.addEventListener("mousedown", handleClickOutside);
    window.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      window.removeEventListener("keydown", onKey);
    };
  }, [cvOpen]);

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center px-4 pt-28 pb-20 md:py-0 overflow-hidden bg-gradient-to-br from-brand-950/40 via-background to-brand2-950/20">
      {/* Background blobs */}
      <div aria-hidden="true" className="absolute top-1/4 -left-32 w-[500px] h-[500px] bg-brand-500/30 rounded-full blur-[100px]" />
      <div aria-hidden="true" className="absolute bottom-1/4 -right-32 w-[400px] h-[400px] bg-brand2-500/25 rounded-full blur-[100px]" />
      <div aria-hidden="true" className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-brand-600/10 rounded-full blur-[120px]" />

      <div className="relative flex flex-col md:flex-row items-center max-w-6xl mx-auto w-full gap-12 lg:gap-16">
        {/* Left content */}
        <FadeIn className="z-10 flex-1 md:flex-[1.15] w-full" direction="up" duration={0.8}>
          {festive ? (
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-red-500/40 bg-red-500/10 mb-6 shadow-sm shadow-red-500/10">
              <PixelTree className="w-4 h-5" />
              <span className="text-sm font-medium text-red-600 dark:text-red-400">{t.hero.festiveBadge(newYear())}</span>
            </div>
          ) : (
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-green-500/40 bg-green-500/10 mb-6 shadow-sm shadow-green-500/10">
              <span className="w-2.5 h-2.5 rounded-full bg-green-600 animate-pulse shadow-lg shadow-green-400/50" />
              <span className="text-sm font-medium text-green-600 dark:text-green-400">{t.hero.badge}</span>
            </div>
          )}

          <h1 className="text-4xl sm:text-5xl lg:text-[3.4rem] font-bold leading-[1.1]" aria-label="Hello World! Maria Julia Felix">
            <span className="block" aria-hidden="true">
              {festive ? (
                <button type="button" tabIndex={-1} onClick={celebrate} className="cursor-pointer" title={t.hero.fireworksTitle}>
                  <HyperText text="Hello World!" duration={1000} />
                </button>
              ) : (
                <HyperText text="Hello World!" duration={1000} />
              )}
            </span>
            <span className="block gradient-text glow-text" aria-hidden="true">Maria Julia Felix</span>
          </h1>

          <p className="mt-5 max-w-md text-base md:text-lg text-foreground/60">
            {t.hero.summary}
          </p>

          <div className="flex flex-col sm:flex-row flex-wrap gap-3 sm:gap-4 mt-8">
            {links.map(({ Icon, label, href, gradient }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative flex items-center justify-center gap-2.5 rounded-xl overflow-hidden transition-all duration-300 hover:scale-105 active:scale-95 px-5 py-3 hover:shadow-lg hover:shadow-brand-500/10"
              >
                <div className={`absolute inset-0 bg-gradient-to-r ${gradient} opacity-10 group-hover:opacity-100 transition-opacity duration-300`} />
                <div className="absolute inset-0 rounded-xl border border-border/50 group-hover:border-transparent transition-colors duration-300" />
                <Icon size={20} className="relative z-10 opacity-80 group-hover:opacity-100 group-hover:text-white transition-colors duration-300" />
                <span className="font-medium relative z-10 transition-colors duration-300 text-sm group-hover:text-white">{label}</span>
              </a>
            ))}

            {/* Currículo com dropdown */}
            <div ref={cvRef} className="relative w-full sm:w-auto">
              <button
                onClick={() => setCvOpen((open) => !open)}
                aria-haspopup="menu"
                aria-expanded={cvOpen}
                className="group relative w-full sm:w-auto flex items-center justify-center gap-2.5 rounded-xl overflow-hidden transition-all duration-300 hover:scale-105 active:scale-95 px-6 py-3 shadow-lg shadow-brand-500/25 hover:shadow-xl hover:shadow-brand-500/30 bg-gradient-to-r from-brand2-500 to-brand-500"
              >
                <FileText className="w-5 h-5 text-white" aria-hidden="true" />
                <span className="font-medium text-white text-sm">{t.hero.resume}</span>
                <ChevronDown className={`w-4 h-4 text-white transition-transform duration-200 ${cvOpen ? "rotate-180" : ""}`} aria-hidden="true" />
              </button>

              {cvOpen && (
                <div role="menu" className="absolute bottom-full mb-2 sm:bottom-auto sm:top-full sm:mt-2 left-0 right-0 sm:right-auto sm:min-w-[170px] rounded-xl border border-border/50 bg-card/95 backdrop-blur-md shadow-2xl shadow-brand-500/10 overflow-hidden z-50">
                  {orderedResumes.map((resume) => (
                    <button
                      key={resume.lang}
                      role="menuitem"
                      onClick={() => { setCvOpen(false); setCvPreview(resume); }}
                      className="w-full flex items-center justify-center sm:justify-start gap-3 px-4 py-3.5 text-sm font-medium hover:bg-brand-500/10 transition-colors border-b last:border-b-0 border-border/30"
                    >
                      <span className="text-xs font-bold px-1.5 py-0.5 rounded bg-brand-500/10 text-brand-400">{resume.lang}</span>
                      <span>{resume.label}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </FadeIn>

        {/* Terminal + foto */}
        <FadeIn className="flex-1 w-full flex justify-center md:justify-end relative z-10" direction="right" delay={0.3} duration={0.8}>
          <div className="relative flex flex-col items-center sm:block sm:pr-28 lg:pr-36">
            <div className="w-[300px] sm:w-[320px] lg:w-[400px]">
              <Terminal key={`${festive ? "festive" : "default"}-${lang}`} className="border-brand-500/20 shadow-2xl shadow-brand-500/5">
                <TypingAnimation className="text-green-400">{`maria@dev:~$`}</TypingAnimation>
                {lines.map((line, i) => (
                  <AnimatedSpan key={i} className={line.className}>{line.text}</AnimatedSpan>
                ))}
                <TypingAnimation className="text-green-400">{t.hero.terminalBye}</TypingAnimation>
              </Terminal>
            </div>

            {/* No celular a foto fica acima do terminal; a partir de sm ela se sobrepõe ao terminal, dentro da coluna para não ser cortada */}
            <DetectionBox label="maria_julia" confidence={0.99} className="order-first mt-4 mb-8 sm:order-none sm:m-0 sm:absolute sm:-top-14 sm:right-0 lg:-top-20" inset={-6}>
              <div className="rounded-2xl overflow-hidden border-2 border-zinc-800/30 bg-zinc-600/50 shadow-2xl shadow-black/40">
                <PixelatedCanvas
                  key={isLarge ? "lg" : "sm"}
                  {...canvasProps}
                  width={isLarge ? 240 : 170}
                  height={isLarge ? 340 : 240}
                />
              </div>
            </DetectionBox>
          </div>
        </FadeIn>
      </div>

      {/* Scroll indicator */}
      <div aria-hidden="true" className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce hidden md:block">
        <div className="w-5 h-8 rounded-full border-2 border-foreground/20 flex justify-center pt-1.5">
          <div className="w-1 h-2 rounded-full bg-foreground/30" />
        </div>
      </div>

      {cvPreview && <ResumeModal resume={cvPreview} onClose={closePreview} />}
    </section>
  )
}
