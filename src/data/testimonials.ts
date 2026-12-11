import type { Text } from "@/i18n/LanguageProvider";

/**
 * Depoimentos: `text.pt` é o original; `text.en` é a tradução
 * (no site em inglês aparece o aviso "Translated from Portuguese").
 */
export type Testimonial = {
  name: string;
  /** Relação com a Maria (ex.: "Líder de equipe"). */
  relation: Text;
  /** Empresa ou instituição (opcional). */
  organization?: string;
  /** Foto (opcional). Sem foto, aparecem as iniciais do nome. */
  image?: string;
  /** Perfil no LinkedIn (opcional). */
  linkedin?: string;
  text: Text;
};

export const testimonials: Testimonial[] = [
  {
    name: "Iara Leodoro",
    relation: { pt: "Gestora de IA", en: "AI Manager" },
    organization: "Fulltime Gestora de Dados",
    image: "/testimonials/yara.png",
    linkedin: "https://www.linkedin.com/in/iara-leodoro/",
    text: {
      pt: "Tive a oportunidade de trabalhar no mesmo time que a Maria Júlia durante um ano e pude acompanhar de perto seu desenvolvimento profissional. Desde o início, ela sempre se destacou pela eficiência, proatividade e comprometimento com suas atividades, sempre demonstrava iniciativa e frequentemente buscava ir além das demandas propostas. Também sempre teve uma postura muito dedicada ao aprendizado, realizando cursos relacionados à sua área de atuação e a outros temas de seu interesse, demonstrando curiosidade e vontade constante de se desenvolver. Foi muito gratificante acompanhar sua evolução profissional e certamente a considero uma pessoa dedicada, responsável e com grande potencial para seguir crescendo em sua carreira.",
      en: "I had the opportunity to work on the same team as Maria Júlia for a year and closely followed her professional growth. From the start, she always stood out for her efficiency, proactivity and commitment to her work; she consistently showed initiative and often went beyond what was asked. She has also always been deeply dedicated to learning, taking courses related to her field and to other topics that interest her, showing curiosity and a constant drive to grow. It was very rewarding to watch her professional development, and I certainly consider her a dedicated, responsible person with great potential to keep growing in her career.",
    },
  },
  {
    name: "Bruna Pelloso",
    relation: { pt: "Colega de equipe", en: "Teammate" },
    organization: "Fulltime Gestora de Dados",
    image: "/testimonials/bruna.png",
    linkedin: "https://www.linkedin.com/in/bruna-pelloso/",
    text: {
      pt: "Trabalhar com a Maria Júlia foi uma experiência muito positiva. Ela é muito dedicada, organizada e está sempre buscando aprender e entender melhor as coisas antes de colocá-las em prática. Acho muito interessante a forma como registra seus aprendizados e transforma esse conhecimento em projetos bem pensados, alguns bastante complexos e com grande utilidade. É uma pessoa que admiro pela dedicação e pela constante vontade de evoluir.",
      en: "Working with Maria Júlia was a very positive experience. She is very dedicated, organized and always looking to learn and understand things better before putting them into practice. I find it really interesting how she documents what she learns and turns that knowledge into well-thought-out projects, some of them quite complex and very useful. She is someone I admire for her dedication and her constant desire to improve.",
    },
  },
  {
    name: "Larissa Freitas",
    relation: { pt: "Líder de equipe", en: "Team Lead" },
    organization: "Fulltime Gestora de Dados",
    image: "/testimonials/larissa.png",
    linkedin: "https://www.linkedin.com/in/larissa-freitas-da-silva/",
    text: {
      pt: "Ela é uma datalabeler ótima, eu amava passar essa demanda pra ela. Ela também incentivou outras pessoas a serem datalabelers, que foram treinadas e aprenderam sobre visão computacional. Mas o sonho dela mesmo era ser FrontEnd e depois de um tempo trabalhando no setor de Inteligência de Dados ela conseguiu realizar o sonho por mérito. É uma colega de trabalho excepcional, talentosa e criativa, além de ser muito inteligente e uma pessoa querida!",
      en: "She is a great data labeler; I loved handing that work over to her. She also encouraged other people to become data labelers, who were trained and learned about computer vision. But her real dream was to be a front-end developer, and after some time working in the Data Intelligence team she made that dream come true on her own merit. She is an exceptional coworker, talented and creative, besides being very smart and a lovely person!",
    },
  },
  {
    name: "Poliana Petrel",
    relation: { pt: "Professora de inglês", en: "English Teacher" },
    organization: "CCI — Centro de Comunicação Inglesa",
    image: "/testimonials/poliana.png",
    linkedin: "https://www.linkedin.com/in/poliana-petrel-b7093218a/",
    text: {
      pt: "Maria Júlia é inteligente, dedicada e determinada, e demonstra empenho constante em suas atividades, buscando sempre alcançar seus objetivos. Menina de bom coração, é comunicativa, carinhosa, delicada e mantém uma relação de cooperação e respeito com todos que a cercam. Está sempre disposta a aprender e enfrentar novos desafios.",
      en: "Maria Júlia is intelligent, dedicated and determined, and she shows constant commitment to her work, always striving to reach her goals. Kind-hearted, she is communicative, caring and gentle, and keeps a relationship of cooperation and respect with everyone around her. She is always willing to learn and take on new challenges.",
    },
  },
  {
    name: "Duda Oliveira",
    relation: { pt: "Colega de projetos", en: "Project partner" },
    image: "/testimonials/duda.png",
    linkedin: "https://www.linkedin.com/in/maria-eduarda-oliveira-a2696720a/",
    text: {
      pt: "Foi muito bom ter a oportunidade de trabalhar com a Maju, desenvolver projetos juntas e compartilhar conhecimentos ao longo dessa jornada. Além de construir soluções e enfrentar desafios, foi uma experiência de muito aprendizado, troca de ideias e crescimento profissional. Sou muito grata pela parceria! 🥰",
      en: "It was great to have the chance to work with Maju, build projects together and share knowledge along the way. Beyond building solutions and tackling challenges, it was an experience full of learning, exchanging ideas and professional growth. I'm very grateful for the partnership! 🥰",
    },
  },
];
