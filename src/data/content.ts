/**
 * Todo o conteúdo do site em um só lugar.
 * Textos, dados de contato, horários e equipamentos foram migrados do site
 * anterior (componentes Next.js e banco de dados SQLite).
 */

export const WHATSAPP_NUMBER = "553599968446";
export const PHONE_DISPLAY = "(35) 9996-8446";
export const ADDRESS = "R. André Mota, 123 - Copacabana, Passa Quatro - MG";
export const MAP_EMBED =
  "https://maps.google.com/maps?q=Rua%20Andr%C3%A9%20Mota%2C%20123%20-%20Copacabana%2C%20Passa%20Quatro%20-%20MG&t=&z=16&ie=UTF8&iwloc=&output=embed";
export const MAP_LINK =
  "https://www.google.com/maps/search/?api=1&query=Rua%20Andr%C3%A9%20Mota%2C%20123%20-%20Copacabana%2C%20Passa%20Quatro%20-%20MG";
export const INSTAGRAM_ACADEMIA = { handle: "@teamcampos_muaythai", url: "https://www.instagram.com/teamcampos_muaythai/" };
export const INSTAGRAM_TREINADOR = { handle: "@guithaicampos", url: "https://www.instagram.com/guithaicampos/" };
export const ATENDIMENTO = "Segunda à Sexta: 07h - 22h | Sábado: 09h - 13h";

export const SLOGAN =
  "Centro de treinamento especializado em Muay Thai tradicional. Foco em disciplina, condicionamento de alto rendimento e autodefesa sob a liderança do treinador Guilherme Campos.";

/* ---------------------------------------------------------------- Imagens */

export interface Photo {
  /** nome base dos arquivos em /public/img */
  name: string;
  widths: number[];
  /** dimensões da maior versão (evita layout shift) */
  w: number;
  h: number;
  alt: string;
}

export const PHOTOS = {
  hero: { name: "hero", widths: [960, 1672], w: 1672, h: 941, alt: "Atleta da Team Campos em guarda com luvas oficiais da equipe" },
  treinador: { name: "treinador", widths: [720, 1254], w: 1254, h: 1254, alt: "Treinador Guilherme Campos" },
  logo: { name: "logo", widths: [96, 256, 640], w: 640, h: 788, alt: "Brasão Team Campos" },
  gui1: { name: "gui1", widths: [612], w: 612, h: 408, alt: "Guilherme Campos em guarda" },
  thai1: { name: "thai1", widths: [960, 1800], w: 1800, h: 1350, alt: "Treinamento intensivo na Tailândia" },
  thai2: { name: "thai2", widths: [640, 1125], w: 1125, h: 1186, alt: "Luta profissional e vivência cultural tailandesa" },
  eua1: { name: "eua1", widths: [535], w: 535, h: 534, alt: "Título de campeão do Cage Wars nos EUA" },
  eua2: { name: "eua2", widths: [640, 1125], w: 1125, h: 794, alt: "Sessão de treino técnico de alto rendimento" },
  eua3: { name: "eua3", widths: [640, 1125], w: 1125, h: 707, alt: "Parceria e aprendizado internacional" },
  cesar: { name: "cesar", widths: [640, 1170], w: 1170, h: 1207, alt: "Seminário com César Almeida" },
  kong: { name: "kong", widths: [640, 1170], w: 1170, h: 1549, alt: "Seminário com Guilherme Par \"Kong\"" },
  buakaw: { name: "buakaw", widths: [640, 1170], w: 1170, h: 1431, alt: "Seminário com Buakaw \"Dark Nerd\"" },
  equipe1: { name: "equipe1", widths: [640, 1170], w: 1170, h: 1529, alt: "União da Equipe Team Campos no Tatame" },
  equipe2: { name: "equipe2", widths: [640, 1170], w: 1170, h: 1526, alt: "Treinamento Coletivo de Muay Thai" },
  equipe3: { name: "equipe3", widths: [640, 1170], w: 1170, h: 1418, alt: "Espírito de Família e Superação no Ringue" },
} satisfies Record<string, Photo>;

/* ------------------------------------------------------------------ Hero */

export const HERO_PANELS = [
  { tagline: "TRADIÇÃO E RESPEITO", desc: "A verdadeira arte das oito armas." },
  { tagline: "MÁXIMO RENDIMENTO", desc: "Treinos intensos para mente e corpo." },
  { tagline: "EVOLUÇÃO CONSTANTE", desc: "Forje sua melhor versão no ringue." },
];

/* ------------------------------------------------------------- Treinador */

export const BIO = [
  "Com mais de uma década de vivência e dedicação integral ao Muay Thai, Guilherme Campos é a mente por trás da nossa metodologia de alta performance. Formado com foco na tradição marcial tailandesa, ele combina técnicas clássicas de combate com preparação física de ponta.",
  "Sua filosofia é fundamentada na disciplina como o caminho principal para a excelência. Seja para atletas buscando cinturões ou alunos focados em emagrecimento, autodefesa e foco mental, o treino é adaptado para forjar resiliência e força.",
];

export const TITULOS = [
  { title: "Campeão Brasileiro de Muaythai", detail: "Profissional (2017)" },
  { title: "Campeão na Tailândia", detail: "Estádio Patong (2018)" },
  { title: "Campeão Cage Wars em NY", detail: "MMA / Cinturão Internacional" },
  { title: "Campeão Thunder Fight", detail: "MMA / Cinturão Nacional" },
  { title: "Campeão Paulista de Muaythai", detail: "2016, 2017" },
  { title: "Campeão Mineiro de Muaythai", detail: "2016" },
];

export const TRAJETORIA_INTRO =
  "A trajetória de Guilherme Campos no Muay Thai é marcada por dedicação, disciplina e experiências nacionais e internacionais que fortaleceram sua formação como atleta e treinador.";

export const TIMELINE: { ano: string; titulo: string; desc: string; photo?: Photo; focus?: string; mark?: string }[] = [
  {
    ano: "2018",
    titulo: "Imersão na Tailândia",
    desc: "Aos 19 anos, Guilherme Campos realizou sua primeira viagem internacional para a Tailândia, o berço do Muay Thai. Durante três meses, treinou, viveu a cultura da modalidade e participou de duas lutas profissionais, vencendo ambas por nocaute.",
    photo: PHOTOS.thai2,
  },
  {
    ano: "2019",
    titulo: "Experiência em Nova York",
    desc: "Aos 20 anos, Guilherme viajou para Nova York, onde treinou com o GM Edmar, treinador de Anderson Silva. Durante seis meses, aprimorou sua técnica, viveu uma nova fase de aprendizado internacional e conquistou o título de campeão no evento Cage Wars.",
    photo: PHOTOS.eua2,
    focus: "88% center",
  },
  {
    ano: "2019",
    titulo: "Atleta do Corinthians",
    desc: "Ainda em 2019, Guilherme assinou contrato com o SCCP, Sport Club Corinthians Paulista, onde atuou como atleta do clube por quatro anos. Essa fase representou um marco importante em sua carreira esportiva, consolidando sua experiência competitiva e profissional.",
    mark: "SCCP",
  },
  {
    ano: "Hoje",
    titulo: "Treinador em Passa Quatro e Região",
    desc: "Atualmente, Guilherme Campos atua como treinador de Muay Thai em Passa Quatro e região, compartilhando com seus alunos uma metodologia baseada em experiência real, disciplina, técnica e vivência dentro do esporte.",
    photo: PHOTOS.equipe3,
  },
];

/* -------------------------------------------------------------- Mundo */

export const EXPERIENCIA_INTRO =
  "Vivência e aprendizado em centros reconhecidos mundialmente pelo Muay Thai. Uma bagagem técnica e cultural trazida das raízes mais profundas da modalidade.";

export const EXPERIENCIAS = [
  {
    id: "tailandia",
    country: "TAILÂNDIA",
    kicker: "BERÇO DO ESPORTE",
    title: "Experiência na Tailândia",
    location: "BANGKOK & PHUKET, TH",
    desc: "Imersão na origem do Muay Thai, com treinos, cultura e aprendizado diretamente no berço da arte marcial. Vivência real em acampamentos de elite, respirando a rotina autêntica de lutadores profissionais tailandeses.",
    meta: ["ESTILO CLÁSSICO / TRADICIONAL", "2 LUTAS / 2 NOCAUTES"],
    photos: [PHOTOS.thai1, PHOTOS.thai2],
  },
  {
    id: "eua",
    country: "ESTADOS UNIDOS",
    kicker: "EVOLUÇÃO TÉCNICA",
    title: "Experiência nos Estados Unidos",
    location: "NEW YORK & CAGE WARS, US",
    desc: "Participação em experiências internacionais, ampliando a visão técnica, profissional e competitiva do Muay Thai. Sessões intensivas em grandes ginásios americanos, combinando a precisão marcial com estratégias modernas de combate.",
    meta: ["METODOLOGIA AMERICANA", "CAGE WARS CHAMPION"],
    photos: [PHOTOS.eua2, PHOTOS.eua1, PHOTOS.eua3],
  },
];

/* ------------------------------------------------------------ Seminários */

export const SEMINARIOS_INTRO =
  "Aprenda de perto com grandes nomes da luta. Nossos seminários reúnem atletas como César Almeida, Guilherme Par ‘Kong’ e Buakaw ‘Dark Nerd’, proporcionando aos alunos uma experiência única de aprendizado, evolução técnica e inspiração dentro das artes marciais.";

export const ATLETAS = [
  {
    name: "César Almeida",
    photo: PHOTOS.cesar,
    tag: "ATLETA DO UFC",
    description:
      "Atleta de elite peso-médio do UFC e multicampeão de kickboxing, trazendo técnicas refinadas de striking rápido e estratégias avançadas para o octógono.",
    specialty: "Striking de Alta Performance & MMA",
  },
  {
    name: "Guilherme Par \"Kong\"",
    photo: PHOTOS.kong,
    tag: "CAMPEÃO NACIONAL",
    description:
      "Referência absoluta em técnica de Muay Thai e preparação física para combate, conhecido por sua força devastadora e precisão cirúrgica de golpes.",
    specialty: "Cromagem de Golpes & Preparação de Luta",
  },
  {
    name: "Buakaw \"Dark Nerd\"",
    photo: PHOTOS.buakaw,
    tag: "LENDA DO MUAY THAI",
    description:
      "Mestre com imersão internacional profunda, focado em trazer o mais puro Muay Thai clássico, resiliência mental lendária e o uso impecável dos cotovelos e joelhos.",
    specialty: "Muay Thai Tradicional & Clinch",
  },
];

/* -------------------------------------------------------------- Horários */

export interface Aula {
  hora: string;
  atividade: string;
  tipo: "Adulto" | "Kids";
}

/** Grade horária cadastrada no banco de dados do site anterior. */
export const GRADE: { dia: string; abrev: string; weekday: number; aulas: Aula[] }[] = [
  {
    dia: "Segunda-feira", abrev: "SEG", weekday: 1,
    aulas: [
      { hora: "17:30h", atividade: "Muay Thai Kids", tipo: "Kids" },
      { hora: "18:30h", atividade: "Muay Thai", tipo: "Adulto" },
      { hora: "19:30h", atividade: "Muay Thai", tipo: "Adulto" },
    ],
  },
  {
    dia: "Terça-feira", abrev: "TER", weekday: 2,
    aulas: [
      { hora: "08:00h", atividade: "Muay Thai", tipo: "Adulto" },
      { hora: "10:00h", atividade: "Muay Thai Kids", tipo: "Kids" },
      { hora: "15:00h", atividade: "Muay Thai", tipo: "Adulto" },
    ],
  },
  {
    dia: "Quarta-feira", abrev: "QUA", weekday: 3,
    aulas: [
      { hora: "17:30h", atividade: "Muay Thai Kids", tipo: "Kids" },
      { hora: "18:30h", atividade: "Muay Thai", tipo: "Adulto" },
      { hora: "19:30h", atividade: "Muay Thai", tipo: "Adulto" },
    ],
  },
  {
    dia: "Quinta-feira", abrev: "QUI", weekday: 4,
    aulas: [{ hora: "08:00h", atividade: "Muay Thai", tipo: "Adulto" }],
  },
  {
    dia: "Sexta-feira", abrev: "SEX", weekday: 5,
    aulas: [
      { hora: "10:00h", atividade: "Muay Thai Kids", tipo: "Kids" },
      { hora: "15:00h", atividade: "Muay Thai", tipo: "Adulto" },
      { hora: "18:30h", atividade: "Muay Thai", tipo: "Adulto" },
    ],
  },
];

/* ---------------------------------------------------------- Equipamentos */

export interface Equipamento {
  slug: string;
  nome: string;
  descricao: string;
  categoria: string;
  destaque: string | null;
  variantes: string[];
  varianteLabel: string;
}

/**
 * Equipamentos cadastrados no site anterior. Sem fotos nem preços:
 * disponibilidade e valores são consultados direto pelo WhatsApp.
 */
export const EQUIPAMENTOS: Equipamento[] = [
  {
    slug: "luva-combat-pro-red",
    nome: "Luvas de Boxe/Muay Thai Combat Pro",
    descricao:
      "Luvas de alta performance fabricadas em couro sintético premium de tripla densidade. Ideal para sparring, aparadores e saco de pancadas. Velcro largo de alta fixação proporcionando excelente proteção para o punho. Visual agressivo em preto e vermelho com acabamento fosco.",
    categoria: "LUVAS",
    destaque: "MAIS VENDIDO",
    variantes: ["12oz", "14oz", "16oz"],
    varianteLabel: "Peso (oz)",
  },
  {
    slug: "caneleira-shogun-armor",
    nome: "Caneleira Anatômica Shogun Armor",
    descricao:
      "Proteção máxima para seus treinos de chutes e caneladas. Design anatômico ultraleve que molda perfeitamente à perna. Feita com espuma de alta absorção e costuras duplas reforçadas. Alças de neoprene para evitar deslizes durante a movimentação.",
    categoria: "CANELEIRAS",
    destaque: "NOVO",
    variantes: ["M", "G"],
    varianteLabel: "Tamanho",
  },
  {
    slug: "shorts-muaythai-retro",
    nome: "Shorts Muay Thai Tradicional Retro",
    descricao:
      "Shorts de corte tailandês clássico com laterais cavadas para máxima liberdade de chutes, joelhadas e movimentação. Tecido de cetim premium de secagem rápida. Elástico largo na cintura e bordados artesanais em tailandês na frente.",
    categoria: "UNIFORMES",
    destaque: "NOVO",
    variantes: ["P", "M", "G", "GG"],
    varianteLabel: "Tamanho",
  },
  {
    slug: "bandagem-elastica-5m",
    nome: "Bandagem Elástica Algodão - 5 Metros",
    descricao:
      "Bandagem profissional de alta elasticidade com 5 metros de comprimento. Perfeita para envolver e proteger as articulações da mão, dedos e punho. Alça de polegar e fechamento em velcro durável. Par completo.",
    categoria: "BANDAGEM",
    destaque: null,
    variantes: ["Tamanho Único"],
    varianteLabel: "Tamanho",
  },
  {
    slug: "protetor-bocal-fighter",
    nome: "Protetor Bocal Fighter Gel",
    descricao:
      "Bocal termomoldável com tecnologia dual-layer. Camada interna de gel macio para moldagem precisa e confortável dos dentes e camada externa rígida de alta absorção de impactos no queixo. Acompanha estojo higiênico anti-bacteriano.",
    categoria: "BOCAL",
    destaque: null,
    variantes: ["Tamanho Único"],
    varianteLabel: "Tamanho",
  },
  {
    slug: "camiseta-dryfit-teamcampos",
    nome: "Camiseta Oficial Team Campos Dry-Fit",
    descricao:
      "Camiseta oficial da academia com logo Team Campos Muay Thai estampada no peito e slogan nas costas. Confeccionada em poliamida dry-fit premium, super respirável e com proteção UV. Ideal para a intensidade dos treinos.",
    categoria: "UNIFORMES",
    destaque: "MAIS VENDIDO",
    variantes: ["P", "M", "G", "GG"],
    varianteLabel: "Tamanho",
  },
];


/* ------------------------------------------------------------ Navegação */

export const NAV_LINKS = [
  { label: "Início", id: "inicio" },
  { label: "Treinador", id: "treinador" },
  { label: "Experiência", id: "experiencia" },
  { label: "Horários", id: "horarios" },
  { label: "Equipamentos", id: "equipamentos" },
  { label: "Contato", id: "contato" },
];
