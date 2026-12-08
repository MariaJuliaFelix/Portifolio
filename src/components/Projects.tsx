"use client"

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useAnimationControls, useMotionValue, useSpring, useTransform } from "motion/react";
import { ExternalLink, Lock, Play } from "lucide-react";
import { FlickeringGrid } from "./ui/flickering-grid";
import { DetectionBox } from "./ui/detection-box";
import { SectionHeading } from "./SectionHeading";
import { GithubIcon, LinkedinIcon } from "./icons";
import { useAchievements, UnlockOnView } from "./achievements/AchievementsProvider";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { levelOf, lockedProject, projects, type LockedProject, type Project } from "@/data/projects";
import { accent } from "./project-accent";
import { ProjectModal } from "./ProjectModal";
import { useLang } from "@/i18n/LanguageProvider";
const CONFIDENCE = [0.97, 0.94, 0.99, 0.96];

/** "Plate Detection" -> "plate_detection" */
const toLabel = (title: string) =>
  title.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "_").replace(/^_|_$/g, "");

/**
 * Moldura de interface de game: cantos chanfrados, contorno fino na cor do projeto,
 * marcações de HUD nos cantos e brilho neon ao passar o mouse.
 */
function HudFrame({ rgb, dashed = false, children }: { rgb: string; dashed?: boolean; children: React.ReactNode }) {
  return (
    <div
      className="hud-frame relative flex flex-1 flex-col transition-[filter] duration-300"
      style={{ "--accent": rgb } as React.CSSProperties}
    >
      {/* Contorno: camada de 1px atrás do conteúdo, com o mesmo recorte */}
      <div className={`hud-clip hud-border absolute inset-0 ${dashed ? "opacity-40" : ""}`} aria-hidden="true" />
      <div className="hud-clip relative m-px flex flex-1 flex-col overflow-hidden bg-card">{children}</div>
      {/* Marcações de HUD */}
      <span aria-hidden="true" className="hud-tick right-8 -top-px" />
      <span aria-hidden="true" className="hud-tick left-8 -bottom-px" />
    </div>
  );
}

/** Inclina o card levemente seguindo o mouse (desligado com prefers-reduced-motion). */
function useTilt() {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const x = useMotionValue(0.5);
  const y = useMotionValue(0.5);
  const rotateX = useSpring(useTransform(y, [0, 1], [3, -3]), { stiffness: 200, damping: 20 });
  const rotateY = useSpring(useTransform(x, [0, 1], [-3, 3]), { stiffness: 200, damping: 20 });

  const onMouseMove = (e: React.MouseEvent) => {
    if (reduced || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    x.set((e.clientX - r.left) / r.width);
    y.set((e.clientY - r.top) / r.height);
  };
  const onMouseLeave = () => {
    x.set(0.5);
    y.set(0.5);
  };

  return { ref, style: reduced ? undefined : { rotateX, rotateY, transformPerspective: 900 }, onMouseMove, onMouseLeave };
}

function ProjectCartridge({ project, index, onOpen }: { project: Project; index: number; onOpen: () => void }) {
  const s = accent[project.accent];
  const tilt = useTilt();
  const { unlock } = useAchievements();
  const { lang, t } = useLang();

  return (
    <motion.article
      ref={tilt.ref}
      style={tilt.style}
      onMouseMove={tilt.onMouseMove}
      onMouseLeave={tilt.onMouseLeave}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group flex flex-col"
    >
      <HudFrame rgb={s.rgb}>
        <div className="flex flex-1 flex-col">
          <DetectionBox label={toLabel(project.title)} confidence={CONFIDENCE[index % CONFIDENCE.length]} show="hover" inset={20}>
            <button
              type="button"
              onClick={onOpen}
              aria-label={t.projects.viewDetails(project.title)}
              className="relative block w-full aspect-video overflow-hidden bg-black cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-detect"
            >
              <Image
                src={project.image}
                alt={t.projects.screenshotOf(project.title)}
                fill
                sizes="(min-width: 1152px) 560px, (min-width: 768px) 50vw, 100vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <span className={`hud-tag absolute left-0 bottom-0 px-2.5 py-1.5 font-pixel text-[8px] ${s.fg ?? "text-white"} ${s.label}`}>
                {t.projects.level} {levelOf(index)}
              </span>
              {/* "Press start" ao passar o mouse */}
              <span
                aria-hidden="true"
                className="absolute inset-0 flex items-center justify-center bg-black/55 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
              >
                <span className="border-2 border-white/80 bg-black/70 px-3 py-2 font-pixel text-[9px] text-white">
                  PRESS START<span className="animate-blink">_</span>
                </span>
              </span>
            </button>
          </DetectionBox>

          <div className="flex flex-1 flex-col p-5 md:p-6">
            <h3 className={`text-xl md:text-2xl font-bold ${s.text}`}>{project.title}</h3>
            <p className="mt-2 text-sm md:text-[15px] leading-relaxed text-foreground/70">{project.description[lang]}</p>

            <ul className="mt-4 flex flex-wrap gap-2" aria-label={t.projects.technologies}>
              {project.tags.map((tag) => (
                <li key={tag} className="rounded-md border border-border/60 bg-background/60 px-2.5 py-1 text-xs font-medium text-foreground/80">
                  {tag}
                </li>
              ))}
            </ul>

            <button
              type="button"
              onClick={onOpen}
              className={`mt-5 inline-flex items-center justify-center gap-2 rounded-lg px-3 py-3 font-pixel text-[9px] tracking-wide ${s.fg ?? "text-white"} transition-[transform,background-color] active:scale-[0.98] ${s.button}`}
            >
              <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
              {t.projects.howIBuiltIt}
            </button>

            <div className="mt-auto grid grid-flow-col auto-cols-fr gap-2 pt-2">
              {project.site && (
                <a
                  href={project.site}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => unlock("jogadora")}
                  className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-border/60 bg-background px-3 py-2.5 text-sm font-medium transition-colors hover:bg-foreground hover:text-background"
                >
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  {t.projects.viewProject}
                </a>
              )}
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => unlock("jogadora")}
                className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-border/60 bg-background px-3 py-2.5 text-sm font-medium transition-colors hover:bg-foreground hover:text-background"
              >
                <GithubIcon size={16} />
                {t.projects.code}
              </a>
              {project.linkedin && (
                <a
                  href={project.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => unlock("jogadora")}
                  aria-label={t.projects.postAbout(project.title)}
                  className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-border/60 bg-background px-3 py-2.5 text-sm font-medium transition-colors hover:border-[#0A66C2] hover:bg-[#0A66C2] hover:text-white"
                >
                  <LinkedinIcon size={16} />
                  {t.projects.post}
                </a>
              )}
            </div>
          </div>
        </div>
      </HudFrame>
    </motion.article>
  );
}

/** Fase bloqueada: cartucho cinza de um projeto em desenvolvimento. Ao clicar, treme e avisa. */
function LockedCartridge({ project, level, wide = false }: { project: LockedProject; level: number; wide?: boolean }) {
  const controls = useAnimationControls();
  const reduced = useReducedMotion();
  const [message, setMessage] = useState(false);
  const { unlock } = useAchievements();
  const { lang, t } = useLang();

  const tryOpen = () => {
    unlock("curioso");
    setMessage(true);
    if (!reduced) controls.start({ x: [0, -8, 8, -6, 6, -3, 3, 0], transition: { duration: 0.45 } });
    setTimeout(() => setMessage(false), 2500);
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: level * 0.1 }}
      className={`flex flex-col ${wide ? "md:col-span-2" : ""}`}
    >
      <motion.button
        type="button"
        animate={controls}
        onClick={tryOpen}
        aria-label={t.projects.lockedAria(level + 1, project.hint[lang])}
        className="group flex flex-1 flex-col text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-detect"
      >
        <HudFrame rgb="161 161 170" dashed>
          {/* Na linha sozinho (quantidade ímpar de cards), vira um card largo: tela à esquerda, texto à direita */}
          <div className={`flex flex-1 flex-col ${wide ? "md:flex-row" : ""}`}>
            {/* "Tela" sem sinal: chuvisco + cadeado */}
            <div className={`relative aspect-video overflow-hidden bg-neutral-900 ${wide ? "md:w-1/2 md:shrink-0" : ""}`}>
              <div aria-hidden="true" className="tv-static absolute inset-0 opacity-30" />
              <div aria-hidden="true" className="crt-scanlines absolute inset-0" />
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-3">
                <div className="flex h-16 w-16 items-center justify-center rounded-xl border-2 border-zinc-500 bg-black/60 transition-transform group-hover:scale-110">
                  <Lock className="h-8 w-8 text-zinc-300" aria-hidden="true" />
                </div>
                <p className="font-pixel text-[9px] text-zinc-300">{t.projects.locked}</p>
              </div>
              <span className="hud-tag absolute left-0 bottom-0 bg-zinc-600 px-2.5 py-1.5 font-pixel text-[8px] text-white">
                {t.projects.level} 1-{level + 1}
              </span>
              <AnimatePresence>
                {message && (
                  <motion.p
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    role="status"
                    className="absolute inset-x-3 top-3 border-2 border-detect bg-black/90 px-2 py-1.5 text-center font-pixel text-[8px] leading-relaxed text-detect"
                  >
                    {t.projects.stillLocked[0]}<br />{t.projects.stillLocked[1]}
                  </motion.p>
                )}
              </AnimatePresence>
            </div>

            <div className="flex flex-1 flex-col p-5 md:p-6">
              <h3 className="text-xl md:text-2xl font-bold text-foreground/50 tracking-widest">{project.title}</h3>
              <p className="mt-2 text-sm md:text-[15px] leading-relaxed text-foreground/50">{project.hint[lang]}</p>

              {project.tags && (
                <ul className="mt-4 flex flex-wrap gap-2" aria-label={t.projects.technologies}>
                  {project.tags.map((tag) => (
                    <li key={tag.pt} className="rounded-md border border-dashed border-border/60 px-2.5 py-1 text-xs font-medium text-foreground/50">
                      {tag[lang]}
                    </li>
                  ))}
                </ul>
              )}

              {/* Barra de "carregando" */}
              <div className="mt-auto pt-4">
                <div className="flex items-center justify-between font-pixel text-[8px] text-foreground/40">
                  <span>{t.projects.inDevelopment}</span>
                  <span className="animate-blink">_</span>
                </div>
                <div className="mt-2 h-3 border-2 border-zinc-600 p-0.5">
                  <div className="loading-bar h-full bg-zinc-500" />
                </div>
              </div>
            </div>
          </div>
        </HudFrame>
      </motion.button>
    </motion.article>
  );
}

const HASH_PREFIX = "#projeto-";

export function Projects() {
  const [open, setOpen] = useState<number | null>(null);
  const { unlock } = useAchievements();
  const { t } = useLang();

  const show = useCallback(
    (i: number) => {
      setOpen(i);
      unlock("jogadora");
      // Link direto para o projeto, bom para mandar para recrutadores.
      history.replaceState(null, "", HASH_PREFIX + projects[i].details.slug);
    },
    [unlock]
  );
  const close = useCallback(() => {
    setOpen(null);
    history.replaceState(null, "", "#projects");
  }, []);

  // Abre o projeto se o site foi aberto com #projeto-<slug>.
  useEffect(() => {
    const fromHash = () => {
      if (!location.hash.startsWith(HASH_PREFIX)) return;
      const i = projects.findIndex((p) => HASH_PREFIX + p.details.slug === location.hash);
      if (i >= 0) {
        setOpen(i);
        document.getElementById("projects")?.scrollIntoView();
      }
    };
    fromHash();
    window.addEventListener("hashchange", fromHash);
    return () => window.removeEventListener("hashchange", fromHash);
  }, []);

  const indexed = projects.map((project, i) => ({ project, i }));
  const current = indexed.filter(({ project }) => !project.legacy);
  const legacy = indexed.filter(({ project }) => project.legacy);

  return (
    <section id="projects" className="relative py-20 md:py-28 px-4 overflow-hidden scroll-mt-16">
      <FlickeringGrid squareSize={4} gridGap={6} flickerChance={0.15} color="rgb(244, 63, 94)" maxOpacity={0.12} />
      <UnlockOnView targetId="projects" achievement="explorador" />

      <div className="relative max-w-6xl mx-auto">
        <SectionHeading
          title={t.projects.title}
          highlight={t.projects.highlight}
          description={t.projects.description}
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {current.map(({ project, i }) => (
            <ProjectCartridge key={project.title} project={project} index={i} onOpen={() => show(i)} />
          ))}
          {lockedProject && (
            <LockedCartridge project={lockedProject} level={current.length} wide={current.length % 2 === 0} />
          )}
        </div>

        {/* Mundo 0: projetos antigos (TCCs do técnico), depois das fases atuais */}
        {legacy.length > 0 && (
          <div className="mt-16 md:mt-20">
            <div className="mb-8 flex items-center gap-4">
              <span className="h-px flex-1 bg-border" aria-hidden="true" />
              <div className="text-center">
                <h3 className="font-pixel text-[10px] md:text-xs tracking-wide text-foreground/80">{t.projects.world0}</h3>
                <p className="mt-2 text-sm text-foreground/60">{t.projects.world0Description}</p>
              </div>
              <span className="h-px flex-1 bg-border" aria-hidden="true" />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
              {legacy.map(({ project, i }) => (
                <ProjectCartridge key={project.title} project={project} index={i} onOpen={() => show(i)} />
              ))}
            </div>
          </div>
        )}
      </div>

      <ProjectModal projects={projects} index={open} onChange={show} onClose={close} />
    </section>
  );
}
