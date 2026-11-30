import Image from "next/image";
import { ExternalLink } from "lucide-react";
import { ContainerScroll } from "./ui/container-scroll-animation";
import { FlickeringGrid } from "./ui/flickering-grid";
import { SectionHeading } from "./SectionHeading";
import { GithubIcon } from "./icons";
import { DetectionBox } from "./ui/detection-box";
import { projects, type Project, type ProjectAccent } from "@/data/projects";

const accentStyles: Record<ProjectAccent, { tag: string; border: string; title: string; button: string; bg: string }> = {
  blue: {
    tag: "border-blue-500/30 text-blue-400",
    border: "border-blue-500/20",
    title: "text-blue-500 dark:text-blue-400",
    button: "from-blue-500 to-cyan-500",
    bg: "from-blue-500/10 via-blue-500/5",
  },
  orange: {
    tag: "border-orange-500/30 text-orange-400",
    border: "border-orange-500/20",
    title: "text-orange-500 dark:text-orange-400",
    button: "from-orange-500 to-amber-500",
    bg: "from-orange-500/10 via-amber-500/5",
  },
  green: {
    tag: "border-green-500/30 text-green-400",
    border: "border-green-500/20",
    title: "text-green-500 dark:text-green-400",
    button: "from-green-500 to-emerald-500",
    bg: "from-green-500/10 via-emerald-500/5",
  },
  purple: {
    tag: "border-purple-500/30 text-purple-400",
    border: "border-purple-500/20",
    title: "text-purple-500 dark:text-purple-400",
    button: "from-purple-600 to-violet-600",
    bg: "from-purple-400/10 via-violet-500/5",
  },
};

/** "Plate Detection" -> "plate_detection" */
const toLabel = (title: string) =>
  title.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "_").replace(/^_|_$/g, "");

function ProjectContent({ project, confidence }: { project: Project; confidence: number }) {
  const styles = accentStyles[project.accent];

  return (
    <article className={`h-full w-full bg-gradient-to-br to-transparent p-4 md:p-6 ${styles.bg}`}>
      <div className="h-full w-full flex flex-col md:flex-row gap-6 items-stretch">
        <DetectionBox label={toLabel(project.title)} confidence={confidence} show="hover" inset={14} className="group aspect-video md:aspect-auto md:flex-1">
        <div className={`group/img relative h-full w-full rounded-xl overflow-hidden border-2 bg-background/30 ${styles.border}`}>
          <Image
            src={project.image}
            alt={`Captura de tela do projeto ${project.title}`}
            fill
            sizes="(min-width: 768px) 480px, 100vw"
            className="object-cover transition-transform duration-500 group-hover/img:scale-105"
          />
        </div>
        </DetectionBox>

        <div className="md:flex-1 flex flex-col justify-center gap-4 p-2">
          <div>
            <h3 className={`text-xl md:text-2xl font-bold mb-2 ${styles.title}`}>{project.title}</h3>
            <p className="text-foreground/70 text-sm leading-relaxed">{project.description}</p>
          </div>

          <ul className="flex flex-wrap gap-2" aria-label="Tecnologias">
            {project.tags.map((tag) => (
              <li key={tag} className={`px-3 py-1.5 text-xs font-semibold border rounded-full ${styles.tag}`}>
                {tag}
              </li>
            ))}
          </ul>

          <div className="flex flex-wrap gap-3">
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-card border border-border/50 rounded-xl text-sm font-medium hover:bg-foreground hover:text-background hover:border-foreground hover:scale-105 active:scale-95 transition-all duration-200 shadow-sm"
            >
              <GithubIcon size={16} />
              Código
            </a>
            {project.site && (
              <a
                href={project.site}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r text-white rounded-xl text-sm font-medium hover:scale-105 hover:shadow-lg active:scale-95 transition-all duration-200 ${styles.button}`}
              >
                <ExternalLink className="w-4 h-4" aria-hidden="true" />
                Ver projeto
              </a>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}

export function Projects() {
  return (
    <section id="projects" className="relative py-20 md:py-28 px-4 overflow-hidden scroll-mt-16">
      <FlickeringGrid squareSize={4} gridGap={6} flickerChance={0.15} color="rgb(59, 130, 246)" maxOpacity={0.12} />

      <div className="relative max-w-6xl mx-auto">
        <SectionHeading
          title="Meus"
          highlight="Projetos"
          description="Coisas que construí para explorar tecnologias e resolver problemas reais."
          align="center"
        />

        <div className="space-y-6 md:space-y-10">
          {projects.map((project, i) => (
            <ContainerScroll key={project.title}>
              <ProjectContent project={project} confidence={[0.97, 0.94, 0.99, 0.96][i % 4]} />
            </ContainerScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
