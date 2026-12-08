import { SITE_URL } from "./site";
import type { Text } from "@/i18n/LanguageProvider";

export type ProjectAccent = "blue" | "orange" | "green" | "purple" | "cyan" | "pink" | "amber" | "brand";

/**
 * Todo texto que aparece no site fica nas duas línguas: { pt: "...", en: "..." }.
 * Ao mudar um texto em português, lembre de atualizar o inglês logo abaixo.
 */
export type Project = {
  title: string;
  description: Text;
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

export type ProjectShot = { src: string; alt: Text; caption?: Text };

export type ProjectDetails = {
  /** Usado no link direto: seusite.com/#projeto-<slug> */
  slug: string;
  /** Ex.: "Projeto pessoal", "Projeto em equipe" */
  context: Text;
  /** OBJETIVO: o problema que o projeto resolve. */
  mission: Text;
  /** O QUE EU FIZ: entregas concretas, uma por item. */
  built: Text[];
  /** BOSS FIGHTS: desafios e como foram resolvidos. */
  challenges: { problem: Text; solution: Text }[];
  /** RECOMPENSA: resultado e aprendizados. */
  results: Text[];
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
    description: {
      pt: "Sistema de detecção e registro de placas veiculares em tempo real usando visão computacional. Arquitetura Server-Client com comunicação via gRPC/Protobuf.",
      en: "Real-time license plate detection and logging system built with computer vision. Client-server architecture communicating over gRPC/Protobuf.",
    },
    tags: ["Python", "EasyOCR", "Protobuf", "OpenCV", "gRPC"],
    github: "https://github.com/MariaJuliaFelix/Plate_Detection",
    image: "/projects/plate.png",
    accent: "purple",
    details: {
      slug: "plate-detection",
      context: {
        pt: "Projeto em dupla no estágio · Meu primeiro back-end",
        en: "Internship pair project · My first back-end",
      },
      mission: {
        pt: "Identificar e registrar placas de veículos direto do vídeo de uma câmera, em tempo real, sem ninguém precisando olhar a tela. Cada carro que passa vira um registro com a placa lida, o tipo da placa e o horário.",
        en: "Identify and log vehicle license plates straight from a camera feed, in real time, with no one having to watch the screen. Every car that drives by becomes a record with the plate number, the plate type and the timestamp.",
      },
      built: [
        {
          pt: "Fiz o servidor, e minha colega de estágio Maria Eduarda Oliveira fez o cliente. Testamos juntas e decidimos juntas as bibliotecas do projeto.",
          en: "I built the server, and my internship colleague Maria Eduarda Oliveira built the client. We tested together and chose the project's libraries together.",
        },
        {
          pt: "No servidor: recebo os frames por gRPC, detecto a placa com um modelo YOLO, recorto, leio os caracteres com EasyOCR e valido o tipo da placa.",
          en: "On the server: I receive the frames over gRPC, detect the plate with a YOLO model, crop it, read the characters with EasyOCR and validate the plate type.",
        },
        {
          pt: "O servidor devolve o resultado ao cliente em Protocol Buffers e gera um registro em JSON com caracteres, tipo, horário e o caminho das imagens salvas (frame inteiro e recorte da placa).",
          en: "The server sends the result back to the client as Protocol Buffers and writes a JSON record with the characters, type, timestamp and the paths of the saved images (full frame and plate crop).",
        },
        {
          pt: "O modelo foi treinado com um dataset próprio, coletado e anotado em ângulos e iluminações diferentes.",
          en: "The model was trained on a custom dataset, collected and labeled across different angles and lighting conditions.",
        },
      ],
      challenges: [
        {
          problem: {
            pt: "Escolher a biblioteca de OCR certa para ler as placas.",
            en: "Picking the right OCR library to read the plates.",
          },
          solution: {
            pt: "Testamos o Tesseract e o EasyOCR com as nossas imagens. O EasyOCR se adaptou melhor a este projeto, então ficamos com ele.",
            en: "We tested Tesseract and EasyOCR on our own images. EasyOCR handled this project better, so we went with it.",
          },
        },
        {
          problem: {
            pt: "O OCR erra muito em placas inclinadas, borradas ou com pouca luz.",
            en: "OCR makes a lot of mistakes on tilted, blurry or poorly lit plates.",
          },
          solution: {
            pt: "O OCR roda só no recorte da placa, não no frame inteiro, e o dataset de treino foi montado com ângulos e iluminações variados.",
            en: "OCR runs only on the plate crop, not the whole frame, and the training dataset was built with varied angles and lighting.",
          },
        },
        {
          problem: {
            pt: "Mandar vídeo pela rede sem travar o processamento.",
            en: "Sending video over the network without stalling processing.",
          },
          solution: {
            pt: "Frames comprimidos e serializados em Protobuf via gRPC, bem mais leve que enviar imagens em JSON por REST.",
            en: "Frames are compressed and serialized with Protobuf over gRPC, much lighter than sending images as JSON over REST.",
          },
        },
      ],
      results: [
        {
          pt: "Pipeline completo de visão computacional, do dataset à resposta do servidor.",
          en: "A complete computer vision pipeline, from the dataset to the server response.",
        },
        {
          pt: "Meu primeiro projeto back-end, e a primeira vez trabalhando em dupla do começo ao fim.",
          en: "My first back-end project, and my first time working as a pair from start to finish.",
        },
        {
          pt: "Imagens e registros salvos para conferir depois cada placa lida.",
          en: "Saved images and records make it possible to review every plate that was read.",
        },
      ],
      gallery: [
        {
          src: "/projects/plate.png",
          alt: {
            pt: "Servidor do Plate Detection detectando a placa de um carro, com o log do OCR no terminal",
            en: "Plate Detection server detecting a car's license plate, with the OCR log in the terminal",
          },
          caption: {
            pt: "Servidor rodando: caixa verde na placa detectada e o resultado do OCR no terminal.",
            en: "Server running: green box on the detected plate and the OCR result in the terminal.",
          },
        },
      ],
      video: "",
    },
  },
  {
    title: "Burg Go",
    description: {
      pt: "Aplicação completa de cardápio digital com sistema de pedidos, carrinho de compras, interface responsiva e painel administrativo para o restaurante.",
      en: "Complete digital menu app with ordering, a shopping cart, a responsive interface and an admin panel for the restaurant.",
    },
    tags: ["HTML", "CSS/SASS", "API REST"],
    github: "https://github.com/MariaJuliaFelix/BurgGo",
    site: "https://mariajuliafelix.github.io/BurgGo/",
    image: "/projects/burggo.png",
    accent: "orange",
    details: {
      slug: "burg-go",
      context: { pt: "Projeto pessoal · Front-end", en: "Personal project · Front-end" },
      mission: {
        pt: "Simular a experiência real de pedir um lanche online, do cardápio até acompanhar o pedido, usando só JavaScript puro, sem framework, para dominar de verdade a base do front-end.",
        en: "Recreate the real experience of ordering food online, from the menu to tracking the order, using only vanilla JavaScript with no framework, to truly master front-end fundamentals.",
      },
      built: [
        {
          pt: "Cardápio carregado de uma API REST de lanches, com os produtos montados dinamicamente na tela.",
          en: "Menu loaded from a burger REST API, with products rendered dynamically on the page.",
        },
        {
          pt: "Carrinho, finalização da compra com modais de entrega e pagamento, e acompanhamento do status do pedido.",
          en: "Cart, checkout with delivery and payment modals, and order status tracking.",
        },
        {
          pt: "CSS organizado em SASS com partials, variáveis e mixins, importados por um arquivo principal.",
          en: "CSS organized in SASS with partials, variables and mixins, imported by a main file.",
        },
        {
          pt: "JavaScript dividido em módulos: manipulação do DOM, requisições à API e controle do estado do pedido.",
          en: "JavaScript split into modules: DOM manipulation, API requests and order state management.",
        },
      ],
      challenges: [
        {
          problem: {
            pt: "Manter carrinho, pedido e tela sincronizados sem React ou outro framework.",
            en: "Keeping the cart, the order and the UI in sync without React or any other framework.",
          },
          solution: {
            pt: "Separei o estado do pedido da parte que desenha a tela, então toda mudança passa por um só lugar e a interface é atualizada a partir dele.",
            en: "I separated the order state from the rendering code, so every change goes through a single place and the UI is updated from it.",
          },
        },
        {
          problem: {
            pt: "Os modais e a página quebravam em telas pequenas.",
            en: "The modals and the page broke on small screens.",
          },
          solution: {
            pt: "Refiz o layout responsivo para celular e tablet, incluindo os modais de entrega e pagamento.",
            en: "I rebuilt the responsive layout for phones and tablets, including the delivery and payment modals.",
          },
        },
      ],
      results: [
        {
          pt: "Fluxo de compra completo funcionando no navegador e publicado no GitHub Pages.",
          en: "A complete checkout flow running in the browser and deployed on GitHub Pages.",
        },
        {
          pt: "Base sólida de JavaScript puro, consumo de API e organização de CSS com SASS.",
          en: "A solid foundation in vanilla JavaScript, API consumption and CSS organization with SASS.",
        },
      ],
      gallery: [
        {
          src: "/projects/cases/burggo-pagamento.jpg",
          alt: { pt: "Modal de pagamento do Burg Go no computador", en: "Burg Go payment modal on desktop" },
          caption: { pt: "Finalização do pedido: modal de pagamento.", en: "Checkout: payment modal." },
        },
        {
          src: "/projects/cases/burggo-tablet.jpg",
          alt: { pt: "Página inicial do Burg Go no tablet", en: "Burg Go home page on a tablet" },
          caption: { pt: "Versão para tablet.", en: "Tablet version." },
        },
        {
          src: "/projects/cases/burggo-celular.jpg",
          alt: { pt: "Cardápio do Burg Go no celular", en: "Burg Go menu on a phone" },
          caption: { pt: "Cardápio no celular.", en: "Menu on a phone." },
        },
        {
          src: "/projects/cases/burggo-entrega.jpg",
          alt: { pt: "Modal de entrega do Burg Go no celular", en: "Burg Go delivery modal on a phone" },
          caption: { pt: "Modal de entrega no celular.", en: "Delivery modal on a phone." },
        },
      ],
      video: "",
    },
  },
  {
    title: "Partida",
    description: {
      pt: "Landing page de um app gamificado para aprender placas de trânsito e passar na prova teórica do Detran, com seção de parcerias para autoescolas. Responsiva, acessível e com SEO/Open Graph.",
      en: "Landing page for a gamified app that teaches traffic signs to help people pass Brazil's written driving test, with a partnership section for driving schools. Responsive, accessible and with SEO/Open Graph.",
    },
    tags: ["YOLO", "Next.js", "React", "TypeScript", "TailwindCSS"],
    github: "https://github.com/MariaJuliaFelix/Partida",
    site: "https://partida-ten.vercel.app",
    image: "/projects/partida.png",
    accent: "amber",
    details: {
      slug: "partida",
      context: {
        pt: "Projeto da faculdade (Projetos Ágeis) · IA + Front-end",
        en: "University project (Agile Projects course) · AI + Front-end",
      },
      mission: {
        pt: "Na matéria de Projetos Ágeis, criamos o Partida com base no desafio de uma empresa: um app que ensina placas de trânsito jogando, para quem vai fazer a prova teórica do Detran. O app reconhece placas com inteligência artificial, e a landing page apresenta o produto para alunos e autoescolas.",
        en: "In our Agile Projects course, we built Partida around a company's challenge: an app that teaches traffic signs through play, for people preparing for Brazil's written driving test. The app recognizes signs with AI, and the landing page presents the product to students and driving schools.",
      },
      built: [
        {
          pt: "Criei o dataset de placas de trânsito e marquei as imagens no Yolo_mark.",
          en: "I built the traffic sign dataset and labeled the images in Yolo_mark.",
        },
        {
          pt: "Treinei e testei o modelo YOLO de detecção de placas.",
          en: "I trained and tested the YOLO model that detects the signs.",
        },
        {
          pt: "Converti o modelo para rodar no celular, no app iOS que estávamos desenvolvendo na época.",
          en: "I converted the model to run on mobile, in the iOS app we were building at the time.",
        },
        {
          pt: "Junto com a Cecilia Gloneki, fiz a landing page com 8 seções (hero com mock do app, problema, solução, passo a passo, diferenciais, depoimentos, área para autoescolas e chamada final) em Next.js 16, React 19, TypeScript e Tailwind CSS.",
          en: "Together with Cecilia Gloneki, I built the landing page with 8 sections (hero with an app mockup, problem, solution, step by step, highlights, testimonials, driving school area and final call to action) in Next.js 16, React 19, TypeScript and Tailwind CSS.",
        },
        {
          pt: "Componentes reutilizáveis e tipados, metadados de SEO e Open Graph, e next/font e next/image para carregar rápido.",
          en: "Reusable, typed components, SEO and Open Graph metadata, and next/font and next/image for fast loading.",
        },
      ],
      challenges: [
        {
          problem: {
            pt: "Não havia um dataset pronto das placas que o app precisava reconhecer.",
            en: "There was no ready-made dataset of the signs the app needed to recognize.",
          },
          solution: {
            pt: "Montei o dataset do zero e anotei cada imagem no Yolo_mark antes de treinar o modelo.",
            en: "I built the dataset from scratch and labeled every image in Yolo_mark before training the model.",
          },
        },
        {
          problem: {
            pt: "Um modelo treinado no computador não roda direto num app de celular.",
            en: "A model trained on a computer doesn't run as-is inside a phone app.",
          },
          solution: {
            pt: "Depois de treinar e testar, converti o modelo para o formato do app iOS.",
            en: "After training and testing it, I converted the model to the iOS app's format.",
          },
        },
        {
          problem: {
            pt: "O menu mobile da landing page precisa funcionar para quem usa leitor de tela ou teclado.",
            en: "The landing page's mobile menu has to work for screen reader and keyboard users.",
          },
          solution: {
            pt: "Menu com aria-expanded e aria-label, que fecha sozinho ao escolher uma seção.",
            en: "A menu with aria-expanded and aria-label that closes on its own when a section is chosen.",
          },
        },
      ],
      results: [
        {
          pt: "Pipeline completo de IA feito por mim: dataset, anotação, treino, testes e conversão para iOS.",
          en: "A full AI pipeline I built myself: dataset, labeling, training, testing and conversion for iOS.",
        },
        {
          pt: "Landing page publicada na Vercel, responsiva no celular, no tablet e no computador.",
          en: "Landing page deployed on Vercel, responsive on phones, tablets and desktops.",
        },
        {
          pt: "Os números e depoimentos da landing page são fictícios: servem para ilustrar o design.",
          en: "The numbers and testimonials on the landing page are fictional: they illustrate the design.",
        },
      ],
      gallery: [
        {
          src: "/projects/cases/partida-hero.jpg",
          alt: { pt: "Topo da landing page da Partida no computador", en: "Top of the Partida landing page on desktop" },
          caption: { pt: "Hero com a chamada principal e o mock do app.", en: "Hero with the main headline and the app mockup." },
        },
        {
          src: "/projects/cases/partida-autoescolas.jpg",
          alt: { pt: "Seção para autoescolas da Partida", en: "Partida's driving school section" },
          caption: {
            pt: "Seção para autoescolas, com painel de acompanhamento da turma.",
            en: "Driving school section, with a dashboard to track the class.",
          },
        },
        {
          src: "/projects/cases/partida-celular.jpg",
          alt: { pt: "Seção Como funciona da Partida no celular", en: "Partida's How it works section on a phone" },
          caption: { pt: "\"Como funciona\" no celular.", en: "\"How it works\" on a phone." },
        },
      ],
      video: "",
    },
  },
  {
    title: "Portfólio",
    description: {
      pt: "Este site! Portfólio pessoal com animações, tema claro/escuro e formulário de contato que envia e-mail por uma API Route do Next.js.",
      en: "This website! Personal portfolio with animations, light/dark theme, Portuguese and English versions, and a contact form that sends email through a Next.js API Route.",
    },
    tags: ["Next.js", "TypeScript", "TailwindCSS", "Motion"],
    github: "https://github.com/MariaJuliaFelix/Portifolio",
    site: SITE_URL,
    image: "/projects/portifolio.png",
    accent: "brand",
    details: {
      slug: "portfolio",
      context: { pt: "Projeto pessoal · Front-end", en: "Personal project · Front-end" },
      mission: {
        pt: "Criar um portfólio que não parecesse template: que mostrasse quem eu sou (games e visão computacional), apresentasse meus projetos com detalhes e facilitasse o contato de recrutadores.",
        en: "Build a portfolio that didn't look like a template: one that shows who I am (games and computer vision), presents my projects in detail and makes it easy for recruiters to reach me.",
      },
      built: [
        {
          pt: "Next.js 14, TypeScript, Tailwind CSS e Motion para as animações, com tema claro e escuro.",
          en: "Next.js 14, TypeScript, Tailwind CSS and Motion for animations, with light and dark themes.",
        },
        {
          pt: "Projetos como fases de um jogo: moldura de HUD, caixa de detecção no estilo YOLO, fase bloqueada e este modal de detalhes.",
          en: "Projects as video game levels: HUD frame, YOLO-style detection box, a locked level and this details modal.",
        },
        {
          pt: "Sistema de conquistas que destrava enquanto a pessoa explora o site (tem até código secreto).",
          en: "An achievement system that unlocks as visitors explore the site (there's even a secret code).",
        },
        {
          pt: "Formulário de contato que envia e-mail por uma API Route do Next.js com Nodemailer, e currículo em PT e EN.",
          en: "Contact form that sends email through a Next.js API Route with Nodemailer, plus a resume in Portuguese and English.",
        },
        {
          pt: "Site inteiro em português e inglês, com a escolha de idioma salva para a próxima visita.",
          en: "The whole site in Portuguese and English, with the language choice saved for the next visit.",
        },
        {
          pt: "Tema de fim de ano automático em dezembro, com neve em pixel art, pisca-pisca e fogos.",
          en: "Automatic holiday theme in December, with pixel art snow, string lights and fireworks.",
        },
      ],
      challenges: [
        {
          problem: { pt: "Muita animação pode pesar ou incomodar.", en: "Lots of animation can feel heavy or distracting." },
          solution: {
            pt: "Tudo respeita o prefers-reduced-motion: quem pede menos movimento no sistema vê o site sem as animações.",
            en: "Everything respects prefers-reduced-motion: people who ask their system for less motion see the site without animations.",
          },
        },
        {
          problem: {
            pt: "Enviar e-mail sem expor senha e sem virar alvo de spam.",
            en: "Sending email without exposing passwords or becoming a spam target.",
          },
          solution: {
            pt: "As credenciais ficam só no servidor (API Route). Os campos são validados e escapados, e um campo invisível (honeypot) barra bots.",
            en: "Credentials stay on the server only (API Route). Fields are validated and escaped, and an invisible field (honeypot) blocks bots.",
          },
        },
      ],
      results: [
        {
          pt: "Site publicado na Vercel e responsivo do celular ao computador.",
          en: "Site deployed on Vercel and responsive from phone to desktop.",
        },
        {
          pt: "Um lugar para mostrar não só o resultado, mas como cada projeto foi feito.",
          en: "A place to show not just the result, but how each project was built.",
        },
      ],
      gallery: [
        {
          src: "/projects/cases/portfolio-inicio.jpg",
          alt: { pt: "Início do portfólio no computador", en: "Portfolio home on desktop" },
          caption: { pt: "Início do site.", en: "Home section." },
        },
        {
          src: "/projects/cases/portfolio-projetos.jpg",
          alt: { pt: "Seção de projetos do portfólio com os cards de fases", en: "Portfolio projects section with the level cards" },
          caption: { pt: "Projetos como fases de jogo.", en: "Projects as game levels." },
        },
        {
          src: "/projects/cases/portfolio-celular.jpg",
          alt: { pt: "Portfólio aberto no celular", en: "Portfolio on a phone" },
          caption: { pt: "Versão para celular.", en: "Mobile version." },
        },
      ],
      video: "",
    },
  },
];

export type LockedProject = {
  /** Nome que aparece no cartucho. Use "???" para manter segredo. */
  title: string;
  /** Dica curta do que vem por aí. */
  hint: Text;
  /** Tecnologias já reveladas (opcional). */
  tags?: Text[];
};

/** Projeto em desenvolvimento: aparece como uma fase bloqueada. Remova (null) quando não houver. */
export const lockedProject: LockedProject | null = {
  title: "???",
  hint: {
    pt: "Projeto em desenvolvimento. Esta fase ainda não foi desbloqueada.",
    en: "Project in development. This level hasn't been unlocked yet.",
  },
  tags: [
    { pt: "IA", en: "AI" },
    { pt: "???", en: "???" },
  ],
};
