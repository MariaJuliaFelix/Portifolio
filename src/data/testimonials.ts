export type Testimonial = {
  name: string;
  /** Relação com a Maria (ex.: "Líder de equipe"). */
  relation: string;
  /** Empresa ou instituição (opcional). */
  organization?: string;
  /** Foto (opcional). Sem foto, aparecem as iniciais do nome. */
  image?: string;
  /** Perfil no LinkedIn (opcional). */
  linkedin?: string;
  text: string;
};

export const testimonials: Testimonial[] = [
  {
    name: "Iara Leodoro",
    relation: "Gestora de IA",
    organization: "Fulltime Gestora de Dados",
    image: "/testimonials/yara.png",
    linkedin: "https://www.linkedin.com/in/iara-leodoro/",
    text: "Tive a oportunidade de trabalhar no mesmo time que a Maria Júlia durante um ano e pude acompanhar de perto seu desenvolvimento profissional. Desde o início, ela sempre se destacou pela eficiência, proatividade e comprometimento com suas atividades, sempre demonstrava iniciativa e frequentemente buscava ir além das demandas propostas. Também sempre teve uma postura muito dedicada ao aprendizado, realizando cursos relacionados à sua área de atuação e a outros temas de seu interesse, demonstrando curiosidade e vontade constante de se desenvolver. Foi muito gratificante acompanhar sua evolução profissional e certamente a considero uma pessoa dedicada, responsável e com grande potencial para seguir crescendo em sua carreira.",
  },
  {
    name: "Bruna Pelloso",
    relation: "Colega de equipe",
    organization: "Fulltime Gestora de Dados",
    image: "/testimonials/bruna.png",
    linkedin: "https://www.linkedin.com/in/bruna-pelloso/",
    text: "Trabalhar com a Maria Júlia foi uma experiência muito positiva. Ela é muito dedicada, organizada e está sempre buscando aprender e entender melhor as coisas antes de colocá-las em prática. Acho muito interessante a forma como registra seus aprendizados e transforma esse conhecimento em projetos bem pensados, alguns bastante complexos e com grande utilidade. É uma pessoa que admiro pela dedicação e pela constante vontade de evoluir.",
  },
  {
    name: "Larissa Freitas",
    relation: "Líder de equipe",
    organization: "Fulltime Gestora de Dados",
    image: "/testimonials/larissa.png",
    linkedin: "https://www.linkedin.com/in/larissa-freitas-da-silva/",
    text: "Ela é uma datalabeler ótima, eu amava passar essa demanda pra ela. Ela também incentivou outras pessoas a serem datalabelers, que foram treinadas e aprenderam sobre visão computacional. Mas o sonho dela mesmo era ser FrontEnd e depois de um tempo trabalhando no setor de Inteligência de Dados ela conseguiu realizar o sonho por mérito. É uma colega de trabalho excepcional, talentosa e criativa, além de ser muito inteligente e uma pessoa querida!",
  },
  {
    name: "Poliana Petrel",
    relation: "Professora de inglês",
    organization: "CCI — Centro de Comunicação Inglesa",
    image: "/testimonials/poliana.png",
    linkedin: "https://www.linkedin.com/in/poliana-petrel-b7093218a/",
    text: "Maria Júlia é inteligente, dedicada e determinada, e demonstra empenho constante em suas atividades, buscando sempre alcançar seus objetivos. Menina de bom coração, é comunicativa, carinhosa, delicada e mantém uma relação de cooperação e respeito com todos que a cercam. Está sempre disposta a aprender e enfrentar novos desafios.",
  },
  {
    name: "Duda Oliveira",
    relation: "Colega de projetos",
    text: "Foi muito bom ter a oportunidade de trabalhar com a Maju, desenvolver projetos juntas e compartilhar conhecimentos ao longo dessa jornada. Além de construir soluções e enfrentar desafios, foi uma experiência de muito aprendizado, troca de ideias e crescimento profissional. Sou muito grata pela parceria! 🥰",
  },
];
