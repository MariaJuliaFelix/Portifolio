"use client"

import { useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useAnimationControls, useMotionValue, useSpring, useTransform } from "motion/react";
import { ExternalLink, Lock } from "lucide-react";
import { FlickeringGrid } from "./ui/flickering-grid";
import { DetectionBox } from "./ui/detection-box";
import { SectionHeading } from "./SectionHeading";
import { GithubIcon, LinkedinIcon } from "./icons";
import { useAchievements, UnlockOnView } from "./achievements/AchievementsProvider";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { lockedProject, projects, type LockedProject, type Project, type ProjectAccent } from "@/data/projects";

const accent: Record<ProjectAccent, { shell: string; label: string; text: string; button: string }> = {
  blue: { shell: "from-blue-600 to-blue-800", label: "bg-blue-500", text: "text-blue-500 dark:text-blue-400", button: "bg-blue-500 hover:bg-blue-400" },
  orange: { shell: "from-orange-500 to-orange-700", label: "bg-orange-500", text: "text-orange-500 dark:text-orange-400", button: "bg-orange-500 hover:bg-orange-400" },
  green: { shell: "from-green-600 to-green-800", label: "bg-green-500", text: "text-green-500 dark:text-green-400", button: "bg-green-600 hover:bg-green-500" },
  purple: { shell: "from-purple-600 to-violet-800", label: "bg-purple-500", text: "text-purple-500 dark:text-purple-400", button: "bg-purple-600 hover:bg-purple-500" },
};

const CONFIDENCE = [0.97, 0.94, 0.99, 0.96];

/** "Plate Detection" -> "plate_detection" */
const toLabel = (title: string) =>
  title.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "_").replace(/^_|_$/g, "");

/** Topo do cartucho, com os sulcos de "pegada". */
function CartridgeGrip({ className }: { className: string }) {
  return (
    <div aria-hidden="true" className={`flex h-5 items-center justify-center gap-1.5 rounded-t-2xl bg-gradient-to-b ${className}`}>
      {Array.from({ length: 7 }, (_, i) => (
        <span key={i} className="h-2.5 w-1 rounded-full bg-black/25" />
      ))}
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

function ProjectCartridge({ project, index }: { project: Project; index: number }) {
  const s = accent[project.accent];
  const tilt = useTilt();
  const { unlock } = useAchievements();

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
      className="group flex flex-col rounded-2xl shadow-xl shadow-black/30 transition-shadow hover:shadow-2xl"
    >
      <CartridgeGrip className={s.shell} />

      <div className={`flex flex-1 flex-col rounded-b-2xl bg-gradient-to-b ${s.shell} px-3 pb-3 md:px-4 md:pb-4`}>
        {/* "Etiqueta" do cartucho */}
        <div className="flex flex-1 flex-col overflow-hidden rounded-lg bg-card">
          <DetectionBox label={toLabel(project.title)} confidence={CONFIDENCE[index % CONFIDENCE.length]} show="hover" inset={20}>
            <div className="relative aspect-video overflow-hidden bg-black">
              <Image
                src={project.image}
                alt={`Captura de tela do projeto ${project.title}`}
                fill
                sizes="(min-width: 1152px) 560px, (min-width: 768px) 50vw, 100vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <span className={`absolute left-2 bottom-2 rounded px-1.5 py-1 font-pixel text-[8px] text-white ${s.label}`}>
                FASE 1-{index + 1}
              </span>
            </div>
          </DetectionBox>

          <div className="flex flex-1 flex-col p-5 md:p-6">
            <h3 className={`text-xl md:text-2xl font-bold ${s.text}`}>{project.title}</h3>
            <p className="mt-2 text-sm md:text-[15px] leading-relaxed text-foreground/70">{project.description}</p>

            <ul className="mt-4 flex flex-wrap gap-2" aria-label="Tecnologias">
              {project.tags.map((tag) => (
                <li key={tag} className="rounded-md border border-border/60 bg-background/60 px-2.5 py-1 text-xs font-medium text-foreground/80">
                  {tag}
                </li>
              ))}
            </ul>

            <div className="mt-auto grid grid-flow-col auto-cols-fr gap-2 pt-5">
              {project.site && (
                <a
                  href={project.site}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => unlock("jogadora")}
                  className={`inline-flex items-center justify-center gap-1.5 rounded-lg px-3 py-2.5 text-sm font-medium text-white transition-colors ${s.button}`}
                >
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  Ver projeto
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
                Código
              </a>
              {project.linkedin && (
                <a
                  href={project.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => unlock("jogadora")}
                  aria-label={`Post sobre ${project.title} no LinkedIn`}
                  className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-border/60 bg-background px-3 py-2.5 text-sm font-medium transition-colors hover:border-[#0A66C2] hover:bg-[#0A66C2] hover:text-white"
                >
                  <LinkedinIcon size={16} />
                  Post
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </motion.article>
  );
}

/** Fase bloqueada: cartucho cinza de um projeto em desenvolvimento. Ao clicar, treme e avisa. */
function LockedCartridge({ project, level }: { project: LockedProject; level: number }) {
  const controls = useAnimationControls();
  const reduced = useReducedMotion();
  const [message, setMessage] = useState(false);
  const { unlock } = useAchievements();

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
      className="flex flex-col"
    >
      <motion.button
        type="button"
        animate={controls}
        onClick={tryOpen}
        aria-label={`Fase ${level + 1} bloqueada: ${project.hint}`}
        className="group flex flex-1 flex-col rounded-2xl text-left shadow-xl shadow-black/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-detect"
      >
        <CartridgeGrip className="from-zinc-500 to-zinc-700" />

        <div className="flex flex-1 flex-col rounded-b-2xl bg-gradient-to-b from-zinc-500 to-zinc-700 px-3 pb-3 md:px-4 md:pb-4">
          <div className="flex flex-1 flex-col overflow-hidden rounded-lg bg-card">
            {/* "Tela" sem sinal: chuvisco + cadeado */}
            <div className="relative aspect-video overflow-hidden bg-neutral-900">
              <div aria-hidden="true" className="tv-static absolute inset-0 opacity-30" />
              <div aria-hidden="true" className="crt-scanlines absolute inset-0" />
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-3">
                <div className="flex h-16 w-16 items-center justify-center rounded-xl border-2 border-zinc-500 bg-black/60 transition-transform group-hover:scale-110">
                  <Lock className="h-8 w-8 text-zinc-300" aria-hidden="true" />
                </div>
                <p className="font-pixel text-[9px] text-zinc-300">FASE BLOQUEADA</p>
              </div>
              <span className="absolute left-2 bottom-2 rounded bg-zinc-600 px-1.5 py-1 font-pixel text-[8px] text-white">
                FASE 1-{level + 1}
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
                    FASE AINDA BLOQUEADA!<br />VOLTE EM BREVE
                  </motion.p>
                )}
              </AnimatePresence>
            </div>

            <div className="flex flex-1 flex-col p-5 md:p-6">
              <h3 className="text-xl md:text-2xl font-bold text-foreground/50 tracking-widest">{project.title}</h3>
              <p className="mt-2 text-sm md:text-[15px] leading-relaxed text-foreground/50">{project.hint}</p>

              {project.tags && (
                <ul className="mt-4 flex flex-wrap gap-2" aria-label="Tecnologias">
                  {project.tags.map((tag) => (
                    <li key={tag} className="rounded-md border border-dashed border-border/60 px-2.5 py-1 text-xs font-medium text-foreground/50">
                      {tag}
                    </li>
                  ))}
                </ul>
              )}

              {/* Barra de "carregando" */}
              <div className="mt-auto pt-4">
                <div className="flex items-center justify-between font-pixel text-[8px] text-foreground/40">
                  <span>EM DESENVOLVIMENTO</span>
                  <span className="animate-blink">_</span>
                </div>
                <div className="mt-2 h-3 border-2 border-zinc-600 p-0.5">
                  <div className="loading-bar h-full bg-zinc-500" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </motion.button>
    </motion.article>
  );
}

export function Projects() {
  return (
    <section id="projects" className="relative py-20 md:py-28 px-4 overflow-hidden scroll-mt-16">
      <FlickeringGrid squareSize={4} gridGap={6} flickerChance={0.15} color="rgb(59, 130, 246)" maxOpacity={0.12} />
      <UnlockOnView targetId="projects" achievement="explorador" />

      <div className="relative max-w-6xl mx-auto">
        <SectionHeading
          title="Meus"
          highlight="Projetos"
          description="Coisas que construí para explorar tecnologias e resolver problemas reais."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {projects.map((project, i) => (
            <ProjectCartridge key={project.title} project={project} index={i} />
          ))}
          {lockedProject && <LockedCartridge project={lockedProject} level={projects.length} />}
        </div>
      </div>
    </section>
  );
}
