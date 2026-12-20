/**
 * All the text on the site lives here: page sections, terminal and SQL tables.
 * Leave a link's `href` out (or empty) and its button is hidden everywhere.
 */

export type Link = { label: string; href?: string };

export type Project = {
  /** What visitors type after `open` in the terminal. */
  slug: string;
  title: string;
  state: "live" | "complete" | "in progress";
  /** Extra word shown after the state, e.g. "learning". */
  note?: string;
  tech: string[];
  summary: string;
  links: Link[];
  /** Preview in public/projects, saved as <name>-800.webp and <name>-1440.webp. Without one, a text cover is drawn. */
  image?: { name: string; alt: string };
  /** A public login that visitors can use. Never put a private account here: this is shown on the page. */
  demo?: { email: string; password: string; note: string };
  /** Set to true to leave the project out of the page, the terminal and the SQL tables. */
  hidden?: boolean;
};

export type SkillGroup = { name: string; learning?: boolean; skills: string[] };

export type Experience = {
  title: string;
  organisation: string;
  start: number;
  end: number;
  kind: "education" | "work" | "training";
  summary: string;
  link?: Link;
};

export const site = {
  title: "Ayo Akindele: Full-stack, Cloud & Security",
  description:
    "Portfolio of Ayo Akindele, an MSc Information Systems student in Portsmouth, UK, who builds full-stack web apps and works with cloud, security and data.",
};

export const person = {
  name: "Ayo Akindele",
  tagline: "// full-stack · cloud · security · data",
  headline: "I build web apps, run them on the cloud and keep them secure.",
  intro:
    "I'm Ayo, an MSc Information Systems student at the University of Portsmouth. I build full-stack web apps, work with cloud and security, analyse data, and I'm learning to build AI agents.",
  availability: "Open to graduate, junior and part-time roles",
  location: "Portsmouth, UK",
  photo: { src: "/ayo.jpg", alt: "Portrait of Ayo Akindele" },
  cv: { label: "Download CV", href: "/Ayo-Akindele-CV.pdf" },
};

export const about = {
  paragraphs: [
    "I'm studying for an MSc in Information Systems (2026–2027). My dissertation looks at how well the security tools built into AWS, Azure and Google Cloud help small and medium-sized businesses meet NIST CSF 2.0 and ISO/IEC 27001:2022.",
    "I'm an AWS Certified Cloud Practitioner and completed a cloud apprenticeship at ALX Africa in 2023.",
    "Before moving into tech I spent more than 10 years in brand, marketing and communications, including at Huawei and HONOR. It taught me to explain technical work clearly to people who aren't technical.",
  ],
};

export const skillGroups: SkillGroup[] = [
  {
    name: "Web",
    skills: ["JavaScript", "TypeScript", "React", "Node.js", "Express", "REST APIs", "HTML/CSS", "Git"],
  },
  {
    name: "Cloud & security",
    skills: [
      "AWS (Cloud Practitioner)",
      "Azure",
      "Google Cloud",
      "NIST CSF 2.0",
      "ISO/IEC 27001",
    ],
  },
  { name: "Data", skills: ["PostgreSQL", "SQL", "Tableau", "Data cleaning", "Dashboards"] },
  { name: "AI", learning: true, skills: ["Building AI agents with tool use", "Prompt design"] },
  { name: "UX", skills: ["User research", "Personas", "Prototyping", "Heuristic evaluation"] },
];

const allProjects: Project[] = [
  {
    slug: "stockflow",
    title: "StockFlow",
    state: "live",
    tech: ["React", "Express", "PostgreSQL", "Mantine"],
    summary:
      "An inventory system for products, warehouses, purchase orders and sales orders. Stock is calculated from a ledger of movements and locked during changes, so it can't be oversold. The server enforces admin, manager and staff roles for each warehouse.",
    links: [
      { label: "Live app", href: "https://stockflows.top" },
      { label: "Demo & code", href: "https://github.com/ayokindle/stockflow-demo" },
    ],
    demo: {
      email: "demo@stockflows.top",
      password: "Test12User34==",
      note: "Everyone shares this manager account, so please don't enter real personal details.",
    },
    image: { name: "stockflow", alt: "StockFlow dashboard showing stock value, categories and warehouses" },
  },
  {
    slug: "chi-oma",
    title: "Chi & Oma: full-stack booking app",
    state: "complete",
    tech: ["Node.js", "Express", "PostgreSQL", "bcrypt"],
    summary:
      "A restaurant site with customer accounts, table reservations and an admin panel. It started as a static site, and I rebuilt it with a REST API, sessions, role checks and escaped output.",
    links: [
      { label: "Source", href: "https://github.com/ayokindle/chi-oma-restaurant-fullstack" },
      { label: "Static site", href: "https://chi-oma-restaurant.vercel.app/" },
    ],
    image: { name: "chi-oma", alt: "Chi & Oma home page with a table of Nigerian dishes" },
  },
  {
    slug: "data-viz",
    title: "Data visualisation portfolio",
    state: "live",
    tech: ["Tableau"],
    summary:
      "Seven published vizzes, including an interactive dashboard that sets Metropolitan Police custody outcomes in London against 2021 Census data.",
    links: [
      { label: "Tableau Public", href: "https://public.tableau.com/app/profile/ayo.akindele8699/vizzes" },
    ],
    image: { name: "tableau", alt: "Published visualisations on Ayo's Tableau Public profile" },
  },
  {
    slug: "cloud-compliance",
    title: "Cloud security compliance for SMEs",
    state: "in progress",
    note: "MSc dissertation",
    tech: ["AWS", "Azure", "Google Cloud", "NIST CSF 2.0", "ISO 27001"],
    summary:
      "My dissertation assesses the native security tools on AWS, Azure and Google Cloud, and how far they help small and medium-sized businesses comply with NIST CSF 2.0 and ISO/IEC 27001:2022.",
    links: [],
  },
  {
    slug: "compliance-agent",
    title: "AWS compliance agent (AI)",
    state: "in progress",
    note: "learning",
    tech: ["Python", "AWS", "AI agent with tool use"],
    summary:
      "An AI agent that reads an AWS account's security settings, checks them against the NIST CSF 2.0 and ISO 27001 controls from my dissertation, and explains the gaps and fixes in plain English.",
    links: [],
  },
  {
    slug: "scooter-rental",
    title: "Scooter Rental Database",
    state: "complete",
    tech: ["PostgreSQL", "EER modelling"],
    summary:
      "A 19-table database with supertype and subtype users, business rules enforced as constraints, and analytical SQL using joins and window functions. A two-person project.",
    links: [{ label: "Source", href: "https://github.com/ayokindle/scooter-rental-database" }],
  },
  {
    slug: "exhibition-app",
    hidden: true,
    title: "Show Exhibition App: UX design",
    state: "complete",
    tech: ["Personas", "Task analysis", "Prototyping", "Heuristic evaluation"],
    summary: "A wayfinding app for a 100,000-visitor show, designed for mobile and kiosks.",
    links: [],
  },
];

/** The projects visitors can see. */
export const projects = allProjects.filter((p) => !p.hidden);

/** Newest first. */
export const experience: Experience[] = [
  {
    title: "MSc Information Systems",
    organisation: "University of Portsmouth",
    start: 2026,
    end: 2027,
    kind: "education",
    summary: "Dissertation on cloud security tools and compliance for small and medium-sized businesses.",
  },
  {
    title: "Brand Manager",
    organisation: "HONOR",
    start: 2024,
    end: 2026,
    kind: "work",
    summary: "Coordinated product launches, tracked marketing budgets and reported results to management.",
  },
  {
    title: "Cloud apprenticeship",
    organisation: "ALX Africa",
    start: 2023,
    end: 2023,
    kind: "training",
    summary: "Focused on AWS services and the fundamentals of cloud infrastructure.",
  },
  {
    title: "Marketing communications and design",
    organisation: "Huawei",
    start: 2018,
    end: 2022,
    kind: "work",
    summary: "Ran online and offline campaigns, and improved website content and SEO.",
  },
  {
    title: "Earlier communications, design and journalism roles",
    organisation: "WHET Media, Colvi, Studio24, Transsion, AVIAN Media, Anambra Broadcasting Service and Silverbird",
    start: 2013,
    end: 2024,
    kind: "work",
    summary: "Newsletters, brochures and social media for agency clients, retail and event design, and news reporting for broadcast. Began with a video editing and graphics internship at Silverbird in 2013.",
    link: { label: "Earlier design work on Behance", href: "https://www.behance.net/kindleayo" },
  },
];

export const contact = {
  closing: "Let's build something.",
  intro: "Hiring, or want to talk about a project? Send me an email or find me on the links below.",
  email: "akindele.ayo@yahoo.com",
  links: [
    { label: "GitHub", href: "https://github.com/ayokindle" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/ayokindle/" },
    { label: "Tableau Public", href: "https://public.tableau.com/app/profile/ayo.akindele8699/vizzes" },
  ] as Link[],
};

export const playground = {
  intro:
    "Explore my work by typing, or tap a suggestion. Type sql to query my projects, skills and experience in a real database that runs in your browser.",
  /** Plain-English labels for people who don't know SQL. */
  queries: [
    { label: "Show every project", sql: "SELECT title, status FROM projects;" },
    { label: "What's live now?", sql: "SELECT title, url FROM projects WHERE status = 'live';" },
    { label: "Which projects use PostgreSQL?", sql: "SELECT title, tech FROM projects WHERE tech LIKE '%PostgreSQL%';" },
    {
      label: "Count skills by group",
      sql: "SELECT category, COUNT(*) AS skills FROM skills GROUP BY category ORDER BY skills DESC;",
    },
    {
      label: "Career timeline",
      sql: "SELECT start_year, end_year, title, organisation FROM experience ORDER BY start_year;",
    },
  ],
};

/** Links that have an address. Use this instead of reading `links` directly. */
export const usable = (links: Link[]) =>
  links.filter((l): l is { label: string; href: string } => Boolean(l.href));

export const statusText = (p: Project) => (p.note ? `${p.state} · ${p.note}` : p.state);

export const years = (e: Experience) =>
  e.start === e.end ? String(e.start) : `${e.start}–${String(e.end).slice(2)}`;
