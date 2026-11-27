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

export type ExperienceItem = {
  period: string;
  title: string;
  context: string;
  summary: string;
  stack: string[];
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
  location: "Brasil",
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
    "Three.js",
  ],
  lead: "Sou desenvolvedor full stack na BNP Soluções. Construo portais públicos e ferramentas internas, e nas horas vagas faço mapas 3D e jogos que rodam no navegador.",
  paragraphs: [
    "No trabalho, atuo de ponta a ponta: APIs em .NET com FastEndpoints e Entity Framework, front-ends em Next.js e React, dados em SQL Server e MongoDB, tudo rodando na Azure.",
    "Fora dele, uso projetos pessoais para explorar o que o dia a dia não pede. Renderizei os 5.571 municípios do Brasil em 3D com Three.js, montei um cubo mágico em Unity WebGL com backend .NET e estou construindo meu próprio assistente financeiro.",
    "Também uso agentes de IA no desenvolvimento, com o trabalho dividido em funções claras, escopo fechado por tarefa e revisão antes de cada entrega.",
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
      "Os 27 estados e 5.571 municípios do Brasil em relevo 3D, com altura proporcional a indicadores do IBGE e drill-down por estado. A visão nacional carrega com menos de 150 KB e a malha inteira sai em um único draw call.",
    stack: ["JavaScript", "Three.js", "WebGL", "Dados do IBGE"],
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

export const experience: {
  title: string;
  summary: string;
  items: ExperienceItem[];
} = {
  title: "Experiência",
  summary:
    "Projetos em que trabalho na BNP Soluções, de portais públicos a ferramentas internas do time.",
  items: [
    {
      period: "Nov 2026 — Presente",
      title: "Agenda Viva",
      context: "BNP Soluções",
      summary:
        "Plataforma de agenda cultural com portal público, painel administrativo, clube de benefícios, funções serverless e infraestrutura como código. Atuo no backend e nos dois front-ends.",
      stack: [".NET 8", "FastEndpoints", "SQL Server", "Next.js", "Azure"],
    },
    {
      period: "Jul 2026 — Nov 2026",
      title: "Portal da Transparência",
      context: "BNP Soluções",
      summary:
        "Portal público montado por blocos de CMS, com page builder no painel administrativo. Entreguei agenda, banner de convocações, consulta de processos, busca no CMS e anexo de atas.",
      stack: [".NET 9", "FastEndpoints", "EF Core", "SQL Server", "Next.js"],
    },
    {
      period: "Ago 2026 — Set 2026",
      title: "Screen Share",
      context: "BNP Soluções",
      summary:
        "Compartilhamento de tela por link, com criptografia ponta a ponta, sem instalar nada.",
      stack: ["TypeScript", "React", "Fastify", "LiveKit"],
    },
    {
      period: "Ago 2026 — Set 2026",
      title: "DevID",
      context: "BNP Soluções",
      summary:
        "Bot de Discord que integra o servidor do time ao Azure DevOps e ao GitHub: sincroniza work items, pull requests, builds e releases, automatiza a daily e expõe ferramentas de IA via MCP.",
      stack: ["TypeScript", "discord.js", "Koa", "MongoDB", "Azure OpenAI"],
    },
    {
      period: "Jun 2026 — Set 2026",
      title: "SPOT",
      context: "BNP Soluções",
      summary:
        "Plataforma interna de conhecimento da empresa, com workspaces e documentos curados como fonte única de verdade.",
      stack: [".NET 8", "FastEndpoints", "MongoDB", "Next.js"],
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
