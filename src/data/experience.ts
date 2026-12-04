import type { Text } from "@/i18n/LanguageProvider";

/** Textos nas duas línguas: { pt: "...", en: "..." }. */
export type Experience = {
  period: Text;
  title: Text;
  company: string;
  description: Text;
};

export type Education = {
  period: Text;
  title: Text;
  institution: Text;
};

export const experiences: Experience[] = [
  {
    period: { pt: "Jan 2026 - Presente", en: "Jan 2026 - Present" },
    title: { pt: "Trainee Desenvolvimento Full-Stack | IA", en: "Full-Stack Development Trainee | AI" },
    company: "Fulltime Gestora de Dados",
    description: {
      pt: "Interfaces responsivas, APIs, integração com Git/GitHub, desenvolvimento de Agentes de IA e Chatbots com IA Generativa.",
      en: "Responsive interfaces, APIs, Git/GitHub workflows, and development of AI agents and chatbots with generative AI.",
    },
  },
  {
    period: { pt: "Abr 2024 - Dez 2025", en: "Apr 2024 - Dec 2025" },
    title: { pt: "Estagiária de Desenvolvimento | IA", en: "Development Intern | AI" },
    company: "Fulltime Gestora de Dados",
    description: {
      pt: "Sistemas com IA para reconhecimento de objetos, curadoria de datasets, treinamento de modelos e redes neurais.",
      en: "AI systems for object recognition, dataset curation, and training of models and neural networks.",
    },
  },
];

export const education: Education[] = [
  {
    period: { pt: "2026 - 2029", en: "2026 - 2029" },
    title: { pt: "Bacharelado em Ciência da Computação", en: "Bachelor's in Computer Science" },
    institution: { pt: "UNIMAR — Marília/SP", en: "UNIMAR — Marília/SP, Brazil" },
  },
  {
    period: { pt: "Jul 2026", en: "Jul 2026" },
    title: { pt: "Espanhol Básico", en: "Basic Spanish" },
    institution: { pt: "CCI — Centro de Comunicação Inglesa — Garça/SP", en: "CCI — Centro de Comunicação Inglesa — Garça/SP, Brazil" },
  },
  {
    period: { pt: "2024 - Jun 2025", en: "2024 - Jun 2025" },
    title: { pt: "Técnico em Informática", en: "IT Technician (vocational high school)" },
    institution: { pt: "ETEC Monsenhor Antônio Magliano — Garça/SP", en: "ETEC Monsenhor Antônio Magliano — Garça/SP, Brazil" },
  },
  {
    period: { pt: "2023 - Dez 2025", en: "2023 - Dec 2025" },
    title: { pt: "Técnico em Desenvolvimento de Sistemas", en: "Systems Development Technician (vocational high school)" },
    institution: { pt: "ETEC Monsenhor Antônio Magliano — Garça/SP", en: "ETEC Monsenhor Antônio Magliano — Garça/SP, Brazil" },
  },
  {
    period: { pt: "2020 - Dez 2025", en: "2020 - Dec 2025" },
    title: { pt: "Inglês Avançado (C1)", en: "Advanced English (C1)" },
    institution: { pt: "CCI — Centro de Comunicação Inglesa — Garça/SP", en: "CCI — Centro de Comunicação Inglesa — Garça/SP, Brazil" },
  },
];
