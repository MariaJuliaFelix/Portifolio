"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { ChevronLeft, ChevronRight, ExternalLink, PlayCircle, Swords, Target, Trophy, Wrench, X } from "lucide-react";
import { DetectionBox } from "./ui/detection-box";
import { GithubIcon, LinkedinIcon } from "./icons";
import { accent } from "./project-accent";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { levelOf, type Project } from "@/data/projects";
import { useLang } from "@/i18n/LanguageProvider";

/** Converte o link do vídeo em algo que dá para embutir (YouTube, Vimeo, Loom ou arquivo de vídeo). */
function videoEmbed(url: string): { kind: "iframe" | "file"; src: string } {
  const youtube = url.match(/(?:youtube\.com\/(?:watch\?v=|shorts\/|embed\/)|youtu\.be\/)([\w-]{11})/);
  if (youtube) return { kind: "iframe", src: `https://www.youtube-nocookie.com/embed/${youtube[1]}?rel=0` };
  const vimeo = url.match(/vimeo\.com\/(?:video\/)?(\d+)/);
  if (vimeo) return { kind: "iframe", src: `https://player.vimeo.com/video/${vimeo[1]}` };
  const loom = url.match(/loom\.com\/(?:share|embed)\/(\w+)/);
  if (loom) return { kind: "iframe", src: `https://www.loom.com/embed/${loom[1]}` };
  return { kind: "file", src: url };
}

function SectionTitle({ icon: Icon, children, className }: { icon: typeof Target; children: React.ReactNode; className: string }) {
  return (
    <h3 className={`flex items-center gap-2 font-pixel text-[10px] leading-relaxed tracking-wider ${className}`}>
      <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
      {children}
      <span aria-hidden="true" className="ml-1 h-px flex-1 bg-current opacity-30" />
    </h3>
  );
}

function Gallery({ project }: { project: Project }) {
  const shots = project.details.gallery;
  const [current, setCurrent] = useState(0);
  const { lang, t } = useLang();
  const shot = shots[current];
  if (!shot) return null;

  return (
    <div>
      <DetectionBox label={project.details.slug.replace(/-/g, "_")} confidence={0.98} inset={14}>
        <div className="relative aspect-video overflow-hidden border border-border/40 bg-black">
          <Image
            key={shot.src}
            src={shot.src}
            alt={shot.alt[lang]}
            fill
            sizes="(min-width: 1024px) 560px, 100vw"
            className="object-contain"
            priority={current === 0}
          />
          <div aria-hidden="true" className="crt-scanlines pointer-events-none absolute inset-0 opacity-40" />
          {shots.length > 1 && (
            <span className="absolute right-2 top-2 bg-black/70 px-2 py-1 font-pixel text-[8px] text-white">
              {current + 1}/{shots.length}
            </span>
          )}
        </div>
      </DetectionBox>
      {shot.caption && <p className="mt-2 text-xs text-foreground/60">{shot.caption[lang]}</p>}

      {shots.length > 1 && (
        <ul className="mt-3 flex gap-2 overflow-x-auto pb-1 scrollbar-thin" aria-label={t.modal.screenshots}>
          {shots.map((s, i) => (
            <li key={s.src} className="shrink-0">
              <button
                type="button"
                onClick={() => setCurrent(i)}
                aria-label={t.modal.viewShot(i + 1, s.alt[lang])}
                aria-current={i === current}
                className={`relative block h-14 w-24 overflow-hidden border-2 bg-black transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-detect ${
                  i === current ? "border-[rgb(var(--accent))]" : "border-border/40 opacity-60 hover:opacity-100"
                }`}
              >
                <Image src={s.src} alt="" fill sizes="96px" className="object-cover object-top" />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function Video({ url, title }: { url: string; title: string }) {
  const video = videoEmbed(url);
  const { t } = useLang();
  return (
    <div className="mb-5">
      <p className="mb-2 flex items-center gap-2 font-pixel text-[9px] text-detect">
        <span className="inline-block h-2 w-2 animate-pulse rounded-full bg-red-500" aria-hidden="true" />
        {t.modal.replay}
      </p>
      <div className="relative aspect-video overflow-hidden border border-border/40 bg-black">
        {video.kind === "iframe" ? (
          <iframe
            src={video.src}
            title={t.modal.videoAbout(title)}
            className="absolute inset-0 h-full w-full"
            loading="lazy"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen"
            allowFullScreen
          />
        ) : (
          <video src={video.src} controls preload="metadata" className="absolute inset-0 h-full w-full">
            <track kind="captions" />
          </video>
        )}
      </div>
    </div>
  );
}

type Props = {
  projects: Project[];
  /** Índice do projeto aberto, ou null para fechado. */
  index: number | null;
  onChange: (index: number) => void;
  onClose: () => void;
};

/** "Briefing da fase": modal com a história de cada projeto (missão, o que fiz, desafios, resultado, prints e vídeo). */
export function ProjectModal({ projects, index, onChange, onClose }: Props) {
  const [mounted, setMounted] = useState(false);
  const reduced = useReducedMotion();
  const { lang, t } = useLang();
  const panelRef = useRef<HTMLDivElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const open = index !== null;

  useEffect(() => setMounted(true), []);

  // Trava a rolagem da página, foca o botão de fechar e devolve o foco ao card ao fechar.
  useEffect(() => {
    if (!open) return;
    const previous = document.activeElement as HTMLElement | null;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    return () => {
      document.body.style.overflow = "";
      previous?.focus?.();
    };
  }, [open]);

  // Volta ao topo ao trocar de fase.
  useEffect(() => {
    bodyRef.current?.scrollTo({ top: 0 });
  }, [index]);

  // Teclado: Esc fecha, ← → trocam de fase e o Tab fica preso dentro do modal.
  useEffect(() => {
    if (index === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") return onClose();
      if (e.key === "ArrowRight" && index < projects.length - 1) return onChange(index + 1);
      if (e.key === "ArrowLeft" && index > 0) return onChange(index - 1);
      if (e.key === "Tab" && panelRef.current) {
        const focusables = panelRef.current.querySelectorAll<HTMLElement>("a[href], button:not([disabled]), iframe, video");
        if (!focusables.length) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [index, projects.length, onChange, onClose]);

  if (!mounted) return null;

  const project = index !== null ? projects[index] : null;
  const s = project ? accent[project.accent] : null;
  const prev = index !== null && index > 0 ? projects[index - 1] : null;
  const next = index !== null && index < projects.length - 1 ? projects[index + 1] : null;

  return createPortal(
    <AnimatePresence>
      {project && s && index !== null && (
        <motion.div
          key="project-modal"
          className="fixed inset-0 z-[100] flex items-end justify-center sm:items-center sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
        >
          <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" onClick={onClose} aria-hidden="true" />
          <div aria-hidden="true" className="crt-scanlines pointer-events-none absolute inset-0 opacity-40" />

          <motion.div
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            initial={reduced ? false : { opacity: 0, scale: 0.94, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: 16 }}
            transition={{ type: "spring", stiffness: 320, damping: 28 }}
            className="relative flex max-h-[94dvh] w-full max-w-5xl flex-col"
            style={{ "--accent": s.rgb, filter: "drop-shadow(0 0 24px rgb(var(--accent) / 0.35))" } as React.CSSProperties}
          >
            <div className="hud-clip hud-border absolute inset-0" aria-hidden="true" />
            <div className="hud-clip relative m-px flex min-h-0 flex-1 flex-col overflow-hidden bg-card">
              {/* Barra superior estilo HUD */}
              <div className="flex shrink-0 items-center justify-between gap-3 border-b border-border/50 py-2 pl-0 pr-3">
                <div className="flex min-w-0 items-center gap-3">
                  <span className={`hud-tag px-3 py-2 font-pixel text-[9px] ${s.fg ?? "text-white"} ${s.label}`}>{t.projects.level} {levelOf(index)}</span>
                  <span className="truncate font-pixel text-[9px] text-foreground/60">{t.modal.briefing}</span>
                </div>
                <div className="flex items-center gap-2">
                  <kbd className="hidden border border-border/60 px-1.5 py-0.5 font-pixel text-[8px] text-foreground/50 sm:inline">ESC</kbd>
                  <button
                    ref={closeRef}
                    type="button"
                    onClick={onClose}
                    className="rounded-lg p-2 transition-colors hover:bg-foreground/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-detect"
                    aria-label={t.modal.close}
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>
              </div>

              {/* Barra de "carregando fase" que enche uma vez ao abrir */}
              <motion.div
                key={`load-${index}`}
                aria-hidden="true"
                className="h-0.5 shrink-0 origin-left"
                style={{ background: "rgb(var(--accent))" }}
                initial={reduced ? false : { scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.6, ease: "easeOut" }}
              />

              <div ref={bodyRef} className="min-h-0 flex-1 overflow-y-auto overscroll-contain scrollbar-thin">
                <motion.div
                  key={project.details.slug}
                  initial={reduced ? false : { opacity: 0, x: 16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.25 }}
                  className="p-5 md:p-8"
                >
                  <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:gap-8">
                    <div className="min-w-0">
                      {project.details.video && <Video url={project.details.video} title={project.title} />}
                      <Gallery key={project.details.slug} project={project} />
                    </div>

                    <div className="flex flex-col">
                      <p className="font-pixel text-[9px] text-detect">{t.modal.status}</p>
                      <h2 id="project-modal-title" className={`mt-3 text-3xl font-bold md:text-4xl ${s.text}`}>
                        {project.title}
                      </h2>
                      <p className="mt-1 text-sm font-medium text-foreground/60">{project.details.context[lang]}</p>
                      <p className="mt-4 text-[15px] leading-relaxed text-foreground/80">{project.description[lang]}</p>

                      <p className="mt-5 font-pixel text-[8px] text-foreground/50">{t.modal.equipped}</p>
                      <ul className="mt-2 flex flex-wrap gap-2" aria-label={t.projects.technologies}>
                        {project.tags.map((tag) => (
                          <li key={tag} className="rounded-md border border-border/60 bg-background/60 px-2.5 py-1 text-xs font-medium text-foreground/80">
                            {tag}
                          </li>
                        ))}
                      </ul>

                      <div className="mt-6 flex flex-wrap gap-2 lg:mt-auto lg:pt-6">
                        {project.site && (
                          <a
                            href={project.site}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={`inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg px-4 py-2.5 text-sm font-medium transition-colors ${s.fg ?? "text-white"} ${s.button}`}
                          >
                            <ExternalLink className="h-4 w-4" aria-hidden="true" />
                            {t.projects.viewProject}
                          </a>
                        )}
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-border/60 bg-background px-4 py-2.5 text-sm font-medium transition-colors hover:bg-foreground hover:text-background"
                        >
                          <GithubIcon size={16} />
                          {t.projects.code}
                        </a>
                        {project.linkedin && (
                          <a
                            href={project.linkedin}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-border/60 bg-background px-4 py-2.5 text-sm font-medium transition-colors hover:border-[#0A66C2] hover:bg-[#0A66C2] hover:text-white"
                          >
                            <LinkedinIcon size={16} />
                            {t.projects.post}
                          </a>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
                    <section className="md:col-span-2">
                      <SectionTitle icon={Target} className={s.text}>{t.modal.mission}</SectionTitle>
                      <p className="mt-3 text-[15px] leading-relaxed text-foreground/80">{project.details.mission[lang]}</p>
                    </section>

                    <section className={`border border-border/50 bg-background/40 p-4 md:p-5 ${project.details.challenges.length === 0 ? "md:col-span-2" : ""}`}>
                      <SectionTitle icon={Wrench} className={s.text}>{t.modal.built}</SectionTitle>
                      <ul className="mt-4 space-y-3">
                        {project.details.built.map((item) => (
                          <li key={item.pt} className="flex gap-2.5 text-sm leading-relaxed text-foreground/80">
                            <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0" style={{ background: "rgb(var(--accent))" }} />
                            <span>{item[lang]}</span>
                          </li>
                        ))}
                      </ul>
                    </section>

                    {project.details.challenges.length > 0 && (
                    <section className="border border-border/50 bg-background/40 p-4 md:p-5">
                      <SectionTitle icon={Swords} className={s.text}>{t.modal.bossFights}</SectionTitle>
                      <ul className="mt-4 space-y-4">
                        {project.details.challenges.map((c, i) => (
                          <li key={c.problem.pt} className="text-sm leading-relaxed">
                            <div className="flex items-center justify-between gap-2 font-pixel text-[8px]">
                              <span className="text-foreground/50">BOSS {i + 1}</span>
                              <span className="text-detect">{t.modal.defeated}</span>
                            </div>
                            {/* Barra de vida zerada */}
                            <div aria-hidden="true" className="mt-1.5 h-1.5 border border-border/60">
                              <div className="h-full w-0 bg-red-500" />
                            </div>
                            <p className="mt-2 font-semibold text-foreground/90">{c.problem[lang]}</p>
                            <p className="mt-1 text-foreground/70">{c.solution[lang]}</p>
                          </li>
                        ))}
                      </ul>
                    </section>
                    )}

                    <section className="md:col-span-2">
                      <SectionTitle icon={Trophy} className={s.text}>{t.modal.reward}</SectionTitle>
                      <ul className="mt-3 grid gap-3 sm:grid-cols-2">
                        {project.details.results.map((r) => (
                          <li key={r.pt} className="flex gap-2.5 border border-dashed border-border/60 p-3 text-sm leading-relaxed text-foreground/80">
                            <span aria-hidden="true">🏆</span>
                            <span>{r[lang]}</span>
                          </li>
                        ))}
                      </ul>
                    </section>

                    {!project.details.video && process.env.NODE_ENV === "development" && (
                      <p className="flex items-center gap-2 text-xs text-foreground/40 md:col-span-2">
                        <PlayCircle className="h-4 w-4" aria-hidden="true" />
                        (só no modo dev) Coloque o link do vídeo em <code>details.video</code> no arquivo src/data/projects.ts.
                      </p>
                    )}
                  </div>
                </motion.div>
              </div>

              {/* Navegação entre fases */}
              <div className="flex shrink-0 items-center justify-between gap-2 border-t border-border/50 px-3 py-2">
                <button
                  type="button"
                  onClick={() => prev && onChange(index - 1)}
                  disabled={!prev}
                  className="inline-flex min-w-0 items-center gap-1 rounded-lg px-2 py-2 font-pixel text-[8px] text-foreground/70 transition-colors hover:bg-foreground/10 disabled:invisible"
                  aria-label={prev ? t.modal.prevLevel(prev.title) : undefined}
                >
                  <ChevronLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span className="truncate">{prev?.title}</span>
                </button>
                <span className="hidden font-pixel text-[8px] text-foreground/40 sm:inline">{t.modal.arrowsHint}</span>
                <button
                  type="button"
                  onClick={() => next && onChange(index + 1)}
                  disabled={!next}
                  className="inline-flex min-w-0 items-center gap-1 rounded-lg px-2 py-2 font-pixel text-[8px] text-foreground/70 transition-colors hover:bg-foreground/10 disabled:invisible"
                  aria-label={next ? t.modal.nextLevel(next.title) : undefined}
                >
                  <span className="truncate">{next?.title}</span>
                  <ChevronRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}
