export const NAV = ["Home", "Services", "Work", "Process", "Contact"] as const;

export const HERO = {
  tagline: "AI PRODUCT STUDIO",
  title: "AVIORA",
  sub: "WE BUILD WHAT'S NEXT",
  desc: "SaaS, RAG & automation, web design and upkeep — engineered, shipped, and maintained by Aviora.",
  primary: "Initialize",
  secondary: "Our Services",
};

export const SERVICES = [
  { code: "01", name: "Website Packages", desc: "Design + build, fast and modern." },
  { code: "02", name: "RAG Packages", desc: "Private retrieval over your documents." },
  { code: "03", name: "AI Memory Systems", desc: "Intelligence that remembers your work." },
  { code: "04", name: "Automation", desc: "Pipelines that run the repetitive for you." },
  { code: "05", name: "SaaS", desc: "Full products, from idea to ship." },
  { code: "06", name: "Maintenance & Upkeep", desc: "We keep what we build alive." },
];

export const ORCHESTRATION = {
  index: "PROJECT_01",
  title: "Agent Orchestration",
  desc: "A multi-agent system: hybrid local + free-cloud routing, semantic memory, agent-to-agent delegation, and a planner that turns goals into steps.",
  nodes: ["router", "planner", "memory", "research", "writer", "broker"],
};

export const MEMORY = {
  index: "PROJECT_02",
  title: "AI Memory System",
  headline: "Private Intelligence.\nBuilt Around You.",
  body: "Not another AI. An intelligence that remembers — every project, every decision, every lesson. Stored. Connected. Remembered.",
  pipeline: ["Project", "Experience", "Skill", "Pattern", "Intelligence"],
};

export const PROCESS = [
  "Initializing... Discovery",
  "Loading... Build",
  "Deploying... Ship",
  "Monitoring... Maintain",
];

export const STACK = [
  "Next.js", "React Three Fiber", "RAG / Vector Search", "Local + Cloud LLMs",
  "Automation Pipelines", "TypeScript", "Python", "TLS 1.3",
];

export const CONTACT = {
  bookingUrl: "#", // TODO: user provides Calendly link
  whatsapp: "https://wa.me/917498257173",
  email: "harshnsawant@gmail.com",
};

export const FOOTER = { founders: "Two founders · Aviora", status: "SYS//ONLINE · UPTIME 99.9%" };
