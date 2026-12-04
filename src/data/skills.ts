import {
  Brain, Camera, Code, Container, Database, Eye, FileCode, GitBranch, Globe,
  Link, Palette, PenTool, Plug, Search, Server, Terminal, Triangle, Wind,
  Wrench, Zap, type LucideIcon,
} from "lucide-react";
import type { Text } from "@/i18n/LanguageProvider";

export type SkillColor = "blue" | "cyan" | "indigo" | "teal";

export type SkillGroup = {
  title: Text;
  icon: LucideIcon;
  color: SkillColor;
  skills: { name: string; icon: LucideIcon }[];
};

export const skillGroups: SkillGroup[] = [
  {
    title: { pt: "Front-end", en: "Front-end" },
    icon: Palette,
    color: "blue",
    skills: [
      { name: "Next.js", icon: Triangle },
      { name: "TypeScript", icon: FileCode },
      { name: "TailwindCSS", icon: Wind },
      { name: "JavaScript", icon: Globe },
    ],
  },
  {
    title: { pt: "Back-end", en: "Back-end" },
    icon: Server,
    color: "cyan",
    skills: [
      { name: "Python", icon: Code },
      { name: "FastAPI", icon: Zap },
      { name: "APIs REST", icon: Plug },
      { name: "MongoDB", icon: Database },
    ],
  },
  {
    title: { pt: "Inteligência Artificial", en: "Artificial Intelligence" },
    icon: Brain,
    color: "indigo",
    skills: [
      { name: "YOLOv5/v8", icon: Eye },
      { name: "OpenCV", icon: Camera },
      { name: "LangChain", icon: Link },
      { name: "EasyOCR", icon: Search },
    ],
  },
  {
    title: { pt: "Ferramentas", en: "Tools" },
    icon: Wrench,
    color: "teal",
    skills: [
      { name: "Git/GitHub", icon: GitBranch },
      { name: "Docker", icon: Container },
      { name: "Linux", icon: Terminal },
      { name: "Figma", icon: PenTool },
    ],
  },
];

/** Slugs do https://simpleicons.org usados na nuvem de ícones. */
export const iconCloudSlugs = [
  "typescript", "javascript", "react", "nextdotjs", "html5", "css3", "python",
  "tailwindcss", "mongodb", "docker", "git", "github", "figma", "linux",
  "opencv", "fastapi",
];
