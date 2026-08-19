"use client"

import { ContainerScroll } from "./ui/container-scroll-animation";
import { FlickeringGrid } from "./ui/flickering-grid";

const projects = [
  {
    title: "Plate Detection",
    tags: ["Python", "EasyOCR", "Protobuffer", "OpenCV", "gRPC"],
    description: "Sistema de detecção e registro de placas veiculares em tempo real usando visão computacional. Arquitetura Server-Client com comunicação via gRPC/Protobuf.",
    github: "https://github.com/MariaJuliaFelix/Plate_Detection",
    site: "",
    image: "/projects/plate.png",
    gradient: "from-purple-600 to-violet-600",
    bgGradient: "from-purple-400/10 via-violet-500/5 to-transparent",
    accent: "purple",
  },
  {
    title: "Burg Go",
    tags: ["HTML", "CSS/SASS", "API REST"],
    description: "Aplicação completa de cardápio digital com sistema de pedidos, carrinho de compras, interface responsiva e painel administrativo para o restaurante.",
    github: "https://github.com/MariaJuliaFelix/BurgGo",
    site: "https://mariajuliafelix.github.io/BurgGo/",
    image: "/projects/burggo.png",
    gradient: "from-orange-500 to-amber-500",
    bgGradient: "from-orange-500/10 via-amber-500/5 to-transparent",
    accent: "orange",
  },
   {
    title: "Portifolio",
    tags: ["NextJS", "TypeScript", "TailwindCSS"],
    description: "",
    github: "https://github.com/MariaJuliaFelix/Portifolio",
    site: "https://portifolio-pdny20cl3-maria-julia-felixs-projects.vercel.app/#hero",
    image: "/projects/portifolio.png",
    gradient: "from-blue-500 to-blue-500",
    bgGradient: "from-blue-500/10 via-blue-500/5 to-transparent",
    accent: "blue",
  },
  // {
  //   title: "Partida",
  //   tags: ["Next.js", "TailwindCSS", "Figma", "Vercel"],
  //   description: "Landing page de alta conversão para auto-escola. Design moderno com foco em UX, responsivo e otimizado para SEO e performance.",
  //   github: "https://github.com/seu-user/partida",
  //   site: "",
  //   image: "/projects/partida.png",
  //   gradient: "from-green-500 to-emerald-500",
  //   bgGradient: "from-green-500/10 via-emerald-500/5 to-transparent",
  //   accent: "green",
  // },
  // {
  //   title: "Map Alert",
  //   tags: ["React", "APIs REST", "Geolocalização", "Firebase"],
  //   description: "Plataforma de alertas geolocalizados com mapa interativo e notificações baseadas na localização do usuário em tempo real.",
  //   github: "https://github.com/seu-user/map-alert",
  //   site: "",
  //   image: "/projects/map-alert.png",
  //   gradient: "from-purple-500 to-violet-500",
  //   bgGradient: "from-purple-500/10 via-violet-500/5 to-transparent",
  //   accent: "purple",
  // },
];

const accentStyles: Record<string, { tag: string; border: string; title: string }> = {
  blue: { tag: "border-blue-500/30 text-blue-400 hover:bg-blue-500/10", border: "border-blue-500/20", title: "text-blue-500 dark:text-blue-400" },
  orange: { tag: "border-orange-500/30 text-orange-400 hover:bg-orange-500/10", border: "border-orange-500/20", title: "text-orange-500 dark:text-orange-400" },
  green: { tag: "border-green-500/30 text-green-400 hover:bg-green-500/10", border: "border-green-500/20", title: "text-green-500 dark:text-green-400" },
  purple: { tag: "border-purple-500/30 text-purple-400 hover:bg-purple-500/10", border: "border-purple-500/20", title: "text-purple-500 dark:text-purple-400" },
};

function ProjectContent({ project }: { project: typeof projects[number] }) {
  const styles = accentStyles[project.accent];

  return (
    <div className={`h-full w-full bg-gradient-to-br ${project.bgGradient} p-4 md:p-6`}>
      <div className="h-full w-full flex flex-col md:flex-row gap-6 items-stretch">
        {/* Screenshot */}
        <div className={`group/img flex-1 rounded-xl overflow-hidden border-2 ${styles.border} bg-background/30 backdrop-blur-sm flex items-center justify-center relative transition-all duration-300 hover:border-opacity-100 hover:shadow-lg`}>
          <img
            src={project.image}
            alt={`Screenshot do projeto ${project.title}`}
            className="w-full h-full object-cover rounded-xl transition-transform duration-500 group-hover/img:scale-105"
            onError={(e) => {
              const target = e.target as HTMLImageElement;
              target.style.display = "none";
              if (target.parentElement) {
                const placeholder = document.createElement("div");
                placeholder.className = "flex flex-col items-center justify-center h-full gap-3 p-8";
                placeholder.innerHTML = `
                  <div class="w-20 h-20 rounded-2xl bg-gradient-to-br ${project.gradient} flex items-center justify-center shadow-lg">
                    <span class="text-white text-3xl font-bold">${project.title.charAt(0)}</span>
                  </div>
                  <span class="text-foreground/50 text-sm font-medium">${project.title}</span>
                `;
                target.parentElement.appendChild(placeholder);
              }
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover/img:opacity-100 transition-opacity duration-300 rounded-xl" />
        </div>

        {/* Info */}
        <div className="flex-1 flex flex-col justify-center gap-4 p-2">
          <div>
            <h3 className={`text-xl md:text-2xl font-bold mb-2 ${styles.title}`}>
              <span>{project.title}</span>
            </h3>
            <p className="text-foreground/70 text-sm leading-relaxed">{project.description}</p>
          </div>

          {/* Tech tags */}
          <div className="flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className={`px-3 py-1.5 text-xs font-semibold border rounded-full cursor-default transition-all duration-200 hover:scale-110 hover:shadow-md ${styles.tag}`}
              >
                {tag}
              </span>
            ))}
          </div>

          {/* Action buttons */}
          <div className="flex flex-wrap gap-3">
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-card border border-border/50 rounded-xl text-sm font-medium hover:bg-foreground hover:text-background hover:border-foreground hover:scale-105 active:scale-95 transition-all duration-200 shadow-sm"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
              </svg>
              Código
            </a>
            <a
              href={project.site || project.github}
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r ${project.gradient} text-white rounded-xl text-sm font-medium hover:scale-105 hover:shadow-lg hover:shadow-blue-500/20 active:scale-95 transition-all duration-200`}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                <polyline points="15 3 21 3 21 9" />
                <line x1="10" y1="14" x2="21" y2="3" />
              </svg>
              Visitar site
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

export function Projects() {
  return (
    <section id="projects" className="relative pt-10 scroll-mt-20">
      <FlickeringGrid
        squareSize={4}
        gridGap={6}
        flickerChance={0.15}
        color="rgb(59, 130, 246)"
        maxOpacity={0.12}
      />
      {projects.map((project, i) => (
        <ContainerScroll
          key={project.title}
          titleComponent={
            <div className="mb-10 ">
              {i === 0 && (
                <>
                  <h2 className="text-3xl md:text-4xl font-bold mb-2 ">
                    Meus <span className="gradient-text">Projetos</span>
                  </h2>
                  <p className="text-foreground/60 max-w-lg mx-auto">
                    Coisas que construí para explorar tecnologias e resolver problemas reais.
                  </p>
                </>
              )}
              
            </div>
          }
        >
          <ProjectContent project={project} />
        </ContainerScroll>
      ))}
    </section>
  );
}
