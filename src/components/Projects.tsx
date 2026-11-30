"use client"

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { Code2, Play } from "lucide-react";
import { FlickeringGrid } from "./ui/flickering-grid";
import { DetectionBox } from "./ui/detection-box";
import { SectionHeading } from "./SectionHeading";
import { useAchievements, UnlockOnView } from "./achievements/AchievementsProvider";
import { projects, type ProjectAccent } from "@/data/projects";

const accent: Record<ProjectAccent, { text: string; border: string; bg: string; button: string }> = {
  blue: { text: "text-blue-500 dark:text-blue-400", border: "border-blue-500", bg: "bg-blue-500/10", button: "bg-blue-500 hover:bg-blue-400" },
  orange: { text: "text-orange-500 dark:text-orange-400", border: "border-orange-500", bg: "bg-orange-500/10", button: "bg-orange-500 hover:bg-orange-400" },
  green: { text: "text-green-500 dark:text-green-400", border: "border-green-500", bg: "bg-green-500/10", button: "bg-green-600 hover:bg-green-500" },
  purple: { text: "text-purple-500 dark:text-purple-400", border: "border-purple-500", bg: "bg-purple-500/10", button: "bg-purple-600 hover:bg-purple-500" },
};

const CONFIDENCE = [0.97, 0.94, 0.99, 0.96];

/** "Plate Detection" -> "plate_detection" */
const toLabel = (title: string) =>
  title.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "_").replace(/^_|_$/g, "");

const level = (i: number) => `1-${i + 1}`;

/** Projetos apresentados como a tela de "seleção de fase" de um videogame. */
export function Projects() {
  const [selected, setSelected] = useState(0);
  const [visited, setVisited] = useState<Set<number>>(() => new Set([0]));
  const tabsRef = useRef<(HTMLButtonElement | null)[]>([]);
  const { unlock } = useAchievements();

  const select = (i: number, focus = false) => {
    setSelected(i);
    setVisited((prev) => new Set(prev).add(i));
    if (focus) tabsRef.current[i]?.focus();
  };

  useEffect(() => {
    if (visited.size === projects.length) unlock("jogadora");
  }, [visited, unlock]);

  const onKeyDown = (e: React.KeyboardEvent) => {
    const last = projects.length - 1;
    const next =
      e.key === "ArrowDown" || e.key === "ArrowRight" ? (selected === last ? 0 : selected + 1)
      : e.key === "ArrowUp" || e.key === "ArrowLeft" ? (selected === 0 ? last : selected - 1)
      : e.key === "Home" ? 0
      : e.key === "End" ? last
      : null;
    if (next === null) return;
    e.preventDefault();
    select(next, true);
  };

  const project = projects[selected];
  const styles = accent[project.accent];

  return (
    <section id="projects" className="relative py-20 md:py-28 px-4 overflow-hidden scroll-mt-16">
      <FlickeringGrid squareSize={4} gridGap={6} flickerChance={0.15} color="rgb(59, 130, 246)" maxOpacity={0.12} />
      <UnlockOnView targetId="projects" achievement="explorador" />

      <div className="relative max-w-6xl mx-auto">
        <SectionHeading
          title="Meus"
          highlight="Projetos"
          description="Escolha uma fase. Dá pra navegar com as setas do teclado."
        />

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
          {/* Lista de fases */}
          <div
            role="tablist"
            aria-label="Projetos"
            aria-orientation="vertical"
            onKeyDown={onKeyDown}
            className="lg:col-span-2 flex lg:flex-col gap-3 overflow-x-auto pb-2 lg:pb-0 -mx-4 px-4 lg:mx-0 lg:px-0 snap-x scroll-px-4"
          >
            {projects.map((p, i) => {
              const active = i === selected;
              const s = accent[p.accent];
              return (
                <button
                  key={p.title}
                  ref={(el) => { tabsRef.current[i] = el; }}
                  role="tab"
                  id={`project-tab-${i}`}
                  aria-selected={active}
                  aria-controls="project-panel"
                  tabIndex={active ? 0 : -1}
                  onClick={() => select(i)}
                  className={`group relative shrink-0 snap-start w-60 lg:w-full text-left border-2 px-4 py-3 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-detect ${
                    active
                      ? `${s.border} ${s.bg} shadow-[4px_4px_0_0_currentColor] ${s.text} lg:translate-x-2`
                      : "border-border/60 bg-card/60 hover:border-foreground/30 hover:lg:translate-x-1"
                  }`}
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className={`font-pixel text-[10px] ${active ? s.text : "text-foreground/50"}`}>FASE {level(i)}</span>
                    {visited.has(i) ? (
                      <span className="font-pixel text-[8px] text-detect" aria-label="visitada">★</span>
                    ) : (
                      <span className="font-pixel text-[8px] text-foreground/30" aria-label="não visitada">☆</span>
                    )}
                  </div>
                  <p className="mt-1.5 flex items-center gap-2 font-semibold text-foreground">
                    <span className={`font-pixel text-[10px] ${active ? `${s.text} animate-blink` : "opacity-0"}`} aria-hidden="true">▶</span>
                    {p.title}
                  </p>
                  <p className="mt-1 pl-5 text-xs text-foreground/50 truncate">{p.tags.slice(0, 3).join(" · ")}</p>
                </button>
              );
            })}

            {/* Próxima fase: espaço para o próximo projeto */}
            <div
              aria-disabled="true"
              className="shrink-0 snap-start w-60 lg:w-full border-2 border-dashed border-border/50 px-4 py-3 text-foreground/40 select-none"
            >
              <div className="flex items-center justify-between">
                <span className="font-pixel text-[10px]">FASE {level(projects.length)}</span>
                <span aria-hidden="true">🔒</span>
              </div>
              <p className="mt-1.5 pl-5 font-semibold">Em breve...</p>
              <p className="mt-1 pl-5 text-xs">Próximo projeto em desenvolvimento</p>
            </div>

            <p className="hidden lg:block mt-2 font-pixel text-[9px] leading-relaxed text-foreground/40">
              {visited.size}/{projects.length} FASES EXPLORADAS
            </p>
          </div>

          {/* Tela da fase selecionada */}
          <div
            id="project-panel"
            role="tabpanel"
            aria-labelledby={`project-tab-${selected}`}
            className="lg:col-span-3 border-2 border-border/60 bg-card/70 backdrop-blur-sm p-3 sm:p-4 shadow-[6px_6px_0_0_rgba(0,0,0,0.35)]"
          >
            {/* HUD */}
            <div className="flex items-center justify-between font-pixel text-[9px] sm:text-[10px] text-foreground/60 pb-3">
              <span>FASE {level(selected)}</span>
              <span className={styles.text}>{project.title.toUpperCase()}</span>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={project.title}
                initial={{ opacity: 0, x: 16 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -16 }}
                transition={{ duration: 0.2 }}
              >
                {/* "Monitor" com a captura de tela */}
                <DetectionBox label={toLabel(project.title)} confidence={CONFIDENCE[selected % CONFIDENCE.length]} inset={10}>
                  <div className="relative aspect-video overflow-hidden border-2 border-neutral-800 bg-black">
                    <Image
                      src={project.image}
                      alt={`Captura de tela do projeto ${project.title}`}
                      fill
                      sizes="(min-width: 1024px) 640px, 100vw"
                      className="object-cover"
                      priority={selected === 0}
                    />
                    <div aria-hidden="true" className="crt-scanlines absolute inset-0" />
                  </div>
                </DetectionBox>

                <p className="mt-4 text-sm leading-relaxed text-foreground/75">{project.description}</p>

                <div className="mt-4">
                  <p className="font-pixel text-[9px] text-foreground/50 mb-2">ITENS</p>
                  <ul className="flex flex-wrap gap-2" aria-label="Tecnologias">
                    {project.tags.map((tag) => (
                      <li key={tag} className="border border-border/70 bg-background/60 px-2.5 py-1 text-xs font-medium">
                        {tag}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-5 flex flex-wrap gap-3">
                  {project.site && (
                    <a
                      href={project.site}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`inline-flex items-center gap-2 px-5 py-2.5 font-pixel text-[10px] text-white shadow-[3px_3px_0_0_rgba(0,0,0,0.5)] active:translate-x-[3px] active:translate-y-[3px] active:shadow-none transition-colors ${styles.button}`}
                    >
                      <Play className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
                      JOGAR
                    </a>
                  )}
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 border-2 border-foreground/80 bg-background font-pixel text-[10px] shadow-[3px_3px_0_0_rgba(0,0,0,0.5)] hover:bg-foreground hover:text-background active:translate-x-[3px] active:translate-y-[3px] active:shadow-none transition-colors"
                  >
                    <Code2 className="w-4 h-4" aria-hidden="true" />
                    CODIGO
                  </a>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
