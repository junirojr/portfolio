// Single source of truth for every piece of copy on the page.

export type ProjectPreview =
  | { kind: "image"; src: string; alt: string }
  | { kind: "terminal"; title: string; lines: string[]; footnote: string };

export type Project = {
  name: string;
  category: string;
  description: string;
  stack: string[];
  liveUrl?: string;
  codeUrl?: string;
  preview?: ProjectPreview;
};

export type JobProject = {
  name: string;
  description: string;
  stack: string[];
};

export type Job = {
  period: string;
  role: string;
  company: string;
  summary: string;
  projects?: JobProject[];
};

export const profile = {
  name: "Manoel Osmi",
  fullName: "Manoel Osmi de Sousa Júnior",
  heroLines: ["Manoel", "Osmi"],
  role: "Desenvolvedor Full Stack",
  tagline: "Desenvolvedor full stack. Construo produtos web do back ao front.",
  heroLabel: "Portfólio / 2026",
  portrait: {
    src: "/manoel.png",
    alt: "Retrato de Manoel Osmi sorrindo, de blusa preta, em fundo laranja",
  },
  location: "São Paulo, SP",
  footerRole: "Desenvolvedor Full Stack",
  copyrightYear: 2026,
};

export const navigation = [
  { label: "Sobre", href: "#sobre" },
  { label: "Projetos", href: "#projetos" },
  { label: "Experiência", href: "#experiencia" },
  { label: "Contato", href: "#contato" },
];

export const about = {
  title: "Sobre mim",
  summary:
    "Do banco de dados à interface, com foco em código simples e entregas que dá para verificar.",
  stackLabel: "Stack principal",
  stack: [
    "React",
    "Next.js",
    "TypeScript",
    ".NET",
    "C#",
    "FastEndpoints",
    "SQL Server",
    "MongoDB",
    "Azure",
    "Docker",
    "OpenTelemetry",
  ],
  lead: "Sou desenvolvedor full stack na BNP Soluções em TI. Construo sistemas web para o setor público, e nas horas vagas faço mapas 3D e jogos que rodam no navegador.",
  paragraphs: [
    "No trabalho, atuo de ponta a ponta: APIs em .NET 8 com FastEndpoints, front-ends em Next.js, React e Ant Design, dados em SQL Server e MongoDB, deploy por CI/CD no Azure DevOps e observabilidade com OpenTelemetry.",
    "Fora dele, uso projetos pessoais para explorar o que o dia a dia não pede. Renderizei os 5.571 municípios do Brasil em 3D com Three.js, montei um cubo mágico em Unity WebGL com backend .NET e estou construindo meu próprio assistente financeiro.",
    "Também uso agentes de IA no desenvolvimento, com o trabalho dividido em funções claras, escopo fechado por tarefa e revisão antes de cada entrega.",
    "Sou formado em Engenharia da Computação pela FMU, depois de oito semestres de Engenharia Aeronáutica na Unesp. Antes do código, trabalhei com importação e tive meu próprio e-commerce, o que me deu visão de negócio e contato direto com usuários e fornecedores.",
  ],
};

export const projects: {
  title: string;
  featured: Project;
  pair: [Project, Project];
  inline: Project;
  closingNote: string;
} = {
  title: "Projetos pessoais",
  featured: {
    name: "Brasil em Relevo",
    category: "Visualização de dados em 3D",
    description:
      "Os 5.571 municípios do Brasil em relevo 3D, com altura proporcional a indicadores do IBGE e a resultados eleitorais do TSE. Navegação por estado, visão nacional com menos de 150 KB e testes E2E e de acessibilidade com axe-core.",
    stack: ["JavaScript", "Three.js", "Playwright", "Dados do IBGE e do TSE"],
    liveUrl: "https://junirojr.github.io/brasil-em-relevo/",
    codeUrl: "https://github.com/junirojr/brasil-em-relevo",
    preview: {
      kind: "image",
      src: "/projects/brasil-em-relevo.png",
      alt: "Mapa do Brasil em 3D com os estados em relevo proporcional a um indicador",
    },
  },
  pair: [
    {
      name: "Financ.ia",
      category: "Finanças pessoais",
      description:
        "Assistente financeiro pessoal que junta o controle do que já foi gasto com a previsão do que vem: fluxo de caixa, sobra prevista, dívidas e parcelas.",
      stack: [".NET 10", "FastEndpoints", "EF Core", "PostgreSQL", "Next.js 15"],
      preview: {
        kind: "terminal",
        title: "financ-ia/",
        lines: [
          "apps/backend   .NET 10 + FastEndpoints + EF Core",
          "apps/ui        Next.js 15 + Tailwind",
          "docs/          planejamento, arquitetura, ADRs",
          "tasks/         decomposição do MVP",
        ],
        footnote: "docker compose up -d   # PostgreSQL 16",
      },
    },
    {
      name: "Cubo Mágico",
      category: "Jogo 3D",
      description:
        "Cubo mágico 3x3 jogável no navegador, feito em Unity WebGL, com backend .NET para estatísticas, progressão e ranking, organizado em DDD e vertical slices.",
      stack: ["Unity", "WebGL", "C#", ".NET"],
      codeUrl: "https://github.com/junirojr/cubo-magico",
    },
  ],
  inline: {
    name: "Pula, Giu Giu!",
    category: "Jogo de navegador",
    description:
      "Jogo de plataforma em que a Giu pula de café em café. Feito em JavaScript puro, sem engine nem build.",
    stack: ["JavaScript", "HTML", "CSS"],
    liveUrl: "https://junirojr.github.io/jump-game/",
    codeUrl: "https://github.com/junirojr/jump-game",
  },
  closingNote: "Mais projetos em breve.",
};

export const experience: { title: string; summary: string; jobs: Job[] } = {
  title: "Experiência",
  summary:
    "Desenvolvedor de software desde maio de 2026. Antes do código, importação e e-commerce.",
  jobs: [
    {
      period: "Mai 2026 — Atual",
      role: "Desenvolvedor de Software Júnior",
      company: "BNP Soluções em TI",
      summary:
        "Atuo do backend ao frontend em quatro produtos web, com pull requests revisados, pipelines de CI/CD no Azure DevOps, Docker e testes com Jest, Vitest e Playwright.",
      projects: [
        {
          name: "Agenda cultural pública",
          description:
            "Site público, painel administrativo e clube de benefícios. Implementei inscrição e edição de formulários com protocolo sequencial anual, permissões por perfil, exportação para planilhas e a vitrine de artistas com mapa 3D, filtros e rolagem infinita.",
          stack: [".NET 8", "FastEndpoints", "Next.js", "React", "Ant Design", "Three.js"],
        },
        {
          name: "Portal da Transparência",
          description:
            "Páginas guiadas por CMS e blocos do editor visual Puck no portal de um órgão público, incluindo a atualização de segurança do Next.js.",
          stack: ["Next.js", "React", "Puck", ".NET"],
        },
        {
          name: "Plataforma interna de conhecimento",
          description: "Busca facetada e telemetria de ranking.",
          stack: [".NET 8", "MongoDB", "Azure Blob Storage"],
        },
        {
          name: "Observabilidade",
          description:
            "Traces, logs e métricas com OpenTelemetry em APIs .NET e em um bot que integra Azure DevOps, GitHub e Discord.",
          stack: ["OpenTelemetry", ".NET", "Node.js", "TypeScript"],
        },
      ],
    },
    {
      period: "Out 2023 — Fev 2026",
      role: "Auxiliar de Importação",
      company: "Trimaf Triângulo Materiais Gráficos",
      summary:
        "Comecei como estagiário e fui efetivado em outubro de 2024. Analisei dados comerciais e de estoque para decisões de compra, automatizei com Python a extração de relatórios do ERP Uniplus e conduzi cotações direto com fornecedores.",
    },
    {
      period: "Nov 2022 — Out 2023",
      role: "Empreendedor de e-commerce",
      company: "Caminho das Compras, negócio próprio",
      summary:
        "Geri uma loja online de produtos para casa, do catálogo à logística, com campanhas no Google Ads e no Facebook Ads ajustadas por métricas de desempenho.",
    },
  ],
};

export const contact = {
  label: "Disponibilidade para novos projetos",
  title: "Vamos conversar",
  email: "manoelosmi@gmail.com",
  links: [
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/manoelosmisousajunior/",
    },
    { label: "GitHub", href: "https://github.com/junirojr" },
  ],
  // The PDF must exist at /public/curriculo-manoel-osmi.pdf
  resume: {
    label: "Baixar currículo (PDF)",
    href: "/curriculo-manoel-osmi.pdf",
    fileName: "Curriculo-Manoel-Osmi.pdf",
  },
};
