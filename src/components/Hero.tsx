"use client"

import { useState, useRef, useEffect } from "react";
import { PixelatedCanvas } from "./ui/pixelated-canvas";
import { AnimatedSpan, Terminal, TypingAnimation } from "./ui/terminal";
import { HyperText } from "./ui/hyper-text";
import { FadeIn } from "./ui/motion-wrapper";

const links = [
  { icon: "/links/github.svg", label: "GitHub", href: "https://github.com/MariaJuliaFelix", external: true, gradient: "from-gray-700 to-gray-900 dark:from-gray-600 dark:to-gray-800", primary: false },
  { icon: "/links/linkedin.svg", label: "LinkedIn", href: "https://www.linkedin.com/in/maria-julia-felix", external: true, gradient: "from-blue-500 to-blue-700", primary: false },
];

export function Hero() {
  const [cvOpen, setCvOpen] = useState(false);
  const [cvPreview, setCvPreview] = useState<string | null>(null);
  const cvRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (cvRef.current && !cvRef.current.contains(e.target as Node)) {
        setCvOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center px-4 pt-20 md:pt-0 overflow-hidden bg-gradient-to-br from-blue-950/40 via-background to-cyan-950/20">
      {/* Background blobs */}
      <div className="absolute top-1/4 -left-32 w-[500px] h-[500px] bg-blue-500/30 rounded-full blur-[100px]" />
      <div className="absolute bottom-1/4 -right-32 w-[400px] h-[400px] bg-cyan-500/25 rounded-full blur-[100px]" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-600/10 rounded-full blur-[120px]" />

      <div className="relative flex flex-col md:flex-row items-center max-w-6xl mx-auto w-full gap-8 lg:gap-12">
        {/* Left content */}
        <FadeIn className="z-10 flex-1" direction="up" duration={0.8}>
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-green-500/40 bg-green-500/10 mb-6 shadow-sm shadow-green-500/10">
            <span className="w-2.5 h-2.5 rounded-full bg-green-600 animate-pulse shadow-lg shadow-green-400/50" />
            <span className="text-sm font-medium text-green-600 dark:text-green-400">Transformando desafios em código!</span>
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-5xl lg:text-7xl font-bold leading-[1.1]">
            <span className="block"><HyperText text="Hello World!" duration={1000} /></span>
            <span className="gradient-text glow-text">I&apos;m Maria Felix</span>
          </h1>

          <div className="flex flex-col sm:flex-row flex-wrap gap-3 sm:gap-4 mt-8">
            {links.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target={link.external ? "_blank" : undefined}
                rel={link.external ? "noopener noreferrer" : undefined}
                className="group relative flex items-center justify-center gap-2.5 rounded-xl overflow-hidden transition-all duration-300 hover:scale-105 active:scale-95 px-5 py-3 hover:shadow-lg hover:shadow-blue-500/10"
              >
                <div className={`absolute inset-0 bg-gradient-to-r ${link.gradient} opacity-10 group-hover:opacity-100 transition-opacity duration-300`} />
                <div className="absolute inset-0 rounded-xl border border-border/50 group-hover:border-transparent transition-colors duration-300" />
                <img src={link.icon} alt="" className="w-5 h-5 relative z-10 transition-all duration-300 opacity-70 group-hover:opacity-100 group-hover:invert dark:invert" aria-hidden="true" />
                <span className="font-medium relative z-10 transition-colors duration-300 text-sm group-hover:text-white">{link.label}</span>
              </a>
            ))}

            {/* Currículo com dropdown */}
            <div ref={cvRef} className="relative w-full sm:w-auto">
              <button
                onClick={() => setCvOpen(!cvOpen)}
                className="group relative w-full sm:w-auto flex items-center justify-center gap-2.5 rounded-xl overflow-hidden transition-all duration-300 hover:scale-105 active:scale-95 px-6 py-3.5 shadow-lg shadow-blue-500/25 hover:shadow-xl hover:shadow-blue-500/30"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-cyan-500 to-blue-500 opacity-100 transition-opacity duration-300" />
                <div className="absolute inset-0 rounded-xl border border-transparent transition-colors duration-300" />
                <img src="/links/download.svg" alt="" className="w-5 h-5 relative z-10 invert opacity-100" aria-hidden="true" />
                <span className="font-medium relative z-10 text-white text-base">Currículo</span>
                <svg className={`w-4 h-4 relative z-10 text-white transition-transform duration-200 ${cvOpen ? "rotate-180" : ""}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>

              {cvOpen && (
                <div className="absolute bottom-full mb-2 sm:bottom-auto sm:top-full sm:mt-2 left-0 right-0 sm:right-auto sm:min-w-[170px] rounded-xl border border-border/50 bg-card/95 backdrop-blur-md shadow-2xl shadow-blue-500/10 overflow-hidden z-50">
                  <button
                    onClick={() => { setCvOpen(false); setCvPreview("/cv-pt.pdf"); }}
                    className="w-full flex items-center justify-center sm:justify-start gap-3 px-4 py-3.5 text-sm font-medium hover:bg-blue-500/10 transition-colors border-b border-border/30"
                  >
                    <span className="text-xs font-bold px-1.5 py-0.5 rounded bg-blue-500/10 text-blue-400">PT</span>
                    <span>Português</span>
                  </button>
                  <button
                    onClick={() => { setCvOpen(false); setCvPreview("/cv-en.pdf"); }}
                    className="w-full flex items-center justify-center sm:justify-start gap-3 px-4 py-3.5 text-sm font-medium hover:bg-blue-500/10 transition-colors"
                  >
                    <span className="text-xs font-bold px-1.5 py-0.5 rounded bg-blue-500/10 text-blue-400">EN</span>
                    <span>English</span>
                  </button>
                </div>
              )}
            </div>
          </div>
        </FadeIn>

        {/* Terminal + Photo composition */}
        <FadeIn className="flex-1 flex justify-center md:justify-end relative z-10 mt-10 md:mt-0" direction="right" delay={0.3} duration={0.8}>
          <div className="relative">
            {/* Terminal behind */}
            <div className="w-[300px] sm:w-[320px] md:w-[340px] lg:w-[420px]">
              <Terminal className="border-blue-500/20 shadow-2xl shadow-blue-500/5">
                <TypingAnimation className="text-green-400">{`maria@dev:~$`}</TypingAnimation>
                <AnimatedSpan className="text-blue-400">
                  {`→ whoami`}
                </AnimatedSpan>
                <AnimatedSpan className="text-neutral-200">
                  {`  Full-Stack Developer & AI`}
                </AnimatedSpan>
                <AnimatedSpan className="text-neutral-500">
                  {` `}
                </AnimatedSpan>
                <AnimatedSpan className="text-blue-400">
                  {`→ Formação`}
                </AnimatedSpan>
                <AnimatedSpan className="text-cyan-400">
                  {`  Téc. em Informática`}
                </AnimatedSpan>
                <AnimatedSpan className="text-cyan-400">
                  {`  Téc. em Dev de Sistemas`}
                </AnimatedSpan>
                <AnimatedSpan className="text-cyan-400">
                  {`  Futura Cientista da Comp.`}
                </AnimatedSpan>
                <AnimatedSpan className="text-neutral-500">
                  {` `}
                </AnimatedSpan>
                <TypingAnimation className="text-green-400">{`→ Prazer em te conhecer! `}</TypingAnimation>
              </Terminal>
            </div>

            {/* Photo overlapping - positioned to not cover text */}
            <div className="absolute -top-16 -right-16 sm:-right-24 md:-right-16 md:-top-12 lg:-top-20 lg:-right-44 rounded-2xl overflow-hidden border-2 border-zinc-800/30 bg-zinc-600/50 shadow-2xl shadow-black/40 hidden sm:block">
              <PixelatedCanvas
                src="/maju.png"
                width={200}
                height={280}
                cellSize={3}
                dotScale={0.9}
                shape="square"
                backgroundColor="#000000"
                dropoutStrength={0}
                interactive
                distortionStrength={3}
                distortionRadius={80}
                distortionMode="swirl"
                followSpeed={0.2}
                jitterStrength={4}
                jitterSpeed={4}
                sampleAverage
                tintColor="#FFFFFF"
                maxFps={24}
                className="rounded-xl lg:hidden"
              />
              <PixelatedCanvas
                src="/maju.png"
                width={280}
                height={400}
                cellSize={3}
                dotScale={0.9}
                shape="square"
                backgroundColor="#000000"
                dropoutStrength={0}
                interactive
                distortionStrength={3}
                distortionRadius={80}
                distortionMode="swirl"
                followSpeed={0.2}
                jitterStrength={4}
                jitterSpeed={4}
                sampleAverage
                tintColor="#FFFFFF"
                maxFps={24}
                className="rounded-xl hidden lg:block"
              />
            </div>
          </div>
        </FadeIn>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-5 h-8 rounded-full border-2 border-foreground/20 flex justify-center pt-1.5">
          <div className="w-1 h-2 rounded-full bg-foreground/30" />
        </div>
      </div>

      {/* CV Preview Modal */}
      {cvPreview && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
          <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={() => setCvPreview(null)} />
          <div className="relative w-full max-w-4xl h-[85vh] rounded-2xl border border-border/50 bg-card overflow-hidden shadow-2xl flex flex-col">
            {/* Header */}
            <div className="flex items-center justify-between px-5 py-3 border-b border-border/50 bg-card/95 backdrop-blur-sm shrink-0">
              <span className="text-sm font-medium text-foreground/70">
                {cvPreview.includes("pt") ? "Currículo — Português" : "Resume — English"}
              </span>
              <div className="flex items-center gap-2">
                <a
                  href={cvPreview}
                  download
                  className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-500 to-cyan-500 text-white rounded-lg text-sm font-medium hover:opacity-90 transition-opacity"
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                    <polyline points="7 10 12 15 17 10" />
                    <line x1="12" y1="15" x2="12" y2="3" />
                  </svg>
                  Baixar
                </a>
                <button
                  onClick={() => setCvPreview(null)}
                  className="p-2 rounded-lg hover:bg-foreground/10 transition-colors"
                  aria-label="Fechar"
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="18" y1="6" x2="6" y2="18" />
                    <line x1="6" y1="6" x2="18" y2="18" />
                  </svg>
                </button>
              </div>
            </div>
            {/* PDF Viewer */}
            <div className="flex-1 bg-muted">
              <iframe
                src={cvPreview}
                className="w-full h-full"
                title="Visualização do currículo"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
