"use client"

import { IconCloud } from "./ui/icon-cloud";
import { 
  Palette, Server, Brain, Wrench,
  Triangle, Atom, FileCode, Wind, Globe,
  Code, Zap, Plug, Radio, Database,
  Eye, Camera, Link, Layers, Search, MessageSquare,
  GitBranch, Container, Terminal, PenTool
} from "lucide-react";
import { type LucideIcon } from "lucide-react";
import { FadeIn, Stagger, StaggerItem } from "./ui/motion-wrapper";

const slugs = [
  "typescript",
  "javascript",
  "react",
  "nextdotjs",
  "html5",
  "css3",
  "python",
  "tailwindcss",
  "mongodb",
  "docker",
  "git",
  "github",
  "figma",
  "linux",
  "opencv",
  "fastapi",
];

const skillGroups = [
  {
    title: "Front-end",
    icon: Palette,
    color: "blue",
    skills: [
      { name: "Next.js", icon: Triangle },
      // { name: "React", icon: Atom },
      { name: "TypeScript", icon: FileCode },
      { name: "TailwindCSS", icon: Wind },
      { name: "JavaScript", icon: Globe },
    ],
  },
  {
    title: "Back-end",
    icon: Server,
    color: "cyan",
    skills: [
      { name: "Python", icon: Code },
      { name: "FastAPI", icon: Zap },
      { name: "APIs REST", icon: Plug },
      // { name: "gRPC", icon: Radio },
      { name: "MongoDB", icon: Database },
    ],
  },
  {
    title: "Inteligência Artificial",
    icon: Brain,
    color: "indigo",
    skills: [
      { name: "YOLOv5/v8", icon: Eye },
      { name: "OpenCV", icon: Camera },
      { name: "LangChain", icon: Link },
      // { name: "Deep Learning", icon: Layers },
      { name: "EasyOCR", icon: Search },
      // { name: "LLMs", icon: MessageSquare },
    ],
  },
  {
    title: "Ferramentas",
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

const colorMap: Record<string, { border: string; bg: string; hover: string }> = {
  blue: {
    border: "border-blue-500/20 hover:border-blue-500/50",
    bg: "from-blue-500/5 to-transparent",
    hover: "group-hover:bg-blue-500/10",
  },
  cyan: {
    border: "border-cyan-500/20 hover:border-cyan-500/50",
    bg: "from-cyan-500/5 to-transparent",
    hover: "group-hover:bg-cyan-500/10",
  },
  indigo: {
    border: "border-indigo-500/20 hover:border-indigo-500/50",
    bg: "from-indigo-500/5 to-transparent",
    hover: "group-hover:bg-indigo-500/10",
  },
  teal: {
    border: "border-teal-500/20 hover:border-teal-500/50",
    bg: "from-teal-500/5 to-transparent",
    hover: "group-hover:bg-teal-500/10",
  },
};

export function Skills() {
  return (
    <section id="skills" className="relative px-4 pb-20 overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-blue-500/5 rounded-full blur-3xl" />

      <div className="max-w-6xl mx-auto relative">
        <FadeIn>
          <h2 className="text-3xl pt-36 md:text-4xl font-bold mb-2">
            Minhas <span className="gradient-text">Skills</span>
          </h2>
          <p className="text-foreground/60 mb-12 max-w-lg">
            Tecnologias e ferramentas que uso para dar vida aos projetos.
          </p>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-3 gap-6">
          {/* Skill cards - 2 cols */}
          <div className="md:col-span-2 lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {skillGroups.map((group) => {
              const colors = colorMap[group.color];
              return (
                <div
                  key={group.title}
                  className={`group p-6 rounded-2xl border ${colors.border} bg-gradient-to-br ${colors.bg} backdrop-blur-sm transition-all duration-300 hover:glow`}
                >
                  <div className="flex items-center gap-3 mb-5">
                    <group.icon className="w-5 h-5" />
                    <h3 className="font-bold text-lg">{group.title}</h3>
                  </div>
                  <div className="grid grid-cols-2 gap-2.5">
                    {group.skills.map((skill) => {
                      const SkillIcon = skill.icon;
                      return (
                        <div
                          key={skill.name}
                          className={`flex items-center gap-2 px-3 py-2.5 rounded-xl border border-border/30 bg-background/50 ${colors.hover} transition-colors duration-200`}
                        >
                          <SkillIcon className="w-3.5 h-3.5 shrink-0 text-foreground/50" />
                          <span className="text-xs font-medium text-foreground/80 truncate">{skill.name}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Icon Cloud - 1 col */}
          <div className="flex items-center justify-center">
            <IconCloud
              images={slugs.map((slug) => `https://cdn.simpleicons.org/${slug}/${slug}`)}
              showControl={false}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
