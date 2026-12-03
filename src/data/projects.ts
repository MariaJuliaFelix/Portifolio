import { SITE_URL } from "./site";

export type ProjectAccent = "blue" | "orange" | "green" | "purple" | "cyan" | "pink" | "amber" | "brand";

export type Project = {
  title: string;
  description: string;
  tags: string[];
  github: string;
  /** Link do projeto publicado. Deixe vazio se não houver deploy. */
  site?: string;
  /** Link do post sobre o projeto no LinkedIn. */
  linkedin?: string;
  image: string;
  accent: ProjectAccent;
};

export const projects: Project[] = [
  {
    title: "Plate Detection",
    description:
      "Sistema de detecção e registro de placas veiculares em tempo real usando visão computacional. Arquitetura Server-Client com comunicação via gRPC/Protobuf.",
    tags: ["Python", "EasyOCR", "Protobuf", "OpenCV", "gRPC"],
    github: "https://github.com/MariaJuliaFelix/Plate_Detection",
    image: "/projects/plate.png",
    accent: "purple",
  },
  {
    title: "Burg Go",
    description:
      "Aplicação completa de cardápio digital com sistema de pedidos, carrinho de compras, interface responsiva e painel administrativo para o restaurante.",
    tags: ["HTML", "CSS/SASS", "API REST"],
    github: "https://github.com/MariaJuliaFelix/BurgGo",
    site: "https://mariajuliafelix.github.io/BurgGo/",
    image: "/projects/burggo.png",
    accent: "orange",
  },
  {
    title: "Partida",
    description:
      "Landing page de um app gamificado para aprender placas de trânsito e passar na prova teórica do Detran, com seção de parcerias para autoescolas. Responsiva, acessível e com SEO/Open Graph.",
    tags: ["Next.js", "React", "TypeScript", "TailwindCSS"],
    github: "https://github.com/MariaJuliaFelix/Partida",
    site: "https://partida-ten.vercel.app",
    image: "/projects/partida.png",
    accent: "amber",
  },
  {
    title: "Portfólio",
    description:
      "Este site! Portfólio pessoal com animações, tema claro/escuro e formulário de contato que envia e-mail por uma API Route do Next.js.",
    tags: ["Next.js", "TypeScript", "TailwindCSS", "Motion"],
    github: "https://github.com/MariaJuliaFelix/Portifolio",
    site: SITE_URL,
    image: "/projects/portifolio.png",
    accent: "brand",
  },
];

export type LockedProject = {
  /** Nome que aparece no cartucho. Use "???" para manter segredo. */
  title: string;
  /** Dica curta do que vem por aí. */
  hint: string;
  /** Tecnologias já reveladas (opcional). */
  tags?: string[];
};

/** Projeto em desenvolvimento: aparece como uma fase bloqueada. Remova (null) quando não houver. */
export const lockedProject: LockedProject | null = {
  title: "???",
  hint: "Projeto em desenvolvimento. Esta fase ainda não foi desbloqueada.",
  tags: ["IA", "???"],
};
