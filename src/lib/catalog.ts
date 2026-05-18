export type SubscriptionTier = "free" | "platinum" | "black";

export interface Subcategory {
  slug: string;
  nome: string;
}

export interface Especialidade {
  slug: string;
  nome: string;
  subcategorias: Subcategory[];
}

export interface MacroSegmento {
  slug: string;
  nome: string;
  descricao: string;
  icone: string; // lucide icon name
  cor: string; // tailwind gradient
  especialidades: Especialidade[];
}

export const macroSegmentos: MacroSegmento[] = [
  {
    slug: "saude-bem-estar",
    nome: "Saúde e Bem-Estar",
    descricao: "Cuidados médicos, terapêuticos e físicos",
    icone: "HeartPulse",
    cor: "from-rose-100 to-rose-50",
    especialidades: [
      {
        slug: "medicos-clinicas",
        nome: "Médicos e Clínicas Médicas",
        subcategorias: [
          { slug: "pediatria", nome: "Pediatria" },
          { slug: "cardiologia", nome: "Cardiologia" },
          { slug: "neurologia", nome: "Neurologia" },
          { slug: "dermatologia", nome: "Dermatologia" },
        ],
      },
      {
        slug: "psicologia",
        nome: "Psicologia",
        subcategorias: [
          { slug: "clinica", nome: "Clínica" },
          { slug: "psiquiatria", nome: "Psiquiatria" },
        ],
      },
      {
        slug: "odontologia",
        nome: "Odontologia",
        subcategorias: [
          { slug: "ortodontia", nome: "Ortodontia" },
          { slug: "estetica-facial", nome: "Estética/Facial" },
        ],
      },
      {
        slug: "fisioterapia",
        nome: "Fisioterapia",
        subcategorias: [{ slug: "fisioterapia-geral", nome: "Fisioterapia" }],
      },
      {
        slug: "personal-trainer",
        nome: "Personal Trainer",
        subcategorias: [{ slug: "personal", nome: "Personal Trainer" }],
      },
    ],
  },
  {
    slug: "estetica-beleza",
    nome: "Estética e Beleza",
    descricao: "Cuidados pessoais e estabelecimentos",
    icone: "Sparkles",
    cor: "from-amber-100 to-amber-50",
    especialidades: [
      {
        slug: "cuidados-pessoais",
        nome: "Cuidados Pessoais",
        subcategorias: [
          { slug: "manicure", nome: "Manicure" },
          { slug: "cabeleireira", nome: "Cabeleireira" },
          { slug: "design-sobrancelhas", nome: "Design de Sobrancelhas" },
        ],
      },
      {
        slug: "estabelecimentos",
        nome: "Estabelecimentos",
        subcategorias: [
          { slug: "salao-beleza", nome: "Salão de Beleza" },
          { slug: "barbearia", nome: "Barbearia" },
          { slug: "clinica-estetica", nome: "Clínica de Estética" },
        ],
      },
    ],
  },
  {
    slug: "juridicos-corporativos",
    nome: "Serviços Jurídicos e Corporativos",
    descricao: "Advocacia, contabilidade e consultoria",
    icone: "Scale",
    cor: "from-slate-200 to-slate-50",
    especialidades: [
      {
        slug: "advocacia",
        nome: "Advocacia",
        subcategorias: [
          { slug: "civil", nome: "Direito Civil" },
          { slug: "trabalho", nome: "Direito do Trabalho" },
          { slug: "familia", nome: "Direito de Família" },
          { slug: "empresarial", nome: "Direito Empresarial" },
        ],
      },
      {
        slug: "financas",
        nome: "Finanças",
        subcategorias: [
          { slug: "contabilidade", nome: "Contabilidade" },
          { slug: "consultoria", nome: "Consultoria" },
        ],
      },
    ],
  },
  {
    slug: "manutencao-reformas",
    nome: "Manutenção, Reformas e Serviços Gerais",
    descricao: "Casa, obra e veículos",
    icone: "Wrench",
    cor: "from-blue-100 to-blue-50",
    especialidades: [
      {
        slug: "domesticos",
        nome: "Serviços Domésticos",
        subcategorias: [
          { slug: "diarista", nome: "Diarista" },
          { slug: "cozinheira", nome: "Cozinheira" },
        ],
      },
      {
        slug: "construcao-civil",
        nome: "Construção Civil",
        subcategorias: [
          { slug: "pedreiro", nome: "Pedreiro" },
          { slug: "pintor", nome: "Pintor" },
          { slug: "eletricista", nome: "Eletricista" },
          { slug: "encanador", nome: "Encanador" },
          { slug: "gesseiro", nome: "Gesseiro" },
        ],
      },
      {
        slug: "marcenaria",
        nome: "Marcenaria",
        subcategorias: [
          { slug: "marceneiro", nome: "Marceneiro" },
          { slug: "montador-moveis", nome: "Montador de Móveis" },
        ],
      },
      {
        slug: "automotivo",
        nome: "Automotivo",
        subcategorias: [
          { slug: "mecanica-geral", nome: "Mecânica Geral" },
          { slug: "autoeletrica", nome: "Autoelétrica" },
          { slug: "estetica-automotiva", nome: "Estética Automotiva" },
        ],
      },
    ],
  },
  {
    slug: "educacao-suporte",
    nome: "Educação e Suporte",
    descricao: "Ensino e aulas particulares",
    icone: "GraduationCap",
    cor: "from-emerald-100 to-emerald-50",
    especialidades: [
      {
        slug: "ensino",
        nome: "Ensino",
        subcategorias: [
          { slug: "aulas-particulares", nome: "Aulas Particulares" },
          { slug: "idiomas", nome: "Professores de Idiomas" },
        ],
      },
    ],
  },
];

export interface Profissional {
  id: string;
  nome: string;
  categoriaNome: string;
  macroSlug: string;
  especialidadeSlug: string;
  subcategoriaSlug: string;
  avaliacao: number;
  fotoUrl: string;
  depoimento: string;
  whatsapp: string; // E.164 sem +
  tier: SubscriptionTier;
  creditos5x?: boolean;
  bio: string;
  verificado: boolean;
}

const avatar = (seed: string) =>
  `https://api.dicebear.com/9.x/initials/svg?seed=${encodeURIComponent(seed)}&backgroundColor=0F172A&textColor=ffffff`;

export const profissionais: Profissional[] = [
  {
    id: "p1",
    nome: "Clínica Vida Plena",
    categoriaNome: "Cardiologia",
    macroSlug: "saude-bem-estar",
    especialidadeSlug: "medicos-clinicas",
    subcategoriaSlug: "cardiologia",
    avaliacao: 4.9,
    fotoUrl: avatar("Vida Plena"),
    depoimento: "Atendimento humano e exames rápidos. — Marina S.",
    whatsapp: "5538999990001",
    tier: "black",
    bio: "Clínica multidisciplinar referência em cardiologia em Montes Claros.",
    verificado: true,
  },
  {
    id: "p2",
    nome: "Dra. Helena Martins",
    categoriaNome: "Dermatologia",
    macroSlug: "saude-bem-estar",
    especialidadeSlug: "medicos-clinicas",
    subcategoriaSlug: "dermatologia",
    avaliacao: 4.8,
    fotoUrl: avatar("Helena Martins"),
    depoimento: "Tratamento de pele excelente. — João P.",
    whatsapp: "5538999990002",
    tier: "platinum",
    bio: "Dermatologista clínica e estética, 12 anos de experiência.",
    verificado: true,
  },
  {
    id: "p3",
    nome: "Dr. Rafael Souza",
    categoriaNome: "Pediatria",
    macroSlug: "saude-bem-estar",
    especialidadeSlug: "medicos-clinicas",
    subcategoriaSlug: "pediatria",
    avaliacao: 4.7,
    fotoUrl: avatar("Rafael Souza"),
    depoimento: "Meu filho adora as consultas. — Camila R.",
    whatsapp: "5538999990003",
    tier: "free",
    creditos5x: true,
    bio: "Pediatra com foco em desenvolvimento infantil.",
    verificado: true,
  },
  {
    id: "p4",
    nome: "Espaço Mente Leve",
    categoriaNome: "Psicologia Clínica",
    macroSlug: "saude-bem-estar",
    especialidadeSlug: "psicologia",
    subcategoriaSlug: "clinica",
    avaliacao: 4.9,
    fotoUrl: avatar("Mente Leve"),
    depoimento: "Acolhimento desde o primeiro contato. — Ana L.",
    whatsapp: "5538999990004",
    tier: "platinum",
    bio: "Equipe de psicólogos clínicos com abordagem integrativa.",
    verificado: true,
  },
  {
    id: "p5",
    nome: "Studio Bella Manicure",
    categoriaNome: "Manicure",
    macroSlug: "estetica-beleza",
    especialidadeSlug: "cuidados-pessoais",
    subcategoriaSlug: "manicure",
    avaliacao: 4.8,
    fotoUrl: avatar("Bella"),
    depoimento: "Trabalho impecável, ambiente lindo. — Júlia M.",
    whatsapp: "5538999990005",
    tier: "free",
    bio: "Manicure especializada em nail art e alongamento.",
    verificado: true,
  },
  {
    id: "p6",
    nome: "Barbearia Norte",
    categoriaNome: "Barbearia",
    macroSlug: "estetica-beleza",
    especialidadeSlug: "estabelecimentos",
    subcategoriaSlug: "barbearia",
    avaliacao: 4.9,
    fotoUrl: avatar("Barbearia Norte"),
    depoimento: "Melhor corte de Montes Claros. — Pedro V.",
    whatsapp: "5538999990006",
    tier: "platinum",
    bio: "Barbearia premium com agendamento online.",
    verificado: true,
  },
  {
    id: "p7",
    nome: "Salão Áurea",
    categoriaNome: "Salão de Beleza",
    macroSlug: "estetica-beleza",
    especialidadeSlug: "estabelecimentos",
    subcategoriaSlug: "salao-beleza",
    avaliacao: 4.6,
    fotoUrl: avatar("Aurea"),
    depoimento: "Saio sempre feliz. — Beatriz N.",
    whatsapp: "5538999990007",
    tier: "free",
    bio: "Salão completo com equipe especializada.",
    verificado: true,
  },
  {
    id: "p8",
    nome: "Advocacia Lima & Associados",
    categoriaNome: "Direito Empresarial",
    macroSlug: "juridicos-corporativos",
    especialidadeSlug: "advocacia",
    subcategoriaSlug: "empresarial",
    avaliacao: 5.0,
    fotoUrl: avatar("Lima Associados"),
    depoimento: "Resolveram um caso complexo com rapidez. — Empresa XYZ",
    whatsapp: "5538999990008",
    tier: "black",
    bio: "Escritório renomado em direito empresarial e tributário.",
    verificado: true,
  },
  {
    id: "p9",
    nome: "Dra. Patrícia Andrade",
    categoriaNome: "Direito de Família",
    macroSlug: "juridicos-corporativos",
    especialidadeSlug: "advocacia",
    subcategoriaSlug: "familia",
    avaliacao: 4.8,
    fotoUrl: avatar("Patricia Andrade"),
    depoimento: "Conduziu meu divórcio com sensibilidade. — Carla F.",
    whatsapp: "5538999990009",
    tier: "platinum",
    bio: "Advogada de família com mais de 10 anos de atuação.",
    verificado: true,
  },
  {
    id: "p10",
    nome: "Contábil Norte MG",
    categoriaNome: "Contabilidade",
    macroSlug: "juridicos-corporativos",
    especialidadeSlug: "financas",
    subcategoriaSlug: "contabilidade",
    avaliacao: 4.7,
    fotoUrl: avatar("Contabil Norte"),
    depoimento: "Cuidam de toda a empresa. — Loja Norte",
    whatsapp: "5538999990010",
    tier: "free",
    bio: "Escritório contábil completo para PMEs.",
    verificado: true,
  },
  {
    id: "p11",
    nome: "Carlos Eletricista",
    categoriaNome: "Eletricista",
    macroSlug: "manutencao-reformas",
    especialidadeSlug: "construcao-civil",
    subcategoriaSlug: "eletricista",
    avaliacao: 4.9,
    fotoUrl: avatar("Carlos Eletricista"),
    depoimento: "Pontual e caprichoso. — Felipe T.",
    whatsapp: "5538999990011",
    tier: "platinum",
    creditos5x: true,
    bio: "Eletricista predial e residencial com 15 anos de experiência.",
    verificado: true,
  },
  {
    id: "p12",
    nome: "Sandra Diarista",
    categoriaNome: "Diarista",
    macroSlug: "manutencao-reformas",
    especialidadeSlug: "domesticos",
    subcategoriaSlug: "diarista",
    avaliacao: 4.8,
    fotoUrl: avatar("Sandra"),
    depoimento: "Casa impecável toda semana. — Família Costa",
    whatsapp: "5538999990012",
    tier: "free",
    bio: "Diarista de confiança, atendimento na região central.",
    verificado: true,
  },
  {
    id: "p13",
    nome: "Marcenaria Ipê",
    categoriaNome: "Marceneiro",
    macroSlug: "manutencao-reformas",
    especialidadeSlug: "marcenaria",
    subcategoriaSlug: "marceneiro",
    avaliacao: 4.7,
    fotoUrl: avatar("Marcenaria Ipe"),
    depoimento: "Móveis sob medida lindos. — Renata B.",
    whatsapp: "5538999990013",
    tier: "free",
    bio: "Móveis planejados em madeira maciça.",
    verificado: true,
  },
  {
    id: "p14",
    nome: "Auto Center MOC",
    categoriaNome: "Mecânica Geral",
    macroSlug: "manutencao-reformas",
    especialidadeSlug: "automotivo",
    subcategoriaSlug: "mecanica-geral",
    avaliacao: 4.6,
    fotoUrl: avatar("Auto Center"),
    depoimento: "Diagnóstico preciso. — Lucas D.",
    whatsapp: "5538999990014",
    tier: "platinum",
    bio: "Mecânica geral com atendimento expresso.",
    verificado: true,
  },
  {
    id: "p15",
    nome: "Prof. Mariana Ribeiro",
    categoriaNome: "Aulas Particulares",
    macroSlug: "educacao-suporte",
    especialidadeSlug: "ensino",
    subcategoriaSlug: "aulas-particulares",
    avaliacao: 4.9,
    fotoUrl: avatar("Mariana Ribeiro"),
    depoimento: "Notas subiram em 1 mês. — Mãe de aluno",
    whatsapp: "5538999990015",
    tier: "free",
    bio: "Aulas de matemática e física para ensino médio.",
    verificado: true,
  },
  {
    id: "p16",
    nome: "English Studio MOC",
    categoriaNome: "Professores de Idiomas",
    macroSlug: "educacao-suporte",
    especialidadeSlug: "ensino",
    subcategoriaSlug: "idiomas",
    avaliacao: 4.8,
    fotoUrl: avatar("English Studio"),
    depoimento: "Método dinâmico e eficaz. — Thiago A.",
    whatsapp: "5538999990016",
    tier: "platinum",
    bio: "Aulas particulares e em grupo de inglês e espanhol.",
    verificado: true,
  },
];

export function findMacro(slug: string) {
  return macroSegmentos.find((m) => m.slug === slug);
}

export function findProfissional(id: string) {
  return profissionais.find((p) => p.id === id);
}

export function getBlackBanners(): Profissional[] {
  return profissionais.filter((p) => p.tier === "black");
}

export function getCategoryBanners(macroSlug: string): Profissional[] {
  return profissionais.filter(
    (p) => p.macroSlug === macroSlug && (p.tier === "platinum" || p.creditos5x),
  );
}

export function searchProfissionais(opts: {
  query?: string;
  macroSlug?: string;
  especialidadeSlug?: string;
  subcategoriaSlug?: string;
}): Profissional[] {
  const q = (opts.query ?? "").trim().toLowerCase();
  return profissionais.filter((p) => {
    if (opts.macroSlug && p.macroSlug !== opts.macroSlug) return false;
    if (opts.especialidadeSlug && p.especialidadeSlug !== opts.especialidadeSlug) return false;
    if (opts.subcategoriaSlug && p.subcategoriaSlug !== opts.subcategoriaSlug) return false;
    if (q.length >= 3) {
      const hay = `${p.nome} ${p.categoriaNome} ${p.bio}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });
}

export function interleaveSponsored(list: Profissional[]): Array<
  | { kind: "card"; data: Profissional }
  | { kind: "sponsored"; data: Profissional }
> {
  const sponsored = profissionais.filter((p) => p.tier !== "free");
  const result: Array<
    { kind: "card"; data: Profissional } | { kind: "sponsored"; data: Profissional }
  > = [];
  let sIdx = 0;
  list.forEach((p, i) => {
    result.push({ kind: "card", data: p });
    if ((i + 1) % 5 === 0 && sponsored.length > 0) {
      result.push({ kind: "sponsored", data: sponsored[sIdx % sponsored.length] });
      sIdx++;
    }
  });
  return result;
}