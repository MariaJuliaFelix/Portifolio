"use client"

import { Marquee } from "./ui/marquee";
import { Briefcase, GraduationCap } from "lucide-react";
import { FadeIn } from "./ui/motion-wrapper";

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
  {
    period: "2020 - Dez 2025",
    title: "Inglês Avançado (C1)",
    institution: "CCI — Centro de Comunicação Inglesa — Garça/SP",
  },
];

const testimonials = [
  {
    name: "Gestora de IA - Yara Leodoro",
    role: "Fulltime Gestora de Dados",
    text: "Tive a oportunidade de trabalhar no mesmo time que a Maria Júlia durante um ano e pude acompanhar de perto seu desenvolvimento profissional. Desde o início, ela sempre se destacou pela eficiência, proatividade e comprometimento com suas atividades, sempre demonstrava iniciativa e frequentemente buscava ir além das demandas propostas. Também sempre teve uma postura muito dedicada ao aprendizado, realizando cursos relacionados à sua área de atuação e a outros temas de seu interesse, demonstrando curiosidade e vontade constante de se desenvolver. Foi muito gratificante acompanhar sua evolução profissional e certamente a considero uma pessoa  dedicada, responsável e com grande potencial para seguir crescendo em sua carreira.",
  },
  {
    name: "Colega de equipe - Bruna Pelloso",
    role: "Fulltime Gestora de Dados",
    text: "Trabalhar com a Maria Júlia foi uma experiência muito positiva. Ela é muito dedicada, organizada e está sempre buscando aprender e entender melhor as coisas antes de colocá-las em prática. Acho muito interessante a forma como registra seus aprendizados e transforma esse conhecimento em projetos bem pensados, alguns bastante complexos e com grande utilidade. É uma pessoa que admiro pela dedicação e pela constante vontade de evoluir.",
  },
  {
    name: "Líder de equipe - Larissa Freitas",
    role: "Fulltime Gestora de Dados",
    text: "Ela é uma datalabeler ótima, eu amava passar essa demanda pra ela. Ela também incentivou outras pessoas a serem datalabelers, que foram treinadas e aprenderam sobre visão computacional. Mas o sonho dela mesmo era ser FrontEnd e depois de um tempo trabalhando no setor de Inteligencia de Dados ela conseguiu realizar o sonho por mérito. É uma colega de trabalho excepcional, talentosa e criativa, além de ser muito inteligente e uma pessoa querida!",
  },
  {
    name: "Coordenadora do curso AMS - Luciana Akemi",
    role: "Etec Monsenhor Antônio Magliano",
    text: "....... ",
  },
  {
    name: "Professor - Douglas Rodrigues",
    role: "Unimar | Universidade de Marília",
    text: "....... ",
  },
  {
    name: "Professora de inglês - Poliana Petrel",
    role: "CCI - Centro de comunicação Inglêsa",
    text: "....... ",
  },
  {
    name: "Gestor de Inteligência de Dados - Daniel Miranda",
    role: "Fulltime Gestora de Dados",
    text: "....... ",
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
    <section id="about" className="relative py-20 px-4 overflow-hidden">
      <div className="absolute top-1/2 left-0 w-[300px] h-[300px] bg-blue-500/5 rounded-full blur-3xl" />

      <div className="max-w-6xl mx-auto relative">
        <FadeIn>
          <h2 className="text-3xl md:text-4xl font-bold mb-7">
            Sobre <span className="gradient-text">Mim</span>
          </h2>
        </FadeIn>
        


        {/* Experience & Education + Testimonials */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 mb-5">
          {/* Experience & Education stacked - 2 cols */}
          <div className="lg:col-span-2 space-y-3">
            {/* Experience */}
            <div className="p-7 rounded-2xl border border-blue-500/20 bg-gradient-to-br from-blue-500/5 to-transparent backdrop-blur-sm hover:border-blue-500/40 transition-colors">
              <h3 className="text-xl font-bold mb-3 flex items-center gap-3">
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
              <h3 className="text-xl font-bold mb-3 flex items-center gap-3">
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
          <div className="relative lg:col-span-2 flex h-[700px] w-auto lg:h-[850px] flex-row items-center justify-center  overflow-hidden rounded-2xl">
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
