"use client"

import { Marquee } from "./ui/marquee";
import { Briefcase, GraduationCap } from "lucide-react";

const experiences = [
  {
    period: "Jan 2026 - Presente",
    title: "Trainee Desenvolvimento Full-Stack",
    company: "Fulltime Gestora de Dados",
    description: "Interfaces responsivas, APIs, integração com Git/GitHub, desenvolvimento de Agentes de IA e Chatbots com IA Generativa.",
  },
  {
    period: "Abr 2024 - Dez 2025",
    title: "Estagiária de Desenvolvimento | IA",
    company: "Fulltime Gestora de Dados",
    description: "Sistemas com IA para reconhecimento de objetos, curadoria de datasets, treinamento de modelos e redes neurais.",
  },
];

const education = [
  {
    period: "2026 - 2029",
    title: "Bacharelado em Ciência da Computação",
    institution: "UNIMAR — Marília/SP",
  },
  {
    period: "2023 - Dez 2025",
    title: "Técnico em Desenvolvimento de Sistemas",
    institution: "ETEC Monsenhor Antônio Magliano — Garça/SP",
  },
  {
    period: "2024 - Jun 2025",
    title: "Técnico em Informática",
    institution: "ETEC Monsenhor Antônio Magliano — Garça/SP",
  },
];

const testimonials = [
  {
    name: "Colega de equipe",
    role: "Fulltime Gestora de Dados",
    text: "Maria Julia é extremamente dedicada e aprende rápido. Sempre entrega além do esperado.",
  },
  {
    name: "Colega de equipe",
    role: "Fulltime Gestora de Dados",
    text: "Maria Julia é extremamente dedicada e aprende rápido. Sempre entrega além do esperado.",
  },
  {
    name: "Colega de equipe",
    role: "Fulltime Gestora de Dados",
    text: "Maria Julia é extremamente dedicada e aprende rápido. Sempre entrega além do esperado.",
  },
  {
    name: "Professor",
    role: "ETEC",
    text: "Uma aluna excepcional, curiosa e proativa. Destaque em todos os projetos que participou.",
  },
  {
    name: "Líder técnico",
    role: "Fulltime Gestora de Dados",
    text: "Impressionante como ela absorve tecnologias novas. Em semanas já estava contribuindo com IA no projeto.",
  },
  {
    name: "Colega de classe",
    role: "ETEC",
    text: "Sempre disposta a ajudar, explica conceitos complexos de forma simples. Referência na turma.",
  },
  {
    name: "Mentor",
    role: "Comunidade dev",
    text: "Maria tem o perfil ideal: curiosa, persistente e não tem medo de desafios grandes.",
  },
];

function TestimonialCard({ name, role, text }: { name: string; role: string; text: string }) {
  return (
    <figure className="relative w-36 sm:w-56 cursor-pointer overflow-hidden rounded-xl border border-border/50 bg-card/80 p-2.5 sm:p-4 my-2 mx-1 hover:bg-card transition-colors">
      <div className="flex flex-row items-center gap-2">
        <div className="hidden sm:flex w-8 h-8 rounded-full bg-blue-500/20 items-center justify-center text-xs font-bold text-blue-400">
          {name.charAt(0)}
        </div>
        <div className="flex flex-col">
          <figcaption className="text-xs sm:text-sm font-medium">{name}</figcaption>
          <p className="text-[10px] sm:text-xs text-foreground/40">{role}</p>
        </div>
      </div>
      <blockquote className="mt-2 text-xs sm:text-sm text-foreground/70 leading-relaxed">
        &ldquo;{text}&rdquo;
      </blockquote>
    </figure>
  );
}

export function About() {
  return (
    <section id="about" className="relative py-24 px-4 overflow-hidden">
      <div className="absolute top-1/2 left-0 w-[300px] h-[300px] bg-blue-500/5 rounded-full blur-3xl" />

      <div className="max-w-6xl mx-auto relative">
        <h2 className="text-3xl md:text-4xl font-bold mb-5">
          Sobre <span className="gradient-text">Mim</span>
        </h2>
        


        {/* Experience & Education + Testimonials */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 mb-14">
          {/* Experience & Education stacked - 2 cols */}
          <div className="lg:col-span-2 space-y-6">
            {/* Experience */}
            <div className="p-7 rounded-2xl border border-blue-500/20 bg-gradient-to-br from-blue-500/5 to-transparent backdrop-blur-sm hover:border-blue-500/40 transition-colors">
              <h3 className="text-xl font-bold mb-6 flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-blue-500/10 flex items-center justify-center">
                  <Briefcase className="w-5 h-5 text-blue-500" />
                </div>
                Experiência
              </h3>
              <div className="space-y-6 pl-4 border-l-2 border-blue-500/40">
                {experiences.map((exp) => (
                  <div key={exp.title} className="relative">
                    <div className="absolute -left-[calc(1rem+5px)] top-1.5 w-2.5 h-2.5 rounded-full bg-blue-500 border-2 border-background" />
                    <span className="inline-block px-2 py-0.5 text-xs font-mono text-blue-500 dark:text-blue-400 bg-blue-500/10 rounded-md mb-1">
                      {exp.period}
                    </span>
                    <h4 className="font-semibold text-sm mt-1">{exp.title}</h4>
                    <p className="text-xs text-foreground/50 mt-0.5 font-medium">{exp.company}</p>
                    <p className="text-sm text-foreground/60 mt-2 leading-relaxed">{exp.description}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Education */}
            <div className="p-7 rounded-2xl border border-cyan-500/20 bg-gradient-to-br from-cyan-500/5 to-transparent backdrop-blur-sm hover:border-cyan-500/40 transition-colors">
              <h3 className="text-xl font-bold mb-6 flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-cyan-500/10 flex items-center justify-center">
                  <GraduationCap className="w-5 h-5 text-cyan-500" />
                </div>
                Formação
              </h3>
              <div className="space-y-6 pl-4 border-l-2 border-cyan-500/40">
                {education.map((edu) => (
                  <div key={edu.title} className="relative">
                    <div className="absolute -left-[calc(1rem+5px)] top-1.5 w-2.5 h-2.5 rounded-full bg-cyan-500 border-2 border-background" />
                    <span className="inline-block px-2 py-0.5 text-xs font-mono text-cyan-500 dark:text-cyan-400 bg-cyan-500/10 rounded-md mb-1">
                      {edu.period}
                    </span>
                    <h4 className="font-semibold text-sm mt-1">{edu.title}</h4>
                    <p className="text-xs text-foreground/50 mt-0.5 font-medium">{edu.institution}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Testimonials - right column */}
          <div className="relative lg:col-span-2 flex h-[600px] w-auto lg:h-[800px] flex-row items-center justify-center  overflow-hidden rounded-2xl">
            <Marquee pauseOnHover vertical className="[--duration:25s]">
              {testimonials.slice(0, Math.ceil(testimonials.length / 2)).map((t) => (
                <TestimonialCard key={t.name} {...t} />
              ))}
            </Marquee>
            <Marquee reverse pauseOnHover vertical className="[--duration:20s]">
              {testimonials.slice(Math.ceil(testimonials.length / 2)).map((t) => (
                <TestimonialCard key={t.name} {...t} />
              ))}
            </Marquee>
            <div className="pointer-events-none absolute inset-x-0 top-0 h-1/4 bg-gradient-to-b from-background to-transparent" />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/4 bg-gradient-to-t from-background to-transparent" />
          </div>
        </div>
      </div>
    </section>
  );
}
