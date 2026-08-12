"use client"

import { PixelatedCanvas } from "./ui/pixelated-canvas";
import { AnimatedSpan, Terminal, TypingAnimation } from "./ui/terminal";

const links = [
  { icon: "/links/github.svg", label: "GitHub", href: "https://github.com/MariaJuliaFelix", external: true, gradient: "from-gray-700 to-gray-900 dark:from-gray-600 dark:to-gray-800" },
  { icon: "/links/linkedin.svg", label: "LinkedIn", href: "www.linkedin.com/in/maria-julia-felix", external: true, gradient: "from-blue-500 to-blue-700" },
  { icon: "/links/download.svg", label: "Currículo", href: "/cv.pdf", external: true, gradient: "from-cyan-500 to-blue-500" },
];

export function Hero() {
  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center px-4 overflow-hidden">
      {/* Background blobs */}
      <div className="absolute top-1/4 -left-32 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 -right-32 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl" />

      <div className="relative flex flex-col md:flex-row items-center max-w-6xl mx-auto w-full gap-8 lg:gap-12">
        {/* Left content */}
        <div className="z-10 flex-1">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-blue-500/30 bg-blue-500/5 mb-6">
            <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
            <span className="text-xs text-foreground/70">Disponível para oportunidades</span>
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold leading-[1.1]">
            <span className="block">Hello World!</span>
            <span className="gradient-text glow-text">I&apos;m Maria Felix</span>
          </h1>

          <div className="flex flex-wrap gap-2 sm:gap-3 mt-8">
            {links.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target={link.external ? "_blank" : undefined}
                rel={link.external ? "noopener noreferrer" : undefined}
                className={`group relative px-5 sm:px-6 gap-2.5 flex items-center py-3 rounded-xl overflow-hidden transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-blue-500/10 active:scale-95`}
              >
                {/* Background gradient */}
                <div className={`absolute inset-0 bg-gradient-to-r ${link.gradient} opacity-10 group-hover:opacity-100 transition-opacity duration-300`} />
                {/* Border */}
                <div className="absolute inset-0 rounded-xl border border-border/50 group-hover:border-transparent transition-colors duration-300" />
                {/* Content */}
                <img src={link.icon} alt="" className="w-5 h-5 relative z-10 opacity-70 group-hover:opacity-100 group-hover:invert transition-all duration-300 dark:invert" aria-hidden="true" />
                <span className="text-sm font-medium relative z-10 group-hover:text-white transition-colors duration-300">{link.label}</span>
              </a>
            ))}
          </div>
        </div>

        {/* Terminal + Photo composition */}
        <div className="flex-1 flex justify-center md:justify-end relative z-10 mt-10 md:mt-0">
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
        </div>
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
