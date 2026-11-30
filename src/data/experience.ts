export type Experience = {
  period: string;
  title: string;
  company: string;
  description: string;
};

export type Education = {
  period: string;
  title: string;
  institution: string;
};

export const experiences: Experience[] = [
  {
    period: "Jan 2026 - Presente",
    title: "Trainee Desenvolvimento Full-Stack | IA",
    company: "Fulltime Gestora de Dados",
    description:
      "Interfaces responsivas, APIs, integração com Git/GitHub, desenvolvimento de Agentes de IA e Chatbots com IA Generativa.",
  },
  {
    period: "Abr 2024 - Dez 2025",
    title: "Estagiária de Desenvolvimento | IA",
    company: "Fulltime Gestora de Dados",
    description:
      "Sistemas com IA para reconhecimento de objetos, curadoria de datasets, treinamento de modelos e redes neurais.",
  },
];

export const education: Education[] = [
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
