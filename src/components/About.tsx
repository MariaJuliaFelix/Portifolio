"use client"

import { useState, useCallback } from "react";
import { Marquee } from "./ui/marquee";
import { Briefcase, GraduationCap, X, ChevronLeft, ChevronRight } from "lucide-react";
import { FadeIn } from "./ui/motion-wrapper";
import Image from "next/image";

function LinkedinIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

const experiences = [
  {
    period: "Jan 2026 - Presente",
    title: "Trainee Desenvolvimento Full-Stack | IA",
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
    period: "Jul 2026",
    title: "Espanhol Básico",
    institution: "CCI — Centro de Comunicação Inglesa — Garça/SP",
  },
  {
    period: "2024 - Jun 2025",
    title: "Técnico em Informática",
    institution: "ETEC Monsenhor Antônio Magliano — Garça/SP",
  },
  {
    period: "2023 - Dez 2025",
    title: "Técnico em Desenvolvimento de Sistemas",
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
    name: "Gestora de IA - Iara Leodoro",
    role: "Fulltime Gestora de Dados",
    image: "/testimonials/yara.png",
    linkedin: "https://www.linkedin.com/in/iara-leodoro/",
    text: "Tive a oportunidade de trabalhar no mesmo time que a Maria Júlia durante um ano e pude acompanhar de perto seu desenvolvimento profissional. Desde o início, ela sempre se destacou pela eficiência, proatividade e comprometimento com suas atividades, sempre demonstrava iniciativa e frequentemente buscava ir além das demandas propostas. Também sempre teve uma postura muito dedicada ao aprendizado, realizando cursos relacionados à sua área de atuação e a outros temas de seu interesse, demonstrando curiosidade e vontade constante de se desenvolver. Foi muito gratificante acompanhar sua evolução profissional e certamente a considero uma pessoa  dedicada, responsável e com grande potencial para seguir crescendo em sua carreira.",
  },
  {
    name: "Colega de equipe - Bruna Pelloso",
    role: "Fulltime Gestora de Dados",
    image: "/testimonials/bruna.png",
    linkedin: "https://www.linkedin.com/in/bruna-pelloso/",
    text: "Trabalhar com a Maria Júlia foi uma experiência muito positiva. Ela é muito dedicada, organizada e está sempre buscando aprender e entender melhor as coisas antes de colocá-las em prática. Acho muito interessante a forma como registra seus aprendizados e transforma esse conhecimento em projetos bem pensados, alguns bastante complexos e com grande utilidade. É uma pessoa que admiro pela dedicação e pela constante vontade de evoluir.",
  },
  {
    name: "Líder de equipe - Larissa Freitas",
    role: "Fulltime Gestora de Dados",
    image: "/testimonials/larissa.png",
    linkedin: "https://www.linkedin.com/in/larissa-freitas-da-silva/",
    text: "Ela é uma datalabeler ótima, eu amava passar essa demanda pra ela. Ela também incentivou outras pessoas a serem datalabelers, que foram treinadas e aprenderam sobre visão computacional. Mas o sonho dela mesmo era ser FrontEnd e depois de um tempo trabalhando no setor de Inteligencia de Dados ela conseguiu realizar o sonho por mérito. É uma colega de trabalho excepcional, talentosa e criativa, além de ser muito inteligente e uma pessoa querida!",
  },
  // {
  //   name: "Coordenadora do curso AMS - Luciana Akemi",
  //   role: "Etec Monsenhor Antônio Magliano",
  //   image: "/testimonials/luciana.jpg",
  //   linkedin: "https://www.linkedin.com/in/luciana-akemi-oshiiwa-250a9767/",
  //   text: "....... ",
  // },
  {
    name: "Professora de inglês - Poliana Petrel",
    role: "CCI - Centro de comunicação Inglêsa",
    image: "/testimonials/poliana.png",
    linkedin: "https://www.linkedin.com/in/poliana-petrel-b7093218a/",
    text: "Maria Júlia é inteligente, dedicada e determinada, que demonstra empenho constante em suas atividades e busca sempre alcançar seus objetivos. Menina de bom coração, é comunicativa, carinhosa, delicada e mantém uma relação de cooperação e respeito com todos que a cercam. Está sempre dispostas a aprender e enfrentar novos desafios.",
  },
  // {
  //   name: "Gestor de Inteligência de Dados - Daniel Miranda",
  //   role: "Fulltime Gestora de Dados",
  //   image: "/testimonials/daniel.jpg",
  //   linkedin: "https://www.linkedin.com/in/daniel-miranda",
  //   text: "....... ",
  // },
  // {
  //   name: "Professor - Douglas Rodrigues",
  //   role: "UNIMAR - Universidade de Marilia",
  //   image: "/testimonials/daniel.jpg",
  //   linkedin: "https://www.linkedin.com/in/d",
  //   text: "....... ",
  // },
];

function TestimonialCard({ name, role, text, image, linkedin, onClick }: { name: string; role: string; text: string; image: string; linkedin: string; onClick?: () => void }) {
  return (
    <figure
      onClick={onClick}
      className="relative w-36 sm:w-56 md:w-48 lg:w-56 cursor-pointer overflow-hidden rounded-xl border border-border/50 bg-card/80 p-2.5 sm:p-4 my-2 mx-1 hover:bg-card hover:border-blue-500/40 transition-colors"
    >
      <div className="flex flex-row items-start gap-2">
        <Image
          src={image}
          alt={name}
          width={32}
          height={32}
          className="w-8 h-8 rounded-full object-cover hidden sm:block shrink-0 mt-0.5"
        />
        <div className="flex flex-col">
          <figcaption className="text-xs sm:text-sm font-medium leading-tight">{name}</figcaption>
          <p className="text-[10px] sm:text-xs text-foreground/40 mt-0.5">{role}</p>
          <a
            href={linkedin}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
            className="hidden sm:inline-flex mt-1.5 w-fit items-center gap-1 text-[10px] text-blue-500 hover:text-blue-400 transition-colors"
            aria-label={`LinkedIn de ${name}`}
          >
            <LinkedinIcon className="w-3 h-3" />
            LinkedIn
          </a>
        </div>
      </div>
      <blockquote className="mt-2 text-xs sm:text-sm text-foreground/70 leading-relaxed line-clamp-5 sm:line-clamp-6">
        &ldquo;{text}&rdquo;
      </blockquote>
      <span className="mt-1.5 inline-block text-[10px] sm:text-xs text-blue-500 font-medium">Ler mais →</span>
    </figure>
  );
}

function TestimonialModal({
  testimonial,
  onClose,
  onNext,
  onPrev,
}: {
  testimonial: typeof testimonials[number];
  onClose: () => void;
  onNext: () => void;
  onPrev: () => void;
}) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-lg rounded-2xl border border-border/50 bg-background p-6 sm:p-8 shadow-2xl animate-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-1.5 rounded-lg hover:bg-muted transition-colors text-foreground/60 hover:text-foreground"
          aria-label="Fechar"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="flex items-center gap-4 mb-5">
          <Image
            src={testimonial.image}
            alt={testimonial.name}
            width={56}
            height={56}
            className="w-14 h-14 rounded-full object-cover border-2 border-blue-500/30"
          />
          <div>
            <h3 className="font-semibold text-lg leading-tight">{testimonial.name}</h3>
            <p className="text-sm text-foreground/50 mt-0.5">{testimonial.role}</p>
            <a
              href={testimonial.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex mt-1 items-center gap-1 text-xs text-blue-500 hover:text-blue-400 transition-colors"
            >
              <LinkedinIcon className="w-3.5 h-3.5" />
              Ver LinkedIn
            </a>
          </div>
        </div>

        {/* Text */}
        <blockquote className="text-sm sm:text-base text-foreground/80 leading-relaxed max-h-[40vh] overflow-y-auto pr-2 scrollbar-thin">
          &ldquo;{testimonial.text}&rdquo;
        </blockquote>

        {/* Navigation */}
        <div className="flex items-center justify-between mt-6 pt-4 border-t border-border/50">
          <button
            onClick={onPrev}
            className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm text-foreground/70 hover:text-foreground hover:bg-muted transition-colors"
          >
            <ChevronLeft className="w-4 h-4" />
            Anterior
          </button>
          <button
            onClick={onNext}
            className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm text-foreground/70 hover:text-foreground hover:bg-muted transition-colors"
          >
            Próximo
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}

export function About() {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const openTestimonial = useCallback((index: number) => {
    setSelectedIndex(index);
    document.body.style.overflow = "hidden";
  }, []);

  const closeModal = useCallback(() => {
    setSelectedIndex(null);
    document.body.style.overflow = "";
  }, []);

  const goNext = useCallback(() => {
    setSelectedIndex((prev) => (prev !== null ? (prev + 1) % testimonials.length : null));
  }, []);

  const goPrev = useCallback(() => {
    setSelectedIndex((prev) => (prev !== null ? (prev - 1 + testimonials.length) % testimonials.length : null));
  }, []);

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
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-5">
          {/* Experience & Education stacked - 2 cols */}
          <div className="md:col-span-2 lg:col-span-2 space-y-3">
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
          <div className="relative md:col-span-2 lg:col-span-2 flex h-[500px] md:h-[600px] lg:h-[900px] w-auto flex-row items-center justify-center overflow-hidden rounded-2xl">
            <Marquee pauseOnHover vertical className="[--duration:25s]">
              {testimonials.slice(0, Math.ceil(testimonials.length / 2)).map((t, i) => (
                <TestimonialCard key={t.name} {...t} onClick={() => openTestimonial(i)} />
              ))}
            </Marquee>
            <Marquee reverse pauseOnHover vertical className="[--duration:20s]">
              {testimonials.slice(Math.ceil(testimonials.length / 2)).map((t, i) => (
                <TestimonialCard key={t.name} {...t} onClick={() => openTestimonial(Math.ceil(testimonials.length / 2) + i)} />
              ))}
            </Marquee>
            <div className="pointer-events-none absolute inset-x-0 top-0 h-1/4 bg-gradient-to-b from-background to-transparent" />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/4 bg-gradient-to-t from-background to-transparent" />
          </div>
        </div>
      </div>

      {/* Modal */}
      {selectedIndex !== null && (
        <TestimonialModal
          testimonial={testimonials[selectedIndex]}
          onClose={closeModal}
          onNext={goNext}
          onPrev={goPrev}
        />
      )}
    </section>
  );
}
