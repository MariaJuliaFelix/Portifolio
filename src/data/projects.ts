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
  /** Detalhes que aparecem no modal ao clicar no card. */
  details: ProjectDetails;
};

export type ProjectShot = { src: string; alt: string; caption?: string };

export type ProjectDetails = {
  /** Usado no link direto: seusite.com/#projeto-<slug> */
  slug: string;
  /** Ex.: "Projeto pessoal", "Projeto em equipe" */
  context: string;
  /** OBJETIVO: o problema que o projeto resolve. */
  mission: string;
  /** O QUE EU FIZ: entregas concretas, uma por item. */
  built: string[];
  /** BOSS FIGHTS: desafios e como foram resolvidos. */
  challenges: { problem: string; solution: string }[];
  /** RECOMPENSA: resultado e aprendizados. */
  results: string[];
  /** Prints da galeria (a primeira aparece grande). */
  gallery: ProjectShot[];
  /**
   * Vídeo curto explicando o projeto (opcional; sem vídeo, a área some).
   * Aceita link do YouTube, do Vimeo, do Loom ou um arquivo .mp4 em /public (ex.: "/videos/burggo.mp4").
   */
  video?: string;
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
    details: {
      slug: "plate-detection",
      context: "Projeto em equipe · Visão computacional",
      mission:
        "Identificar e registrar placas de veículos direto do vídeo de uma câmera, em tempo real, sem ninguém precisando olhar a tela. Cada carro que passa vira um registro com a placa lida, o tipo da placa e o horário.",
      built: [
        "Treino de um modelo YOLO para encontrar placas, com um dataset próprio coletado e anotado em ângulos e iluminações diferentes.",
        "Arquitetura cliente-servidor com gRPC: o cliente captura os frames da câmera (ou de um stream RTSP) e envia compactados em Protocol Buffers.",
        "No servidor, a placa é detectada, recortada e lida com EasyOCR, e o tipo de placa é validado.",
        "Cada leitura gera um registro em JSON com caracteres, tipo, horário e o caminho das imagens salvas (frame inteiro e recorte da placa).",
      ],
      challenges: [
        {
          problem: "O OCR erra muito em placas inclinadas, borradas ou com pouca luz.",
          solution:
            "O OCR roda só no recorte da placa, não no frame inteiro, e o dataset de treino foi montado com ângulos e iluminações variados.",
        },
        {
          problem: "Mandar vídeo pela rede sem travar o processamento.",
          solution: "Frames comprimidos e serializados em Protobuf via gRPC, bem mais leve que enviar imagens em JSON por REST.",
        },
      ],
      results: [
        "Pipeline completo de visão computacional, do dataset à resposta do servidor.",
        "A detecção do modelo leva cerca de 20 ms por frame (medido no terminal do servidor).",
        "Imagens e registros salvos para conferir depois cada placa lida.",
      ],
      gallery: [
        {
          src: "/projects/plate.png",
          alt: "Servidor do Plate Detection detectando a placa de um carro, com o log do OCR no terminal",
          caption: "Servidor rodando: caixa verde na placa detectada e o resultado do OCR no terminal.",
        },
      ],
      video: "",
    },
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
    details: {
      slug: "burg-go",
      context: "Projeto pessoal · Front-end",
      mission:
        "Simular a experiência real de pedir um lanche online, do cardápio até acompanhar o pedido, usando só JavaScript puro, sem framework, para dominar de verdade a base do front-end.",
      built: [
        "Cardápio carregado de uma API REST de lanches, com os produtos montados dinamicamente na tela.",
        "Carrinho, finalização da compra com modais de entrega e pagamento, e acompanhamento do status do pedido.",
        "CSS organizado em SASS com partials, variáveis e mixins, importados por um arquivo principal.",
        "JavaScript dividido em módulos: manipulação do DOM, requisições à API e controle do estado do pedido.",
      ],
      challenges: [
        {
          problem: "Manter carrinho, pedido e tela sincronizados sem React ou outro framework.",
          solution: "Separei o estado do pedido da parte que desenha a tela, então toda mudança passa por um só lugar e a interface é atualizada a partir dele.",
        },
        {
          problem: "Os modais e a página quebravam em telas pequenas.",
          solution: "Refiz o layout responsivo para celular e tablet, incluindo os modais de entrega e pagamento.",
        },
      ],
      results: [
        "Fluxo de compra completo funcionando no navegador e publicado no GitHub Pages.",
        "Base sólida de JavaScript puro, consumo de API e organização de CSS com SASS.",
      ],
      gallery: [
        { src: "/projects/cases/burggo-pagamento.jpg", alt: "Modal de pagamento do Burg Go no computador", caption: "Finalização do pedido: modal de pagamento." },
        { src: "/projects/cases/burggo-tablet.jpg", alt: "Página inicial do Burg Go no tablet", caption: "Versão para tablet." },
        { src: "/projects/cases/burggo-celular.jpg", alt: "Cardápio do Burg Go no celular", caption: "Cardápio no celular." },
        { src: "/projects/cases/burggo-entrega.jpg", alt: "Modal de entrega do Burg Go no celular", caption: "Modal de entrega no celular." },
      ],
      video: "",
    },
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
    details: {
      slug: "partida",
      context: "Projeto conceitual · Front-end",
      mission:
        "Muita gente reprova na prova teórica do Detran por decorar as placas sem entender. A Partida é a landing page de um app que ensina placas jogando, e ela precisa convencer dois públicos: quem vai tirar a carteira e as autoescolas que podem virar parceiras.",
      built: [
        "Landing page com 8 seções: hero com mock do app, problema, solução, passo a passo, diferenciais, depoimentos, área para autoescolas e chamada final.",
        "Next.js 16 com App Router e Server Components, React 19, TypeScript e Tailwind CSS.",
        "Componentes reutilizáveis e tipados (InfoCard e InfoCardHorizontal) para não repetir layout entre as seções.",
        "Metadados de SEO e Open Graph, com next/font e next/image para carregar rápido.",
      ],
      challenges: [
        {
          problem: "O menu mobile precisa funcionar para quem usa leitor de tela ou teclado.",
          solution: "Menu com aria-expanded e aria-label, que fecha sozinho ao escolher uma seção.",
        },
        {
          problem: "Com o header fixo, os links de âncora escondiam o título da seção.",
          solution: "Rolagem suave com compensação da altura do header, então cada seção para no lugar certo.",
        },
      ],
      results: [
        "Página publicada na Vercel, responsiva no celular, no tablet e no computador.",
        "Os números e depoimentos da página são fictícios: o foco do projeto é design, copy e código.",
      ],
      gallery: [
        { src: "/projects/cases/partida-hero.jpg", alt: "Topo da landing page da Partida no computador", caption: "Hero com a chamada principal e o mock do app." },
        { src: "/projects/cases/partida-autoescolas.jpg", alt: "Seção para autoescolas da Partida", caption: "Seção para autoescolas, com painel de acompanhamento da turma." },
        { src: "/projects/cases/partida-celular.jpg", alt: "Seção Como funciona da Partida no celular", caption: "\"Como funciona\" no celular." },
      ],
      video: "",
    },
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
    details: {
      slug: "portfolio",
      context: "Projeto pessoal · Front-end",
      mission:
        "Criar um portfólio que não parecesse template: que mostrasse quem eu sou (games e visão computacional), apresentasse meus projetos com detalhes e facilitasse o contato de recrutadores.",
      built: [
        "Next.js 14, TypeScript, Tailwind CSS e Motion para as animações, com tema claro e escuro.",
        "Projetos como fases de um jogo: moldura de HUD, caixa de detecção no estilo YOLO, fase bloqueada e este modal de detalhes.",
        "Sistema de conquistas que destrava enquanto a pessoa explora o site (tem até código secreto).",
        "Formulário de contato que envia e-mail por uma API Route do Next.js com Nodemailer, e currículo em PT e EN.",
        "Tema de fim de ano automático em dezembro, com neve em pixel art, pisca-pisca e fogos.",
      ],
      challenges: [
        {
          problem: "Muita animação pode pesar ou incomodar.",
          solution: "Tudo respeita o prefers-reduced-motion: quem pede menos movimento no sistema vê o site sem as animações.",
        },
        {
          problem: "Enviar e-mail sem expor senha e sem virar alvo de spam.",
          solution:
            "As credenciais ficam só no servidor (API Route). Os campos são validados e escapados, e um campo invisível (honeypot) barra bots.",
        },
      ],
      results: [
        "Site publicado na Vercel e responsivo do celular ao computador.",
        "Um lugar para mostrar não só o resultado, mas como cada projeto foi feito.",
      ],
      gallery: [
        { src: "/projects/cases/portfolio-inicio.jpg", alt: "Início do portfólio no computador", caption: "Início do site." },
        { src: "/projects/cases/portfolio-projetos.jpg", alt: "Seção de projetos do portfólio com os cards de fases", caption: "Projetos como fases de jogo." },
        { src: "/projects/cases/portfolio-celular.jpg", alt: "Portfólio aberto no celular", caption: "Versão para celular." },
      ],
      video: "",
    },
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
