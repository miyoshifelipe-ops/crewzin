// ============================================================
// Crewzim — dados de demonstração
// Todos os nomes de streamers são personas ilustrativas dos
// seis arquétipos do documento de projeto (casting em aberto).
// Em produção, estes dados virão do CMS / dashboard interno.
// ============================================================

export type Streamer = {
  slug: string;
  nome: string;
  arquetipo: string;
  papelMesa: string;
  bio: string;
  duplas: string[];
  cor: string; // gradiente do card
  iniciais: string;
  aoVivo: boolean;
  piloto: boolean;
  stats: { seguidores: string; viewersMedios: string; horasMes: string };
};

export const streamers: Streamer[] = [
  {
    slug: "vozao",
    nome: "Vozão",
    arquetipo: "O Narrador",
    papelMesa: "Host — puxa, distribui, celebra",
    bio: "Energia de locutor esportivo. Transforma cada giro em final de campeonato. É o rosto do horário nobre e das Batalhas.",
    duplas: ["Zé Azar", "Professor"],
    cor: "from-lime-400/30 via-emerald-500/20 to-transparent",
    iniciais: "VZ",
    aoVivo: true,
    piloto: true,
    stats: { seguidores: "48,2 mil", viewersMedios: "1.240", horasMes: "112h" },
  },
  {
    slug: "ze-azar",
    nome: "Zé Azar",
    arquetipo: "O Azarão",
    papelMesa: "Alvo — paga o mico, gera a piada",
    bio: "Alívio cômico que perde com estilo e comemora qualquer ganho como se fosse o hexa. O mais clipável do time — e a prova viva de que o jogo é real.",
    duplas: ["Vozão", "Pedrão"],
    cor: "from-orange-400/30 via-red-500/20 to-transparent",
    iniciais: "ZA",
    aoVivo: true,
    piloto: true,
    stats: { seguidores: "36,9 mil", viewersMedios: "980", horasMes: "104h" },
  },
  {
    slug: "luh",
    nome: "Luh",
    arquetipo: "A Streamer",
    papelMesa: "Mediadora — leitura de chat, ritmo",
    bio: "Carisma e comunidade acima de gameplay. Fala com o segmento que mais cresce no iGaming brasileiro — e que quase nenhuma casa alcança.",
    duplas: ["Nexus", "Vozão"],
    cor: "from-fuchsia-400/30 via-purple-500/20 to-transparent",
    iniciais: "LU",
    aoVivo: false,
    piloto: true,
    stats: { seguidores: "29,4 mil", viewersMedios: "760", horasMes: "88h" },
  },
  {
    slug: "pedrao",
    nome: "Pedrão",
    arquetipo: "O Povão",
    papelMesa: "Provocador — zoa, aposta contra",
    bio: "Humor popular, bordão novo toda semana e linguagem de quebrada. Identificação imediata com a massa que joga pelo celular.",
    duplas: ["Zé Azar", "Professor"],
    cor: "from-yellow-400/30 via-amber-500/20 to-transparent",
    iniciais: "PD",
    aoVivo: false,
    piloto: false,
    stats: { seguidores: "22,1 mil", viewersMedios: "640", horasMes: "76h" },
  },
  {
    slug: "nexus",
    nome: "Nexus",
    arquetipo: "O Gamer",
    papelMesa: "Reator — hype, gíria, energia jovem",
    bio: "Veio da Kick com a própria comunidade. Alcança o público 18–24 de forma orgânica — o que a mídia paga não atinge barato.",
    duplas: ["Luh", "Zé Azar"],
    cor: "from-cyan-400/30 via-blue-500/20 to-transparent",
    iniciais: "NX",
    aoVivo: false,
    piloto: false,
    stats: { seguidores: "31,7 mil", viewersMedios: "820", horasMes: "92h" },
  },
  {
    slug: "professor",
    nome: "Professor",
    arquetipo: "O Estrategista",
    papelMesa: "Árbitro — dado frio, contraponto",
    bio: "Explica volatilidade, RTP e gestão de banca. Dá credibilidade e responsabilidade à mesa — a voz do jogo consciente.",
    duplas: ["Pedrão", "Vozão"],
    cor: "from-teal-400/30 via-emerald-600/20 to-transparent",
    iniciais: "PR",
    aoVivo: false,
    piloto: false,
    stats: { seguidores: "18,5 mil", viewersMedios: "540", horasMes: "70h" },
  },
];

export type Programa = {
  slug: string;
  nome: string;
  quando: string;
  dias: number[]; // 0=Dom … 6=Sáb
  hora: number; // hora local (24h)
  formato: string;
  mecanica: string;
  descricao: string;
  elenco: string[];
  cor: string;
  noPiloto: boolean;
};

export const programas: Programa[] = [
  {
    slug: "esquenta",
    nome: "ESQUENTA",
    quando: "Seg–Sex · 15h",
    dias: [1, 2, 3, 4, 5],
    hora: 15,
    formato: "Dupla · Caça ao Bônus",
    mecanica: "Chat aposta o total no bolão",
    descricao:
      "A dupla da tarde compra bônus ao longo da live e o chat aposta no resultado final. Tudo rastreado em tempo real no tracker.",
    elenco: ["Zé Azar", "Pedrão"],
    cor: "from-amber-400/20 to-transparent",
    noPiloto: true,
  },
  {
    slug: "mesa-quente",
    nome: "MESA QUENTE",
    quando: "Seg–Sex · 19h",
    dias: [1, 2, 3, 4, 5],
    hora: 19,
    formato: "Trio/quarteto · horário nobre",
    mecanica: "Abertura coletiva + Batalhas",
    descricao:
      "O programa-âncora. Três a quatro streamers na mesa, abertura coletiva de bônus e Batalhas com o chat torcendo por lados.",
    elenco: ["Vozão", "Luh", "Zé Azar"],
    cor: "from-lime-400/20 to-transparent",
    noPiloto: true,
  },
  {
    slug: "o-duelo",
    nome: "O DUELO",
    quando: "Ter/Qui · 21h",
    dias: [2, 4],
    hora: 21,
    formato: "Batalha 1×1 narrada",
    mecanica: "Chat escolhe o slot e torce",
    descricao:
      "Dois membros, o mesmo slot, o maior multiplicador vence. Narração do Vozão e placar central — evento, não só stream.",
    elenco: ["Vozão", "elenco rotativo"],
    cor: "from-red-400/20 to-transparent",
    noPiloto: true,
  },
  {
    slug: "azar-do-dia",
    nome: "AZAR DO DIA",
    quando: "Sex · 20h",
    dias: [5],
    hora: 20,
    formato: "Novela do Azarão",
    mecanica: "Narrativa contínua semanal",
    descricao:
      "A saga semanal do Zé Azar em busca do dia em que a sorte vira. Quando ele finalmente ganha, é evento nacional.",
    elenco: ["Zé Azar", "Vozão"],
    cor: "from-orange-400/20 to-transparent",
    noPiloto: false,
  },
  {
    slug: "resenha",
    nome: "RESENHA",
    quando: "Sáb · 16h",
    dias: [6],
    hora: 16,
    formato: "Mesa longa + convidado",
    mecanica: "Membro do Discord joga na tela",
    descricao:
      "Mesa de sábado com convidado e um membro da comunidade jogando na tela. A cadeira é resgatada com Crew Coins.",
    elenco: ["mesa completa", "convidado"],
    cor: "from-purple-400/20 to-transparent",
    noPiloto: false,
  },
  {
    slug: "a-corrida",
    nome: "A CORRIDA",
    quando: "Último domingo · 19h",
    dias: [0],
    hora: 19,
    formato: "Final da Race Mensal",
    mecanica: "Ranking revelado ao vivo",
    descricao:
      "O ranking da Race Mensal revelado posição por posição, ao vivo, com premiação real. O fechamento do mês da comunidade.",
    elenco: ["mesa completa"],
    cor: "from-cyan-400/20 to-transparent",
    noPiloto: false,
  },
];

// ---------- Caça ao Bônus ----------

export type Bonus = {
  id: number;
  slot: string;
  provedor: string;
  custo: number;
  aberto: boolean;
  retorno: number | null; // null = ainda não aberto
};

export const cacaAoBonus: {
  titulo: string;
  status: "comprando" | "abrindo" | "encerrado";
  meta: number;
  bonuses: Bonus[];
} = {
  titulo: "Caça ao Bônus #47 — ESQUENTA de hoje",
  status: "abrindo",
  meta: 30,
  bonuses: [
    { id: 1, slot: "Gates of Olympus", provedor: "Pragmatic Play", custo: 400, aberto: true, retorno: 1240 },
    { id: 2, slot: "Sweet Bonanza", provedor: "Pragmatic Play", custo: 200, aberto: true, retorno: 86 },
    { id: 3, slot: "Fortune Tiger", provedor: "PG Soft", custo: 150, aberto: true, retorno: 0 },
    { id: 4, slot: "Sugar Rush", provedor: "Pragmatic Play", custo: 300, aberto: true, retorno: 2150 },
    { id: 5, slot: "Wanted Dead or a Wild", provedor: "Hacksaw", custo: 500, aberto: true, retorno: 310 },
    { id: 6, slot: "Le Bandit", provedor: "Hacksaw", custo: 250, aberto: true, retorno: 975 },
    { id: 7, slot: "Big Bass Bonanza", provedor: "Pragmatic Play", custo: 200, aberto: true, retorno: 148 },
    { id: 8, slot: "Zeus vs Hades", provedor: "Pragmatic Play", custo: 350, aberto: true, retorno: 0 },
    { id: 9, slot: "Fortune Ox", provedor: "PG Soft", custo: 150, aberto: false, retorno: null },
    { id: 10, slot: "Starlight Princess", provedor: "Pragmatic Play", custo: 300, aberto: false, retorno: null },
    { id: 11, slot: "Dog House Megaways", provedor: "Pragmatic Play", custo: 400, aberto: false, retorno: null },
    { id: 12, slot: "Mental", provedor: "Nolimit City", custo: 600, aberto: false, retorno: null },
  ],
};

// ---------- Race Mensal ----------

export type RaceEntry = {
  posicao: number;
  apelido: string;
  pontos: number;
  premio: string;
  time: string | null;
};

export const race: {
  mes: string;
  encerraEm: string;
  premioTotal: string;
  entries: RaceEntry[];
} = {
  mes: "Julho 2026",
  encerraEm: "2026-07-26T19:00:00-03:00",
  premioTotal: "R$ 25.000",
  entries: [
    { posicao: 1, apelido: "brunogiros", pontos: 48210, premio: "R$ 8.000", time: "Time Vozão" },
    { posicao: 2, apelido: "mari_slots", pontos: 44980, premio: "R$ 5.000", time: "Time Luh" },
    { posicao: 3, apelido: "tourodabet", pontos: 39760, premio: "R$ 3.500", time: "Time Zé Azar" },
    { posicao: 4, apelido: "kingdogiro", pontos: 35110, premio: "R$ 2.500", time: "Time Vozão" },
    { posicao: 5, apelido: "paty.aposta", pontos: 31890, premio: "R$ 1.800", time: "Time Luh" },
    { posicao: 6, apelido: "zecarioca77", pontos: 28450, premio: "R$ 1.200", time: "Time Zé Azar" },
    { posicao: 7, apelido: "slotmaster.br", pontos: 25020, premio: "R$ 900", time: "Time Vozão" },
    { posicao: 8, apelido: "ninadagreen", pontos: 22740, premio: "R$ 700", time: null },
    { posicao: 9, apelido: "profeta_x", pontos: 20110, premio: "R$ 500", time: "Time Luh" },
    { posicao: 10, apelido: "giradorloko", pontos: 18960, premio: "R$ 400", time: "Time Zé Azar" },
  ],
};

// ---------- Liga da Crewzim ----------

export type TimeLiga = {
  nome: string;
  capitao: string;
  cor: string;
  pontos: number;
  membros: number;
  vitorias: number;
};

export const liga: {
  temporada: string;
  periodo: string;
  premiacao: string;
  fase: string;
  times: TimeLiga[];
} = {
  temporada: "Temporada 2",
  periodo: "Jun–Jul 2026",
  premiacao: "R$ 50.000 em prêmios",
  fase: "Semana 5 de 8 · final ao vivo em 26/07",
  times: [
    { nome: "Time Vozão", capitao: "Vozão", cor: "bg-lime-400", pontos: 12480, membros: 214, vitorias: 9 },
    { nome: "Time Zé Azar", capitao: "Zé Azar", cor: "bg-orange-400", pontos: 11920, membros: 198, vitorias: 8 },
    { nome: "Time Luh", capitao: "Luh", cor: "bg-fuchsia-400", pontos: 11310, membros: 187, vitorias: 7 },
    { nome: "Time Nexus", capitao: "Nexus", cor: "bg-cyan-400", pontos: 9840, membros: 162, vitorias: 5 },
  ],
};

// ---------- Crew Coins ----------

export const ganharCoins = [
  { acao: "Assistir ao vivo", regra: "Coins a cada 15 minutos · assinantes ganham em dobro", icone: "📺" },
  { acao: "Interagir no chat", regra: "Pontua com trava anti-AFK — presença de verdade", icone: "💬" },
  { acao: "Acertar o bolão", regra: "Palpite certo no Caça ao Bônus multiplica seus coins", icone: "🎯" },
  { acao: "Vencer quizzes", regra: "Perguntas relâmpago durante os programas", icone: "⚡" },
  { acao: "Streak de presença", regra: "Dias seguidos assistindo multiplicam o ganho", icone: "🔥" },
  { acao: "Indicar amigos", regra: "Cada amigo que vira Membro rende bônus de coins", icone: "🤝" },
];

export type ItemLoja = {
  nome: string;
  categoria: "Plataforma" | "Rifa" | "Experiência" | "Merch";
  preco: number;
  destaque: boolean;
  descricao: string;
  icone: string;
};

export const loja: ItemLoja[] = [
  {
    nome: "Bônus de giros na casa",
    categoria: "Plataforma",
    preco: 2500,
    destaque: true,
    descricao: "Giros grátis creditados direto na sua conta da casa parceira. Precisa de conta ativa via código CREWZIM.",
    icone: "🎰",
  },
  {
    nome: "Ticket · Rifa da semana",
    categoria: "Rifa",
    preco: 500,
    destaque: true,
    descricao: "Concorra ao prêmio da semana: eletrônicos, merch ou PIX. Sorteio ao vivo na MESA QUENTE de sexta.",
    icone: "🎟️",
  },
  {
    nome: "Escolher o slot d'O DUELO",
    categoria: "Experiência",
    preco: 4000,
    destaque: false,
    descricao: "Você define o slot da próxima Batalha 1×1 e ganha shout-out ao vivo na narração.",
    icone: "⚔️",
  },
  {
    nome: "Cadeira na RESENHA",
    categoria: "Experiência",
    preco: 8000,
    destaque: true,
    descricao: "Jogue na tela com a mesa no programa de sábado. A experiência mais disputada da comunidade.",
    icone: "🪑",
  },
  {
    nome: "Camiseta Crewzim",
    categoria: "Merch",
    preco: 6000,
    destaque: false,
    descricao: "Drop oficial da temporada, com frete incluso para todo o Brasil.",
    icone: "👕",
  },
  {
    nome: "Boné Zé Azar Edition",
    categoria: "Merch",
    preco: 5000,
    destaque: false,
    descricao: "Edição limitada do Azarão. Perder nunca foi tão estiloso.",
    icone: "🧢",
  },
];

export const niveis = [
  {
    nome: "Espectador",
    quem: "Assiste sem cadastro",
    destrava: "Coins limitados · vê o que está perdendo",
    cor: "border-white/15",
  },
  {
    nome: "Membro",
    quem: "Cadastrado via código + Discord",
    destrava: "Coins plenos, bolões, rifas e voz na comunidade",
    cor: "border-lime-400/40",
  },
  {
    nome: "Torcedor",
    quem: "Escolheu um time na Liga",
    destrava: "Ranking próprio, missões de time e rivalidade",
    cor: "border-cyan-400/40",
  },
  {
    nome: "VIP",
    quem: "Top do mês em atividade",
    destrava: "Camarote, RESENHA e acesso aos streamers",
    cor: "border-amber-400/50",
  },
];

// ---------- Vídeos / Cortes ----------

export type Video = {
  titulo: string;
  programa: string;
  duracao: string;
  views: string;
  cor: string;
  emoji: string;
};

export const videos: Video[] = [
  { titulo: "ZÉ AZAR FINALMENTE GANHOU (reação histórica)", programa: "AZAR DO DIA", duracao: "0:58", views: "412 mil", cor: "from-orange-500/40 to-red-600/20", emoji: "😱" },
  { titulo: "x1200 NO GATES — a mesa veio abaixo", programa: "MESA QUENTE", duracao: "1:12", views: "287 mil", cor: "from-lime-500/40 to-emerald-600/20", emoji: "⚡" },
  { titulo: "Vozão narrando bônus como final de Copa", programa: "O DUELO", duracao: "0:47", views: "198 mil", cor: "from-yellow-500/40 to-amber-600/20", emoji: "🎙️" },
  { titulo: "Pedrão apostou CONTRA e se arrependeu", programa: "ESQUENTA", duracao: "1:04", views: "156 mil", cor: "from-amber-500/40 to-orange-600/20", emoji: "🤡" },
  { titulo: "Professor explica RTP e o chat surta", programa: "MESA QUENTE", duracao: "2:31", views: "134 mil", cor: "from-teal-500/40 to-cyan-600/20", emoji: "🧠" },
  { titulo: "Luh leu o chat e previu o multiplicador", programa: "MESA QUENTE", duracao: "0:52", views: "121 mil", cor: "from-fuchsia-500/40 to-purple-600/20", emoji: "🔮" },
  { titulo: "DUELO: Nexus vs Zé Azar no Le Bandit", programa: "O DUELO", duracao: "3:18", views: "98 mil", cor: "from-cyan-500/40 to-blue-600/20", emoji: "⚔️" },
  { titulo: "Bolão do chat cravou o total do Caça #46", programa: "ESQUENTA", duracao: "1:27", views: "76 mil", cor: "from-purple-500/40 to-indigo-600/20", emoji: "🎯" },
];

// ---------- Constantes gerais ----------

export const CODIGO = "CREWZIM";
export const CASA_PARCEIRA = "Casa Parceira"; // definida em contrato
export const URL_CADASTRO = "#cadastro"; // em produção: link rastreado da casa

export const canais = [
  { nome: "Kick", url: "https://kick.com", handle: "/crewzim" },
  { nome: "YouTube", url: "https://youtube.com", handle: "@crewzim" },
  { nome: "Discord", url: "https://discord.gg", handle: "/crewzim" },
  { nome: "Instagram", url: "https://instagram.com", handle: "@crewzim" },
  { nome: "TikTok", url: "https://tiktok.com", handle: "@crewzim" },
  { nome: "X", url: "https://x.com", handle: "@crewzim" },
];
