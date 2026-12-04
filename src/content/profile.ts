// Single source of truth for everything personal on the site.
// Both the normal page and Dev Mode's terminal read from here, so edit text in one place.

export type ExternalLink = {
  label: string;
  href: string;
};

export type ProjectImage = {
  src: string;
  alt: string;
};

// Illustrated cover for projects without a screenshot (drawn in ProjectCover).
export type CoverArt =
  | "gourd-phone"
  | "farm-map"
  | "mobile-shop"
  | "web-shop"
  | "wireframe-house"
  | "house-booking"
  | "face-scan";

// Primary language, from each repo on GitHub. Drives the file icon in the project explorer.
export type ProjectLanguage = "TypeScript" | "JavaScript" | "Python" | "PHP";

export type Project = {
  slug: string; // used by the terminal: `open <slug>`
  title: string;
  context: string;
  period: string;
  description: string;
  language: ProjectLanguage;
  stack: string[];
  links: ExternalLink[];
  image: ProjectImage | null;
  art: CoverArt | null; // used when there's no image
  isFeatured: boolean;
};

export type Commit = {
  date: string;
  message: string;
  tag: "work" | "school" | "side-project" | "learning";
  details: string[];
};

export type AiPillar = {
  title: string;
  description: string;
  tools: string[];
};

// How well I know a tool, shown as a tag on its card in the skills inventory.
export type SkillLevel = "core" | "proficient" | "familiar";

// Icons for skills that have no brand logo (rendered with lucide in SkillsInventory).
export type SkillGlyph = "lock" | "shield" | "server" | "workflow" | "sparkles" | "terminal" | "plug";

export type Skill = {
  name: string;
  level: SkillLevel;
  logo?: string; // file name in public/logos, without .svg
  // Single-colour logos are drawn as a mask so they stay visible in both themes;
  // tint is the fill (a brand colour), or the text colour when left out.
  isMono?: boolean;
  tint?: string;
  glyph?: SkillGlyph;
};

export type SkillGroup = {
  label: string;
  items: Skill[];
};

export type Certification = {
  title: string;
  issuer: string;
  issuerLogo: string; // file name in public/logos
  isIssuerLogoMono?: boolean; // single-colour logo, drawn as a mask
  issued: string;
  expires?: string;
  credentialId?: string;
  credentialUrl?: string;
};

export type Education = {
  level: string;
  school: string;
  period: string;
};

export type Role = {
  title: string;
  employmentType: "Full-time" | "Contract" | "Internship";
  period: string;
  highlights: string[];
};

// One company with its roles, newest first (how LinkedIn groups promotions).
export type Employer = {
  company: string;
  location: string;
  roles: Role[];
};

export type Publication = {
  title: string;
  authors: string[];
  role: string;
  venue: string;
  date: string;
  summary: string;
  findings: string[];
  links: ExternalLink[];
};

export const profile = {
  firstName: "Josh",
  shortName: "Josh Tan",
  fullName: "Josh Ziemenn Tan",
  role: "Web developer",
  location: "Makati, Philippines",
  timeZone: "Asia/Manila",
  email: "joshziemenntan998@gmail.com",
  emailSubject: "Saw your portfolio", // prefilled when visitors write from the site
  currentRole: "Junior Developer",
  currentCompany: "PhilFirst Non-Life",
  intro:
    "I build web apps and internal tools, currently as a junior developer at PhilFirst, and I work hand in hand with AI to ship faster. I started college without ever writing a line of code, and I've been building things ever since.",
} as const;

export const socialLinks = {
  github: { label: "GitHub", href: "https://github.com/Shiidoooo" },
  // Older account, no longer active, but some school projects live there.
  githubOld: { label: "Older GitHub", href: "https://github.com/Shiido09" },
  linkedin: { label: "LinkedIn", href: "https://www.linkedin.com/in/tan-josh-ziemenn-074772399/" },
  email: { label: "Email", href: `mailto:${profile.email}` },
  // public/Josh_Tan_Resume.pdf: a real PDF so its links stay clickable, without the phone number
  // because the repo is public. Absolute, because the terminal and new-tab handling only open https:// links.
  resume: { label: "Resume", href: "https://portfolio-website-zeta-neon-41.vercel.app/Josh_Tan_Resume.pdf" },
} satisfies Record<string, ExternalLink>;

export const portrait = {
  src: "/images/josh.jpg",
  alt: "Josh Ziemenn Tan in a dark suit, seated and leaning forward",
};

export const about = [
  "I walked into my first year of college with zero programming experience. My first languages were C and C++, and the learning curve was steep. But somewhere along the way I got hooked on the logic of it: taking a problem apart until a computer can follow it step by step. There was always something new to figure out, and that feeling never really went away.",
  "Most of what I know came from school projects, because each one pushed me into something I hadn't touched before. VB.NET and PHP early on, then Laravel for a house tour booking site, the MERN stack for an online marketplace and a 3D model generator, and finally React Native and machine learning for our thesis, GourdVision. Along the way I picked up the things that make an app feel real, like Google sign-in, Firebase, live maps and background jobs that keep data clean on their own.",
  "Now I'm a junior developer at PhilFirst, where most of my days go into PHP systems and SQL, moving data between MySQL, Oracle and SQL Server. Outside work I still build small side projects, mostly as an excuse to learn something new. I started from zero and I'm still learning, and honestly, that's my favorite part.",
];

// Newest first.
export const education: Education[] = [
  {
    level: "BS Information Technology",
    school: "Technological University of the Philippines – Taguig",
    period: "2022 – 2026",
  },
  {
    level: "Senior High School · STEM",
    school: "Philippine Christian University",
    period: "2020 – 2022",
  },
];

export const publication: Publication = {
  title: "Impact Analysis of CNN-Based Machine Vision and Soft Robotic Grippers on Labor Efficiency in Automated Berry Harvesting",
  authors: [
    "Josh Ziemenn Tan",
    "Gwyn S. Barte",
    "Ernesto T. Balignasay III",
    "Diana Marie N. Carreon",
    "Romel Jan C. Diaz",
    "Joan C. Mag-isa",
  ],
  role: "First author",
  venue: "Cognizance Journal of Multidisciplinary Studies, Vol. 5, Issue 10, pp. 263–269",
  date: "Oct 2025",
  summary:
    "Picking berries by hand is slow, expensive and hard to staff. We reviewed published data on harvesting robots that pair CNN-based machine vision with soft grippers, to see how much manual work they can actually take over.",
  findings: ["90%+ fruit detection accuracy", "under 5% fruit damage", "4–10 seconds per berry", "replaces 2–5 human pickers"],
  links: [
    { label: "Read the paper (PDF)", href: "https://cognizancejournal.com/vol5issue10/V5I1026.pdf" },
    {
      label: "ResearchGate",
      href: "https://www.researchgate.net/publication/397062228_Impact_Analysis_of_CNN-Based_Machine_Vision_and_Soft_Robotic_Grippers_on_Labor_Efficiency_in_Automated_Berry_Harvesting",
    },
    { label: "DOI", href: "https://doi.org/10.47760/cognizance.2025.v05i10.024" },
  ],
};

// Core = what I use every day at work, proficient = shipped real projects with it, familiar = used it, can pick it back up.
export const skillGroups: SkillGroup[] = [
  {
    label: "Languages",
    items: [
      { name: "PHP", level: "core", logo: "php" },
      { name: "SQL", level: "core", logo: "microsoftsqlserver" },
      { name: "JavaScript", level: "core", logo: "javascript" },
      { name: "TypeScript", level: "proficient", logo: "typescript" },
      { name: "HTML", level: "core", logo: "html5" },
      { name: "CSS", level: "core", logo: "css3" },
      { name: "Python", level: "proficient", logo: "python" },
      { name: "C#", level: "familiar", logo: "csharp" },
      { name: "Java", level: "familiar", logo: "java" },
    ],
  },
  {
    label: "Frameworks",
    items: [
      { name: "Laravel", level: "core", logo: "laravel" },
      { name: "Symfony components", level: "familiar", logo: "symfony", isMono: true },
      { name: "React", level: "proficient", logo: "react" },
      { name: "Next.js", level: "proficient", logo: "nextdotjs", isMono: true },
      { name: "React Native", level: "proficient", logo: "react" },
      { name: "Node.js", level: "proficient", logo: "nodejs" },
      { name: "Express", level: "proficient", logo: "express", isMono: true },
      { name: "Flask", level: "familiar", logo: "flask", isMono: true },
      { name: "Tailwind CSS", level: "proficient", logo: "tailwindcss" },
      { name: "Bootstrap", level: "proficient", logo: "bootstrap" },
    ],
  },
  {
    label: "Databases",
    items: [
      { name: "SQL Server", level: "core", logo: "microsoftsqlserver" },
      { name: "Oracle", level: "core", logo: "oracle" },
      { name: "MySQL", level: "core", logo: "mysql" },
      { name: "PostgreSQL", level: "proficient", logo: "postgresql" },
      { name: "Supabase", level: "proficient", logo: "supabase" },
      { name: "MongoDB", level: "proficient", logo: "mongodb" },
      { name: "SQLite", level: "familiar", logo: "sqlite" },
      { name: "Firebase", level: "familiar", logo: "firebase" },
    ],
  },
  {
    label: "Servers & Cloud",
    items: [
      { name: "Microsoft Azure", level: "core", logo: "azure" },
      { name: "Windows Server", level: "core", logo: "windows11" },
      { name: "IIS", level: "core", glyph: "server" },
      { name: "SSL/TLS", level: "core", glyph: "lock" },
      { name: "Docker", level: "familiar", logo: "docker" },
      { name: "Vercel", level: "proficient", logo: "vercel", isMono: true },
      { name: "Cloudinary", level: "familiar", logo: "cloudinary", isMono: true },
      { name: "Firebase Auth", level: "familiar", logo: "firebase" },
      { name: "Google Sign-In", level: "proficient", logo: "google" },
    ],
  },
  {
    label: "Tools & Testing",
    items: [
      { name: "Git", level: "core", logo: "git" },
      { name: "GitHub", level: "core", logo: "github", isMono: true },
      { name: "CI pipelines (YAML)", level: "proficient", logo: "yaml" },
      { name: "Postman", level: "core", logo: "postman" },
      { name: "Insomnia", level: "proficient", logo: "insomnia" },
      { name: "SSMS", level: "core", logo: "microsoftsqlserver" },
      { name: "TOAD for Oracle", level: "core", logo: "oracle" },
      { name: "MySQL Workbench", level: "core", logo: "mysql" },
      { name: "Vitest", level: "proficient", logo: "vitest" },
      { name: "Security Hardening", level: "proficient", glyph: "shield" },
    ],
  },
  {
    label: "AI",
    items: [
      { name: "Claude Code", level: "core", logo: "claude", isMono: true, tint: "#d97757" },
      { name: "OpenAI Codex", level: "proficient", logo: "openai", isMono: true },
      { name: "Gemini", level: "proficient", logo: "googlegemini", isMono: true, tint: "#8e75b2" },
      { name: "OpenCode", level: "familiar", glyph: "terminal" },
      { name: "Subagents", level: "proficient", glyph: "workflow" },
      { name: "Agent skills", level: "proficient", glyph: "sparkles" },
      { name: "MCP", level: "proficient", glyph: "plug" },
      { name: "Gemini API", level: "proficient", logo: "googlegemini", isMono: true, tint: "#8e75b2" },
      { name: "TensorFlow Lite", level: "familiar", logo: "tensorflow" },
    ],
  },
];

// Newest first.
export const certifications: Certification[] = [
  {
    title: "Claude Academy: Claude Code in Action",
    issuer: "Anthropic",
    issuerLogo: "anthropic",
    isIssuerLogoMono: true,
    issued: "Dec 2026",
    credentialId: "02dfafd1387da51dd35075fb31a97de1",
    credentialUrl: "https://academy.claude.com/verify/02dfafd1387da51dd35075fb31a97de1",
  },
  {
    title: "Claude Academy: Claude Code 101",
    issuer: "Anthropic",
    issuerLogo: "anthropic",
    isIssuerLogoMono: true,
    issued: "Dec 2026",
    credentialId: "f4d263d8bc8a9f85fb1e5f03ba4cfc94",
    credentialUrl: "https://academy.claude.com/verify/f4d263d8bc8a9f85fb1e5f03ba4cfc94",
  },
  {
    title: "Claude Academy: Deploying Claude Enterprise with confidence: The five decisions that shape your rollout",
    issuer: "Anthropic",
    issuerLogo: "anthropic",
    isIssuerLogoMono: true,
    issued: "Dec 2026",
    credentialId: "c66f9657053c4d423da056e4b5ccd7c5",
    credentialUrl: "https://academy.claude.com/verify/c66f9657053c4d423da056e4b5ccd7c5",
  },
  {
    title: "Claude Academy: AI capabilities and limitations",
    issuer: "Anthropic",
    issuerLogo: "anthropic",
    isIssuerLogoMono: true,
    issued: "Dec 2026",
    credentialId: "9e5cf15954fa6628f0f5d9f2e7e72362",
    credentialUrl: "https://academy.claude.com/verify/9e5cf15954fa6628f0f5d9f2e7e72362",
  },
  {
    title: "Claude Academy: AI Fluency: Framework and foundations",
    issuer: "Anthropic",
    issuerLogo: "anthropic",
    isIssuerLogoMono: true,
    issued: "Dec 2026",
    credentialId: "f5b9cbd25e2be94ad054a0fc81e3b486",
    credentialUrl: "https://academy.claude.com/verify/f5b9cbd25e2be94ad054a0fc81e3b486",
  },
  {
    title: "Claude Academy: Building effective human-agent teams (beta)",
    issuer: "Anthropic",
    issuerLogo: "anthropic",
    isIssuerLogoMono: true,
    issued: "Dec 2026",
    credentialId: "abd8d48bd380859d8cbd503018f0ca7f",
    credentialUrl: "https://academy.claude.com/verify/abd8d48bd380859d8cbd503018f0ca7f",
  },
  {
    title: "AI Foundations",
    issuer: "OpenAI",
    issuerLogo: "openai",
    isIssuerLogoMono: true,
    issued: "Dec 2026",
    expires: "Jun 2027",
    credentialId: "202503763",
    credentialUrl: "https://oaiacademy.credential.net/8c5b98ef-f384-4b46-8d73-c26f52b54f92",
  },
  {
    title: "Design and Build Agentic Systems",
    issuer: "OpenAI",
    issuerLogo: "openai",
    isIssuerLogoMono: true,
    issued: "Dec 2026",
    expires: "Jun 2027",
    credentialId: "202615390",
    credentialUrl: "https://oaiacademy.credential.net/ca3e24e7-e6b7-45fd-8207-6ffb04e2f40b",
  },
  {
    title: "Optimize AI Application Performance",
    issuer: "OpenAI",
    issuerLogo: "openai",
    isIssuerLogoMono: true,
    issued: "Dec 2026",
    expires: "Jun 2027",
    credentialId: "202619659",
    credentialUrl: "https://oaiacademy.credential.net/ed6c6b33-fbd2-458b-ad2c-9963442a788c",
  },
  {
    title: "Agents and Workflows",
    issuer: "OpenAI",
    issuerLogo: "openai",
    isIssuerLogoMono: true,
    issued: "Dec 2026",
    expires: "Jun 2027",
    credentialId: "202631847",
    credentialUrl: "https://oaiacademy.credential.net/7283ff08-f2d4-47c8-9d09-dfd860d18d4e",
  },
  // MongoDB University skill badges, verified on Credly.
  {
    title: "Securing MongoDB Self-Managed Networking",
    issuer: "MongoDB",
    issuerLogo: "mongodb",
    issued: "Sep 2026",
    credentialUrl: "https://www.credly.com/badges/7d0b89b5-fa4d-49d9-ae22-ddc60c3e7f03/public_url",
  },
  {
    title: "MongoDB Schema Design Optimization",
    issuer: "MongoDB",
    issuerLogo: "mongodb",
    issued: "Sep 2026",
    credentialUrl: "https://www.credly.com/badges/a7d3fa3b-3db7-4533-ae50-c53387c783cd/public_url",
  },
  {
    title: "Securing MongoDB Atlas Networking",
    issuer: "MongoDB",
    issuerLogo: "mongodb",
    issued: "Sep 2026",
    credentialUrl: "https://www.credly.com/badges/c0a9b76a-5d9e-4036-853b-98aca919bc5c/public_url",
  },
  {
    title: "CRUD Operations in MongoDB",
    issuer: "MongoDB",
    issuerLogo: "mongodb",
    issued: "Sep 2026",
    credentialUrl: "https://www.credly.com/badges/1747e8c6-af85-4410-8af9-2c346324ec49/public_url",
  },
  {
    title: "MongoDB Schema Design Patterns and Anti-patterns",
    issuer: "MongoDB",
    issuerLogo: "mongodb",
    issued: "Sep 2026",
    credentialUrl: "https://www.credly.com/badges/f9f14049-9ce8-419d-84b4-a384ebd9a11b/public_url",
  },
  {
    title: "From Relational Model (SQL) to MongoDB’s Document Model",
    issuer: "MongoDB",
    issuerLogo: "mongodb",
    issued: "Sep 2026",
    credentialUrl: "https://www.credly.com/badges/9794680d-535b-4cfc-9c30-f83c086475c5/public_url",
  },
];

// Shown in the hero, the contact section and the terminal. Set isOpen to false to hide it everywhere.
export const freelance = {
  isOpen: true,
  label: "Open for freelance projects",
  pitch:
    "I take on freelance work alongside my full-time job. If you need a website, a web app, an internal tool or an AI feature built, let's talk.",
  services: ["Websites", "Web apps", "Internal tools", "AI integrations"],
};

export const aiIntro =
  "AI is part of how I build, not just a buzzword on my resume. I use coding agents every day and set them up properly with subagents, skills and rules. I've also put AI inside real products, and our team trained and shipped our own machine learning model.";

export const aiPillars: AiPillar[] = [
  {
    title: "Coding with AI agents",
    description:
      "Claude Code, Codex, Gemini and OpenCode are part of my daily workflow for planning features, refactoring, writing tests and reviewing code. They help me move faster, and I still read and understand every line that ships.",
    tools: ["Claude", "Claude Code", "OpenAI Codex", "Gemini", "OpenCode"],
  },
  {
    title: "Setting up AI agents",
    description:
      "I don't just chat with AI, I configure it. I write project rules so agents follow my coding standards, build custom skills that act as specialist reviewers for security, QA, databases and frontend, split big tasks across subagents, and connect tools through MCP servers.",
    tools: ["Subagents", "Agent skills", "Rules & CLAUDE.md", "MCP servers", "Multi-agent workflows"],
  },
  {
    title: "AI inside products",
    description:
      "I've built AI into real apps, like the Gemini API in GourdVision, which works alongside our own model to analyze photos farmers take in the field. I know how to prompt these models well and where they fall short.",
    tools: ["Gemini API", "Prompt engineering", "REST APIs"],
  },
  {
    title: "Machine learning",
    description:
      "For our thesis, our team trained a custom model and ran it on-device with TensorFlow Lite. I'm also the first author of a published paper on CNN-based machine vision.",
    tools: ["TensorFlow Lite", "Teachable Machine", "CNNs", "Python"],
  },
];

const juniorDeveloperRole: Role = {
  title: "Junior Developer",
  employmentType: "Full-time",
  period: "Sep 2026 – Present",
  highlights: [
    "Built new enterprise systems from scratch and rebuilt legacy ones from the ground up as modern Laravel/PHP full-stack web applications, covering internal and public-facing platforms end to end.",
    "Integrated the Paynamics payment gateway end to end into a Laravel system, now live in production and processing real customer payments, with signed payment requests, server-side callback verification, and payment status tracking in SQL Server.",
    "Architect, build, and maintain Laravel REST APIs, authentication flows, and SQL integrations backed by SQL Server (sqlsrv), Oracle, and MySQL databases.",
    "Eliminated repetitive manual business processes by engineering scheduled background jobs, automated report generation, and email notification pipelines.",
    "Deploy, configure, and administer UAT and production applications on Azure Windows Server VMs and IIS, managing site bindings, server configs, and SSL/TLS certificates.",
    "Lead pre-release QA and application security reviews: functional and API testing, authentication and role-based access control (RBAC) audits, and web security hardening, with automated checks in YAML CI pipelines.",
  ],
};

const webDeveloperRole: Role = {
  title: "Web Developer",
  employmentType: "Contract",
  period: "Jun 2026 – Aug 2026",
  highlights: [
    "Engineered full-stack web applications across frontend UI and backend PHP/Laravel REST APIs, implementing strict server-side validation and SQL persistence.",
    "Designed complex SQL queries and automated data-mapping workflows to integrate and synchronize records accurately across MySQL, Oracle, and SQL Server (sqlsrv).",
    "Built internal administrative portals, reporting views, and database-driven business tools supporting daily multi-department operations.",
    "Maintained and optimized existing PHP and SQL systems, resolving production defects, tuning queries, and streamlining operational workflows.",
  ],
};

const internRole: Role = {
  title: "Web Developer Intern",
  employmentType: "Internship",
  period: "Feb 2026 – Jun 2026",
  highlights: [
    "Built and shipped multiple full-stack internal web applications using PHP, SQL, MySQL, and SQL Server (sqlsrv), owning both frontend interfaces and backend database logic.",
    "Co-developed an Online Service Request (OSR) portal allowing teams to file, route, track, and resolve internal service tickets in one centralized workflow.",
    "Developed a C# Windows Forms ETL utility that maps, fetches, and transfers operational datasets between MySQL and Oracle, paired with PHP APIs loading business-critical records into the core system.",
    "Automated high-volume document distribution with a vanilla PHP and PHPMailer tool that splits multi-page PDFs and emails each document directly to its recipient.",
    "Supported database querying, data troubleshooting, and feature enhancements across SQL Server, MySQL, and Oracle environments.",
  ],
};

export const experience: Employer[] = [
  {
    company: profile.currentCompany,
    location: "Makati, Metro Manila",
    roles: [juniorDeveloperRole, webDeveloperRole, internRole],
  },
];

// Milestones only, newest first like `git log`. Shown by Dev Mode's `git log`. Keep it short.
export const journey: Commit[] = [
  {
    date: "Nov 2026",
    message: "Build Kalasag Audit, a personal project",
    tag: "side-project",
    details: [
      "A zero-dependency Node.js web security auditor and multi-page crawler with a web dashboard, CLI, printable PDFs and AI-ready Markdown reports, deployed on Vercel with SSRF and rate-limit guards.",
    ],
  },
  {
    date: "Nov 2026",
    message: "Build Libreng Invoice, a personal project",
    tag: "side-project",
    details: [
      "A free invoice, quotation and receipt maker for small businesses in the Philippines, with PDFs, emailing and payment tracking. My first app with a real cloud backend and its own privacy policy.",
    ],
  },
  {
    date: "Oct 2026",
    message: "Build Git History Visualizer, a personal project",
    tag: "side-project",
    details: ["Paste in a public GitHub repo and see its commit activity, releases and top contributors. Built it to finally learn D3 properly."],
  },
  {
    date: "Sep 2026",
    message: "Build Picture Print Layout Editor, a personal project",
    tag: "side-project",
    details: ["A browser tool for mixing different photo sizes on one print sheet, with cropping, spacing controls and cut guides."],
  },
  {
    date: "Sep 2026",
    message: "Join PhilFirst full-time as a Junior Developer",
    tag: "work",
    details: juniorDeveloperRole.highlights,
  },
  {
    date: "Jun 2026",
    message: "Start a contract as Web Developer at PhilFirst",
    tag: "work",
    details: webDeveloperRole.highlights,
  },
  {
    // Confirm: exact graduation month.
    date: "2026",
    message: "Graduate with a BS in Information Technology from TUP Taguig",
    tag: "school",
    details: ["Four years that started with C and ended with GourdVision, our AI-powered thesis for gourd farmers."],
  },
  {
    date: "Feb 2026",
    message: "Start my internship at PhilFirst Non-Life",
    tag: "work",
    details: internRole.highlights,
  },
  {
    date: "Oct 2025",
    message: "Publish my first research paper, as first author, in the Cognizance Journal",
    tag: "school",
    details: ["A peer-reviewed study, written with four classmates and our instructor, on how CNN-based machine vision and soft robotic grippers can take over manual berry harvesting."],
  },
  {
    date: "2022",
    message: "Initial commit: start first year at TUP Taguig with zero coding experience",
    tag: "learning",
    details: ["Came in from the STEM strand at Philippine Christian University. My first languages were C and C++, and I got hooked on the logic."],
  },
];

// Order matters: the first project is featured.
export const projects: Project[] = [
  {
    slug: "gourdvision",
    title: "GourdVision",
    context: "Thesis",
    period: "2025 – 2026",
    description:
      "Our thesis: an AI toolkit for gourd farmers. The Android app scans gourd flowers and leaves, identifies the species and flower gender right on the phone, and tracks planting and pollination so farmers know when their gourds will be ready to harvest. It also has a community forum and news feed, plus a web dashboard for admins and data analytics.",
    language: "JavaScript",
    stack: ["React Native", "Expo", "TensorFlow Lite", "Gemini API", "Node.js", "MongoDB", "React"],
    links: [
      { label: "Website", href: "https://e-gourd.vercel.app/" },
      { label: "Get the Android app", href: "https://e-gourd.vercel.app/#download-app" },
      { label: "Source code", href: "https://github.com/CocoMeme/EGourd" },
    ],
    image: null,
    art: "gourd-phone",
    isFeatured: true,
  },
  {
    slug: "kalasag-audit",
    title: "Kalasag Audit",
    context: "Side project",
    period: "2026",
    description:
      "A zero-dependency web security and posture auditor that crawls same-origin pages and checks SSL, security headers, cookies, exposed files (.env, .git, SQL dumps), forms, outdated scripts and DNS protection without flooding you with false alarms. Exports printable A4 PDFs and AI-ready Markdown reports, and runs both on Vercel (with SSRF protection and rate limiting) and locally as a deeper CLI and web tool.",
    language: "JavaScript",
    stack: ["Node.js", "JavaScript", "HTML/CSS", "Vercel Serverless", "CLI"],
    links: [
      { label: "Live site", href: "https://kalasag-audit.vercel.app/" },
      { label: "Source code", href: "https://github.com/Shiidoooo/Kalasag-Audit" },
    ],
    image: {
      src: "/projects/kalasag-audit.png",
      alt: "Kalasag Audit web security scanner showing the obsidian shield emblem, URL input, and multi-page crawl selector",
    },
    art: null,
    isFeatured: false,
  },
  {
    slug: "libreng-invoice",
    title: "Libreng Invoice",
    context: "Side project",
    period: "2026",
    description:
      "A free invoice, quotation and receipt maker for sari-sari stores, small shops and freelancers in the Philippines, with no subscription and no paywall on the PDF. Price items per piece or per kilo, download the PDF, email it with the PDF attached, and track who still owes you. Each account only ever sees its own data, enforced by the database itself.",
    language: "TypeScript",
    stack: ["React", "TypeScript", "Vite", "Supabase", "Postgres", "Brevo", "jsPDF"],
    links: [
      { label: "Live site", href: "https://libreng-invoice.vercel.app/" },
      { label: "Source code", href: "https://github.com/Shiidoooo/libreng-invoice" },
    ],
    image: {
      src: "/projects/libreng-invoice.png",
      alt: "Libreng Invoice sign-in page with the headline “Invoices and receipts for your business. Libre.” and a sample receipt",
    },
    art: null,
    isFeatured: false,
  },
  {
    slug: "git-history-visualizer",
    title: "Git History Visualizer",
    context: "Side project",
    period: "2026",
    description:
      "Paste in a public GitHub repo and see how it grew: commit activity over time, release markers, top contributors, and commits grouped by Conventional Commit type, with bots and CI noise filtered out.",
    language: "TypeScript",
    stack: ["Next.js", "TypeScript", "React", "D3"],
    links: [{ label: "Live site", href: "https://git-history-visualizer-psi.vercel.app/" }],
    image: {
      src: "/projects/git-history-visualizer.png",
      alt: "Git History Visualizer showing commit activity and contributor stats for facebook/react",
    },
    art: null,
    isFeatured: false,
  },
  {
    slug: "picture-print",
    title: "Picture Print Layout Editor",
    context: "Side project",
    period: "2026",
    description:
      "Mix different photo sizes on one print sheet, crop and position each photo, and add cut guides. Everything runs in the browser, so your photos never get uploaded.",
    // Confirm: language guessed (repo is not public).
    language: "JavaScript",
    stack: ["React"],
    links: [{ label: "Live site", href: "https://picture-project-hazel.vercel.app/" }],
    image: {
      src: "/projects/picture-print-layout-editor.png",
      alt: "Picture Print Layout Editor with an image sidebar and a blank print sheet preview",
    },
    art: null,
    isFeatured: false,
  },
  {
    slug: "harvestconnect",
    title: "HarvestConnect",
    context: "School project",
    period: "2025",
    description:
      "A marketplace that connects local farmers with buyers. Scheduled jobs find and remove expired listings on their own, riders' deliveries show up live on a map, and buyers get an in-app wallet.",
    language: "TypeScript",
    stack: ["React", "TypeScript", "Node.js", "Express", "MongoDB", "Python", "Leaflet"],
    links: [{ label: "Source code", href: "https://github.com/Shiidoooo/farmconnect" }],
    image: null,
    art: "farm-map",
    isFeatured: false,
  },
  {
    slug: "teknorigrealm",
    title: "TeknoRigRealm",
    context: "Mobile e-commerce",
    period: "2025",
    description:
      "A mobile shop for gaming PCs, laptops and parts. Sign in with Google, browse by category, leave reviews and ratings, check out, and get notified as your order moves along. Admins manage products, orders, users and reviews from inside the app.",
    language: "JavaScript",
    stack: ["React Native", "Expo", "Redux", "Node.js", "Express", "MongoDB", "Firebase"],
    links: [{ label: "Source code", href: "https://github.com/Shiido09/TeknoRigRealm-Main" }],
    image: null,
    art: "mobile-shop",
    isFeatured: false,
  },
  {
    slug: "hab-appliances",
    title: "HAB Appliances",
    context: "Web e-commerce",
    period: "2025",
    description:
      "An online appliance store. Shoppers sign in with Google or email, fill a cart, check out and track their orders. Admins get a dashboard for products, brands, blog posts, orders and users.",
    language: "JavaScript",
    stack: ["React", "Redux", "Material UI", "Node.js", "Express", "MongoDB", "Firebase"],
    links: [{ label: "Source code", href: "https://github.com/Shiido09/HAB_APPLIANCES" }],
    image: null,
    art: "web-shop",
    isFeatured: false,
  },
  {
    slug: "civimodeler",
    title: "Civimodeler",
    context: "School project",
    period: "2025",
    description:
      "Describe a structure and set a budget, and it generates a 3D model you can look around in the browser. Python handles the material and structural math, and the Sloyd API builds the model.",
    language: "JavaScript",
    stack: ["MERN", "Three.js", "Python", "Sloyd API"],
    links: [{ label: "Source code", href: "https://github.com/CocoMeme/CiviModeler-SIA2" }],
    image: null,
    art: "wireframe-house",
    isFeatured: false,
  },
  {
    slug: "affordihomes",
    title: "Affordihomes",
    context: "School project",
    period: "2024",
    description:
      "A property viewing site where buyers can book house tours, with accounts, booking management and a dashboard showing which agents are free.",
    language: "PHP",
    stack: ["Laravel", "Blade", "MySQL", "Tailwind CSS"],
    // Confirm: assumed AffordiTechHomes is the Affordihomes repo.
    links: [{ label: "Source code", href: "https://github.com/LacaoProtatooo/AffordiTechHomes" }],
    image: null,
    art: "house-booking",
    isFeatured: false,
  },
  {
    slug: "python-attendance",
    title: "Face Recognition Attendance",
    context: "Contributor",
    period: "2025",
    description:
      "A desktop app that takes attendance by recognizing faces through the webcam. It registers each person with a quick burst of face samples, marks them present when it sees them again, and keeps records in separate admin and student dashboards.",
    language: "Python",
    stack: ["Python", "OpenCV", "Tkinter", "SQLite"],
    links: [{ label: "Source code", href: "https://github.com/LacaoProtatooo/Python-Attendance" }],
    image: null,
    art: "face-scan",
    isFeatured: false,
  },
];
