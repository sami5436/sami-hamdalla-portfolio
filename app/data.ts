export type Experience = {
  company: string;
  role: string;
  dates: string;
  current?: boolean;
};

export const experience: Experience[] = [
  {
    company: "NASA",
    role: "Software Engineer Intern",
    dates: "Jan 2025 — Present",
    current: true,
  },
  {
    company: "University of Houston",
    role: "Teaching Assistant, C++",
    dates: "Aug 2024 — Present",
  },
  {
    company: "Apache Corporation",
    role: "Software Engineer Intern",
    dates: "May — Aug 2025",
  },
  {
    company: "ExxonMobil",
    role: "Cloud Engineer Intern",
    dates: "May — Aug 2024",
  },
  {
    company: "I2E Consulting",
    role: "Software Engineer Intern",
    dates: "May — Aug 2023",
  },
];

export type Project = {
  name: string;
  blurb: string;
  tech: string[];
  href?: string;
};

export const projects: Project[] = [
  {
    name: "RegGuard AI",
    blurb: "RAG platform for oil & gas emissions compliance.",
    tech: ["LangGraph", "FAISS", "Ollama", "Streamlit"],
  },
  {
    name: "ContextCore",
    blurb: "Natural-language queries over a Neo4j supply-chain graph.",
    tech: ["Next.js", "Neo4j", "dbt", "Ollama"],
  },
  {
    name: "Dreamlandia",
    blurb: "Full-stack CRUD app backed by Azure SQL.",
    tech: ["React", "Node.js", "Azure SQL"],
  },
];
