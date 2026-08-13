"use client"

import { PixelatedCanvas } from "./ui/pixelated-canvas";
import { AnimatedSpan, Terminal, TypingAnimation } from "./ui/terminal";
import { HyperText } from "./ui/hyper-text";
import { FadeIn } from "./ui/motion-wrapper";

const links = [
  { icon: "/links/github.svg", label: "GitHub", href: "https://github.com/MariaJuliaFelix", external: true, gradient: "from-gray-700 to-gray-900 dark:from-gray-600 dark:to-gray-800", primary: false },
  { icon: "/links/linkedin.svg", label: "LinkedIn", href: "https://www.linkedin.com/in/maria-julia-felix", external: true, gradient: "from-blue-500 to-blue-700", primary: false },
  { icon: "/links/download.svg", label: "Currículo", href: "/cv.pdf", external: true, gradient: "from-cyan-500 to-blue-500", primary: true },
];

export function Hero() {
  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center px-4 overflow-hidden bg-gradient-to-br from-blue-950/40 via-background to-cyan-950/20">
      {/* Background blobs */}
      <div className="absolute top-1/4 -left-32 w-[500px] h-[500px] bg-blue-500/30 rounded-full blur-[100px]" />
      <div className="absolute bottom-1/4 -right-32 w-[400px] h-[400px] bg-cyan-500/25 rounded-full blur-[100px]" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-600/10 rounded-full blur-[120px]" />

      <div className="relative flex flex-col md:flex-row items-center max-w-6xl mx-auto w-full gap-8 lg:gap-12">
        {/* Left content */}
        <FadeIn className="z-10 flex-1" direction="up" duration={0.8}>
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-green-500/40 bg-green-500/10 mb-6 shadow-sm shadow-green-500/10">
            <span className="w-2.5 h-2.5 rounded-full bg-green-600 animate-pulse shadow-lg shadow-green-400/50" />
            <span className="text-sm font-medium text-green-600 dark:text-green-400">Disponível para oportunidades</span>
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold leading-[1.1]">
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
                className={`group relative flex items-center justify-center gap-2.5 rounded-xl overflow-hidden transition-all duration-300 hover:scale-105 active:scale-95 ${
                  link.primary
                    ? "px-6 py-3.5 shadow-lg shadow-blue-500/25 hover:shadow-xl hover:shadow-blue-500/30"
                    : "px-5 py-3 hover:shadow-lg hover:shadow-blue-500/10"
                }`}
              >
                {/* Background gradient */}
                <div className={`absolute inset-0 bg-gradient-to-r ${link.gradient} ${link.primary ? "opacity-100" : "opacity-10 group-hover:opacity-100"} transition-opacity duration-300`} />
                {/* Border */}
                <div className={`absolute inset-0 rounded-xl border ${link.primary ? "border-transparent" : "border-border/50 group-hover:border-transparent"} transition-colors duration-300`} />
                {/* Content */}
                <img src={link.icon} alt="" className={`w-5 h-5 relative z-10 transition-all duration-300 ${link.primary ? "invert opacity-100" : "opacity-70 group-hover:opacity-100 group-hover:invert dark:invert"}`} aria-hidden="true" />
                <span className={`font-medium relative z-10 transition-colors duration-300 ${link.primary ? "text-white text-base" : "text-sm group-hover:text-white"}`}>{link.label}</span>
              </a>
            ))}
          </div>
        </FadeIn>

        {/* Terminal + Photo composition */}
        <FadeIn className="flex-1 flex justify-center md:justify-end relative z-10 mt-10 md:mt-0" direction="right" delay={0.3} duration={0.8}>
          <div className="relative">
            {/* Terminal behind */}
            <div className="w-[300px] sm:w-[320px] lg:w-[420px]">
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
            <div className="absolute -top-16 -right-16 sm:-right-24 lg:-top-20 lg:-right-44 rounded-2xl overflow-hidden border-2 border-zinc-800/30 bg-zinc-600/50 shadow-2xl shadow-black/40 hidden sm:block">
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
    </section>
  )
}
