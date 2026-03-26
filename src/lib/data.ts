export const projects = [
  {
    id: "pleadv",
    category: "legal tech",
    title: "Pleadv",
    description:
      "SaaS para gestão de escritórios de advocacia — controle de prazos, documentos e clientes com foco em produtividade e simplicidade.",
    stack: ["Next.js", "TypeScript", "Prisma", "PostgreSQL", "Tailwind CSS"],
    href: "#",
  },
  {
    id: "mcp-tjpr",
    category: "integração",
    title: "MCP TJPR",
    description:
      "Servidor MCP para integração com o Tribunal de Justiça do Paraná — consulta processual automatizada via Model Context Protocol.",
    stack: ["TypeScript", "MCP SDK", "Node.js", "REST API"],
    href: "#",
  },
  {
    id: "design-system",
    category: "design",
    title: "Design System",
    description:
      "Sistema de componentes acessíveis construído em React com tokens de design sincronizados do Figma. Documentação interativa em Storybook.",
    stack: ["React", "TypeScript", "Figma", "Storybook", "CSS Variables"],
    href: "#",
  },
] as const;

export const skills = {
  Desenvolvimento: [
    "TypeScript",
    "React / Next.js",
    "Node.js",
    "Prisma",
    "PostgreSQL",
    "REST / GraphQL",
    "Git",
    "Tailwind CSS",
  ],
  Design: [
    "Figma",
    "Design Systems",
    "UI / UX",
    "Prototipagem",
  ],
  Direito: [
    "Direito Digital",
    "Legal Tech",
    "LGPD",
    "Processo Civil",
  ],
} as const;

export const posts = [
  {
    date: "em breve",
    title: "Por que advogados deveriam aprender a programar",
    category: "opinião",
  },
  {
    date: "em breve",
    title: "Construindo um MCP Server do zero",
    category: "tutorial",
  },
  {
    date: "em breve",
    title: "Design systems para devs solo",
    category: "design",
  },
] as const;

export const socials = {
  github: "https://github.com/yagomatsura",
  linkedin: "https://linkedin.com/in/yagomatsura",
  email: "yago@matsura.dev",
} as const;
