// All portfolio content lives here. Edit this file to update the site.
// Every fact below comes from the resume; nothing is invented.

export type NavItem = { label: string; href: string; id: string };

export type SkillCategory = {
  title: string;
  icon: "database" | "server" | "layout" | "radio" | "wrench" | "layers";
  skills: string[];
};

export type Experience = {
  company: string;
  role: string;
  period: string;
  type?: string;
  highlights: string[];
  tech: string[];
};

export type Project = {
  name: string;
  company: string;
  tagline: string;
  features: string[];
  contribution: string;
  tech: string[];
  diagram: "hierarchy" | "chat" | "api";
  liveUrl?: string;
  githubUrl?: string;
};

export type Education = {
  degree: string;
  institution: string;
  year: string;
  status?: string;
};

export type Stat = { label: string; value: string };

export type FlowIcon =
  | "monitor"
  | "server"
  | "plug"
  | "database"
  | "radio"
  | "user"
  | "users"
  | "calculator"
  | "code"
  | "briefcase"
  | "rocket";

export type FlowNode = { label: string; sub?: string; icon: FlowIcon };

export type HierarchyLevel = {
  code: string;
  title: string;
  whatsapp?: boolean;
  badge?: string;
};

export type DbTile = {
  icon: "table" | "gauge" | "shield" | "code" | "braces" | "plug";
  title: string;
  text: string;
};

export type Strength = {
  icon: "database" | "rocket" | "layers" | "trending" | "brain";
  title: string;
  text: string;
};

export const site = {
  name: "Yogesh Pareek",
  title: ".NET Developer",
  tagline: ".NET Developer | SQL Server | Full Stack Engineer",
  experienceYears: "3+",
  email: "ykp900155@gmail.com",
  phone: "+91-9001554018",
  phoneHref: "tel:+919001554018",
  resumePath: "/Yogesh_Pareek_Resume.pdf",
  resumeFileName: "Yogesh_Pareek_Resume.pdf",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://yogeshpareek.vercel.app",
  // The resume lists no GitHub / LinkedIn / location. Add them here and they
  // will appear automatically in the hero, contact section and footer.
  github: "" as string,
  linkedin: "" as string,
  location: "" as string,
  description:
    ".NET Developer with 3+ years of experience building ASP.NET Core APIs, Angular front-ends and SQL Server databases. Built a live CRM used by 600+ dealers across India.",
};

export const navItems: NavItem[] = [
  { label: "Home", href: "#home", id: "home" },
  { label: "About", href: "#about", id: "about" },
  { label: "Skills", href: "#skills", id: "skills" },
  { label: "Experience", href: "#experience", id: "experience" },
  { label: "Projects", href: "#projects", id: "projects" },
  { label: "Education", href: "#education", id: "education" },
  { label: "Contact", href: "#contact", id: "contact" },
];

export const heroIntro =
  "ASP.NET Core, Angular and SQL Server. I built a live CRM used by 600+ dealers across India.";

export const heroRoles = [
  ".NET Developer",
  "SQL Server Specialist",
  "Full Stack Engineer",
];

export const marqueeItems = [
  "ASP.NET Core",
  "C#",
  "SQL Server",
  "Angular",
  "Dapper ORM",
  "WebSocket",
  "Web API",
  "TypeScript",
  "Stored Procedures",
  "MERGE · TVPs",
  "REST API",
  "Git",
  "Postman",
  "IIS",
];

export const stats: Stat[] = [
  { value: "3+", label: "Years of experience" },
  { value: "600+", label: "Dealers on live CRM" },
  { value: "3", label: "Production projects" },
  { value: "MCA", label: "Currently pursuing" },
];

// Gromax CRM role hierarchy, top (National Sales Head) to bottom (Dealer).
// SH, AM and TM receive the automated WhatsApp reports & reminders.
export const gromaxHierarchy: HierarchyLevel[] = [
  { code: "NSH", title: "National Sales Head" },
  { code: "SH", title: "State Head", whatsapp: true },
  { code: "AM", title: "Area Manager", whatsapp: true },
  { code: "TM", title: "Territory Manager", whatsapp: true },
  { code: "Dealer", title: "Dealers across India", badge: "600+" },
];

// How the pieces of my stack connect (Skills section).
export const architectureFlow: FlowNode[] = [
  { label: "Angular", sub: "Dashboards & UI", icon: "monitor" },
  { label: "ASP.NET Core", sub: "Web API · MVC", icon: "server" },
  { label: "Dapper ORM", sub: "Data access", icon: "plug" },
  { label: "SQL Server", sub: "Procs · MERGE · TVPs", icon: "database" },
];

export const chatFlow: FlowNode[] = [
  { label: "Dealer", sub: "Jawa", icon: "user" },
  { label: "WebSocket", sub: "ASP.NET Core", icon: "radio" },
  { label: "Customer", icon: "users" },
];

export const apiFlow: FlowNode[] = [
  { label: "Client", icon: "monitor" },
  { label: "Web API", sub: "ASP.NET Core", icon: "server" },
  { label: "Dapper", icon: "plug" },
  { label: "SQL Server", icon: "database" },
];

export const aboutSummary =
  "I'm a .NET Developer with 3+ years of experience, strongest in SQL Server design and optimization. I build ASP.NET Core APIs, Angular dashboards and real-time features, and my commerce and finance background keeps my work analytical and detail-focused.";

export const aboutCurrent =
  "At Load Infotech I work on Gromax, a live tractor CRM: backend APIs, SQL Server procedures, Angular dashboards and the WhatsApp utility that sends reports and reminders.";

export const aboutHighlights = [
  { title: "Database depth", text: "Schema, indexing, T-SQL" },
  { title: "Full-stack delivery", text: "API, Angular, WebSocket" },
  { title: "Production impact", text: "Live systems across India" },
  { title: "Analytical mindset", text: "Commerce + engineering" },
];

export const careerFlow: FlowNode[] = [
  { label: "Accounts & Ops", sub: "2019 – 2023", icon: "calculator" },
  { label: "Sivneri System", sub: "Intern · 2023–24", icon: "code" },
  { label: "India Result", sub: "2024 – 2025", icon: "briefcase" },
  { label: "Load Infotech", sub: "2025 – Present", icon: "rocket" },
];

export const dbIntro =
  "The database is where I'm strongest. I design the schema, write the procedures behind business logic and reporting, and tune the queries that dashboards depend on.";

export const dbTiles: DbTile[] = [
  { icon: "table", title: "Schema design", text: "Primary & composite keys" },
  { icon: "gauge", title: "Indexing", text: "Faster queries" },
  { icon: "shield", title: "Transactions", text: "Consistent multi-step updates" },
  { icon: "code", title: "Stored procedures", text: "Business logic & reporting" },
  { icon: "braces", title: "Advanced T-SQL", text: "MERGE · TVPs · Window functions · TVFs · Dynamic SQL" },
  { icon: "plug", title: "Dapper + APIs", text: "SQL Server ↔ ASP.NET Core" },
];

export const skillCategories: SkillCategory[] = [
  {
    title: "Database",
    icon: "database",
    skills: [
      "SQL Server",
      "Stored Procedures",
      "Transactions",
      "Indexing",
      "Query Optimization",
      "Complex JOINs",
      "MERGE",
      "TVPs",
      "Window Functions",
      "TVFs",
      "Dynamic SQL",
    ],
  },
  {
    title: "Backend",
    icon: "server",
    skills: ["C#", "ASP.NET Core", "ASP.NET MVC", "Web API", "Dapper ORM"],
  },
  {
    title: "Frontend",
    icon: "layout",
    skills: ["Angular", "TypeScript", "JavaScript", "HTML5", "CSS3", "Bootstrap"],
  },
  {
    title: "Real-Time",
    icon: "radio",
    skills: ["WebSocket"],
  },
  {
    title: "Tools & IDE",
    icon: "wrench",
    skills: ["Visual Studio", "VS Code", "Git", "GitHub", "Postman", "IIS"],
  },
  {
    title: "Concepts",
    icon: "layers",
    skills: [
      "REST API",
      "MVC Architecture",
      "OOP",
      "SOLID Principles",
      "CRM Development",
    ],
  },
];

export const experiences: Experience[] = [
  {
    company: "Load Infotech",
    role: ".NET Developer",
    period: "Apr 2025 – Present",
    highlights: [
      "Enterprise REST APIs with ASP.NET Core + Dapper",
      "Gromax CRM for 600+ dealers",
      "WhatsApp reports & reminders utility",
      "Real-time WebSocket dealer chat (Jawa)",
      "ABRSM Web APIs on SQL Server",
      "Optimized SQL: MERGE, TVPs, window functions",
      "Angular dashboards & dealer interfaces",
      "Business requirements → scalable solutions",
    ],
    tech: ["ASP.NET Core", "Dapper", "SQL Server", "Angular", "WebSocket", "REST APIs"],
  },
  {
    company: "India Result",
    role: ".NET Developer",
    period: "Mar 2024 – Apr 2025",
    highlights: [
      "ASP.NET Core MVC apps on SQL Server",
      "Table design & indexing for faster queries",
      "Complex JOINs & relational design",
      "Internal business & reporting modules",
      "Code reviews & quality standards",
    ],
    tech: ["ASP.NET Core MVC", "SQL Server", "C#"],
  },
  {
    company: "Sivneri System",
    role: "Software Development Intern",
    period: "Jun 2023 – Feb 2024",
    type: "Online internship",
    highlights: [
      "ASP.NET & C# fundamentals",
      "Basic database operations",
      "Small web modules under mentorship",
    ],
    tech: ["ASP.NET", "C#"],
  },
];

export const projects: Project[] = [
  {
    name: "Gromax Tractor CRM",
    company: "Load Infotech",
    tagline: "Live CRM for 600+ dealers across India",
    features: ["5-level dealer hierarchy", "Role-specific dashboards", "WhatsApp reports & reminders"],
    contribution: "Backend APIs, SQL Server procedures, Angular dashboards and the WhatsApp utility.",
    tech: ["ASP.NET Core Web API", "Angular", "SQL Server", "MERGE", "TVPs", "Dapper"],
    diagram: "hierarchy",
    liveUrl: "https://loadcrm.com/gromaxweb/",
  },
  {
    name: "Real-Time Dealer Chat",
    company: "Load Infotech",
    tagline: "WebSocket chat between Jawa dealers and customers",
    features: ["Persistent connections", "Message broadcasting", "Connection lifecycle"],
    contribution: "Designed and built the chat system end to end.",
    tech: ["ASP.NET Core WebSocket", "Angular", "SQL Server"],
    diagram: "chat",
  },
  {
    name: "ABRSM Project",
    company: "Load Infotech",
    tagline: "Backend Web APIs on SQL Server",
    features: ["RESTful Web APIs", "Dapper data access"],
    contribution: "Developed the backend APIs.",
    tech: ["ASP.NET Core Web API", "SQL Server", "Dapper"],
    diagram: "api",
  },
];

export const education: Education[] = [
  {
    degree: "MCA",
    institution: "University of Technology, Jaipur",
    year: "2025 – 2027 (Expected)",
    status: "Pursuing",
  },
];

// Shown beside the contact form. Each item maps to work listed above.
export const contactTopics = [
  "ASP.NET Core Web APIs",
  "SQL Server design and query tuning",
  "Angular dashboards and CRM interfaces",
  "Real-time features with WebSocket",
];

// Shown as "Key strengths" — the resume lists no formal certifications or awards.
export const strengths: Strength[] = [
  { icon: "database", title: "SQL Server depth", text: "Design, indexing, procedures" },
  { icon: "rocket", title: "Production projects", text: "Used by real businesses" },
  { icon: "layers", title: "Full-stack range", text: "API · Angular · WebSocket" },
  { icon: "trending", title: "Always upskilling", text: "MCA while working full-time" },
  { icon: "brain", title: "Analytical thinking", text: "Commerce & finance roots" },
];
