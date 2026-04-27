import { Locale, TranslationContent } from "@/types";

export const DEFAULT_LOCALE: Locale = "pt-BR";

export const SUPPORTED_LOCALES: { code: Locale; label: string }[] = [
  { code: "pt-BR", label: "PT" },
  { code: "en", label: "EN" },
];
const skillsPt = [
  "Python",
  "JavaScript",
  "React JS",
  "N8N",
  "APIs REST",
  "PHP",
  "HTML",
  "CSS",
  "PostgreSQL",
  "MySQL",
  "SQL",
];

const skillsEn = [
  "Python",
  "JavaScript",
  "React JS",
  "N8N",
  "REST APIs",
  "PHP",
  "HTML",
  "CSS",
  "PostgreSQL",
  "MySQL",
  "SQL",
];

export const TRANSLATIONS: Record<Locale, TranslationContent> = {
  "pt-BR": {
    sections: {
      about: "Sobre",
      projects: "Projetos em Destaque",
      experience: "Experiencia Profissional",
      stack: "Stack Tecnica",
      education: "Formacao",
      languages: "Idiomas",
    },
    hero: {
      name: "Larissa Melo",
      role: "Estagiária de IA e Automação",
      nationality: "Brasileira ",
      location: "Pará de Minas, Brasil",
      phone: "+55 (37) 99818-6390",
      email: "larissamelolarissa@gmail.com",
      about: [
        "Sou graduada em Gestão de TI e estudante de Engenharia de Software, com experiência no setor financeiro e atuação em IA e automação. Resolvo problemas transformando processos manuais e complexos em soluções eficientes e orientadas a dados.",
        "Tenho como foco o desenvolvimento de automações e aplicações com IA, utilizando Python, JavaScript, SQL, APIs REST e ferramentas como N8N. Trabalho com agentes autônomos e integrações, sempre priorizando soluções escaláveis e bem estruturadas.",
        "Gero impacto ao aumentar a eficiência operacional, reduzir custos e otimizar fluxos. Atuo com proatividade e visão de negócio, contribuindo para resultados concretos e evolução técnica contínua.",
      ],
    },
    actions: {
      visitProject: "Visitar projeto",
      languageLabel: "Idioma",
    },
    projects: [
      {
        id: "project-one",
        title: "Portfolio simples",
        url: "https://sarahfsantos.netlify.app/",
        tagline: "Apresentação clara e objetiva de projetos e habilidades.",
        description:
          "Desenvolvimento de um portfólio pessoal para apresentar projetos, habilidades e informações profissionais de forma simples, responsiva e acessível.",
        bullets: [
          "Construído com HTML, CSS e JavaScript, com foco em design responsivo e boa experiência do usuário.",
          "Desafio em estruturar um layout limpo e adaptável para diferentes dispositivos, resolvido com CSS flexbox e media queries.",
          "Resultado: presença online profissional e centralizada para compartilhamento de projetos e networking.",
        ],
      },
      {
        id: "project-two",
        title: "Portfólio com área administrativa",
        url: "https://jadepereira.com.br/",
        tagline: "Portfólio dinâmico com gestão de conteúdo.",
        description:
          "Desenvolvimento de um portfólio com área administrativa para gerenciamento de projetos, experiências e informações do currículo em tempo real.",
        bullets: [
          "Construído com PHP puro, HTML, CSS e banco de dados, com funcionalidades completas de CRUD.",
          "Desafio em criar uma área admin funcional e segura, resolvido com validações, organização de código e controle de acesso.",
          "Deploy com configuração de domínio e acesso via SSH, permitindo atualizações rápidas e centralizadas do conteúdo.",
        ],
      },
      {
        id: "project-three",
        title: "Plataforma de Músicas (React JS)",
        url: "https://github.com/larissml/Projeto-UIMobileFirst",
        tagline: "Interface moderna de player com foco em responsividade.",
        description:
          "Desenvolvimento da interface de uma plataforma de músicas em React JS, com layout responsivo, organização em grid próprio e foco na experiência visual do usuário.",
        bullets: [
          "Construído com React JS, CSS3, Flexbox e sistema de grid desenvolvido do zero (sem uso de grid de bibliotecas).",
          "Desafio em criar um layout totalmente responsivo e um grid próprio, resolvido com abordagem mobile-first, media queries e estrutura personalizada de rows e cols.",
          "Resultado: interface organizada, adaptável a múltiplos dispositivos e aplicação prática de conceitos avançados de front-end.",
        ],
      },
    ],
    experiences: [
      {
        company: "Zappts",
        location: "Remoto",
        role: "Estagiária em Inteligência Artificial & Agentes Autônomos",
        period: "11/2025 - Presente",
        bullets: [
          "Automação de processos utilizando N8N, com foco em eficiência operacional e redução de tarefas manuais.",
          "Integração de APIs REST e serviços da Google Cloud Platform com uso de JavaScript e Python.",
          "Desenvolvimento de agentes de IA e soluções com RAG para automação, atendimento e suporte à decisão.",
        ],
      },
      {
        company: "Sicoob Credirural",
        location: "Presencial",
        role: "Assistente Administrativo",
        period: "09/2021 - 10/2025",
        bullets: [
          "Gestão de rotinas de compensação e contas correntes no setor administrativo.",
          "Suporte técnico e operacional aos sistemas utilizados nas operações bancárias.",
          "Controle e organização de contas correntes, garantindo precisão e consistência das informações.",
          "Otimização de processos administrativos e melhoria de fluxos internos de trabalho.",
          "Garantia de conformidade das operações com normas e procedimentos internos.",
          "Apoio a diferentes setores na resolução de demandas operacionais e rotinas diárias.",
        ],
      },
      {
        company: "Sicoob Credirural",
        location: "Presencial",
        role: "Assistente de TI",
        period: "09/2021 - 09/2022",
        bullets: [
          "Suporte técnico aos colaboradores, auxiliando na resolução de dúvidas e problemas em sistemas internos da rede Sicoob.",
          "Atuação em sistemas bancários como cobrança, compensação e demais serviços operacionais críticos.",
          "Participação em iniciativas de Segurança da Informação, contribuindo com boas práticas e melhorias de proteção de dados.",
          "Apoio na melhoria de procedimentos tecnológicos e na estabilidade dos sistemas utilizados na operação.",
        ],
      },
    ],
    skills: skillsPt,
    education: {
      institution: ["Instituto INFNET", "FAPAM"],
      degree: [
        "Engenharia de Software / Bacharelado",
        "Gestão de TI / Tecnólogo",
      ],
      date: ["12/2028", "07/2025"],
      languages: [
        { name: "Portugues", level: "Nativo" },
        { name: "Ingles", level: "Avancado" },
      ],
    },
    footer: {
      copyright: "© 2026 Larissa Melo",
      role: "Intern",
    },
  },

  en: {
    sections: {
      about: "About",
      projects: "Featured Projects",
      experience: "Professional Experience",
      stack: "Technical Stack",
      education: "Education",
      languages: "Languages",
    },
    hero: {
      name: "Larissa Melo",
      role: "AI & Automation Intern",
      nationality: "Brazilian",
      location: "Pará de Minas, Brazil",
      phone: "+55 (37) 99818-6390",
      email: "larissamelolarissa@gmail.com",
      about: [
        "I hold a degree in IT Management and am currently studying Software Engineering, with experience in the financial sector and work in AI and automation. I solve problems by transforming manual and complex processes into efficient, data-driven solutions.",
        "My focus is on developing automation and AI applications using Python, JavaScript, SQL, REST APIs, and tools such as N8N. I work with autonomous agents and integrations, always prioritizing scalable and well-structured solutions.",
        "I generate impact by improving operational efficiency, reducing costs, and optimizing workflows. I work proactively with a business-oriented mindset, contributing to concrete results and continuous technical growth.",
      ],
    },
    actions: {
      visitProject: "Visit project",
      languageLabel: "Language",
    },
    projects: [
      {
        id: "project-one",
        title: "Simple Portfolio",
        url: "https://sarahfsantos.netlify.app/",
        tagline: "Clear and objective presentation of projects and skills.",
        description:
          "Development of a personal portfolio to present projects, skills, and professional information in a simple, responsive, and accessible way.",
        bullets: [
          "Built with HTML, CSS, and JavaScript, focusing on responsive design and good user experience.",
          "Challenge in structuring a clean and adaptable layout for different devices, solved with flexbox and media queries.",
          "Result: professional online presence centralized for sharing projects and networking.",
        ],
      },
      {
        id: "project-two",
        title: "Portfolio with Admin Area",
        url: "https://jadepereira.com.br/",
        tagline: "Dynamic portfolio with content management.",
        description:
          "Development of a portfolio with an admin area to manage projects, experiences, and resume information in real time.",
        bullets: [
          "Built with pure PHP, HTML, CSS, and database integration with full CRUD functionality.",
          "Challenge in creating a functional and secure admin area, solved with validation, code organization, and access control.",
          "Deployment with domain configuration and SSH access, enabling fast and centralized content updates.",
        ],
      },
      {
        id: "project-three",
        title: "Music Platform (React JS)",
        url: "https://github.com/larissml/Projeto-UIMobileFirst",
        tagline: "Modern music player interface focused on responsiveness.",
        description:
          "Development of a music platform interface in React JS with responsive layout, custom grid system, and focus on user experience.",
        bullets: [
          "Built with React JS, CSS3, Flexbox, and a custom grid system (without library grids)",
          "Challenge in creating a fully responsive layout and custom grid, solved with mobile-first approach, media queries, and custom row/column structure.",
          "Result: organized interface, adaptable to multiple devices, applying advanced front-end concepts.",
        ],
      },
    ],
    experiences: [
      {
        company: "Zappts",
        location: "Remote",
        role: "AI & Autonomous Agents Intern",
        period: "11/2025 - Present",
        bullets: [
          "Process automation using N8N, focusing on operational efficiency and reduced manual tasks.",
          "Integration of REST APIs and Google Cloud Platform services using JavaScript and Python.",
          "Development of AI agents and RAG-based solutions for automation, support, and decision-making.",
        ],
      },
      {
        company: "Sicoob Credirural",
        location: "On-site",
        role: "Administrative Assistant",
        period: "09/2021 - 10/2025",
        bullets: [
          "Managed compensation and checking account routines in the administrative department.",
          "Technical and operational support for banking systems used in daily operations.",
          "Controlled and organized checking accounts, ensuring accuracy and consistency of information.",
          "Optimized administrative processes and improved internal workflows.",
          "Ensured compliance with internal policies and procedures.",
          "Supported multiple teams in resolving operational demands.",
        ],
      },
      {
        company: "Sicoob Credirural",
        location: "On-site",
        role: "IT Assistant",
        period: "09/2021 - 09/2022",
        bullets: [
          "Provided technical support to employees, solving issues in internal Sicoob systems.",
          "Worked with banking systems such as billing, compensation, and other critical operations.",
          "Participated in Information Security initiatives, contributing to data protection improvements.",
          "Supported improvements in technological procedures and system stability.",
        ],
      },
    ],
    skills: skillsEn,
    education: {
      institution: ["INFNET Institute", "FAPAM"],
      degree: [
        "Software Engineering / Bachelor's Degree",
        "IT Management / Associate Degree",
      ],
      date: ["12/2028", "07/2025"],
      languages: [
        { name: "Portuguese", level: "Native" },
        { name: "English", level: "Advanced" },
      ],
    },
    footer: {
      copyright: "© 2026 Larissa Melo",
      role: "AI Intern",
    },
  },
};

export const normalizeLocale = (value?: string | null): Locale => {
  const lang = (value ?? "").toLowerCase();
  if (lang.startsWith("pt")) return "pt-BR";
  if (lang.startsWith("en")) return "en";
  return DEFAULT_LOCALE;
};
