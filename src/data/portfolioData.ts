export interface ProfileStat {
  label: string;
  rpgLabel: string;
  value: number; // 0 - 100
  color: string;
  detail: string;
}

export interface ImpactMetric {
  value: string;
  label: string;
  rpgLoot: string;
  detail: string;
}

export interface SkillNode {
  id: string;
  name: string;
  level: number; // 1 - 100
  tier: "Master" | "Expert" | "Advanced";
  description: string;
  usedIn: string[];
}

export interface SkillBranch {
  id: string;
  title: string;
  rpgTitle: string;
  subtitle: string;
  accent: string;
  nodes: SkillNode[];
}

export interface QuestProject {
  id: string;
  supabaseId?: string;
  title: string;
  rpgQuestName: string;
  questType: "Main Quest" | "Guild Contract" | "R&D Lab";
  rank: "S-RANK" | "A-RANK";
  category: "Enterprise Systems" | "Web & Full-Stack" | "R&D & Data Science";
  clientOrOrg: string;
  period: string;
  status: "LIVE" | "NDA PROTECTED" | "OPEN SOURCE";
  isStrictNda?: boolean;
  ndaNotice?: string;
  summary: string;
  description: string;
  challenge: string;
  architecture: string[];
  impactLoot: string[];
  tech_stack: string[];
  image_url?: string | null;
  liveScreenshotUrl?: string;
  visualTheme:
    | "logistics"
    | "audio"
    | "nda"
    | "energy"
    | "portfolio";
  demo_link?: string | null;
  github_link?: string | null;
  featured: boolean;
}

export interface JourneyNode {
  id: string;
  supabaseId?: string;
  eraType: "career" | "consulting" | "education" | "leadership";
  rpgChapter: string;
  title: string;
  organization: string;
  location: string;
  year: string;
  status: "ACTIVE" | "COMPLETED";
  chaosBefore?: string;
  orderAfter?: string;
  summary: string;
  highlights: string[];
  loot: string[];
  order: number;
}

export interface TrophyItem {
  id: string;
  supabaseId?: string;
  title: string;
  rpgTitle: string;
  rarity: "Legendary" | "Epic" | "Rare";
  issuer: string;
  date: string;
  displayDate: string;
  type: "award" | "certification" | "milestone" | "leadership";
  description: string;
  image_url?: string | null;
}

export const PROFILE_DATA = {
  name: "Hizkia Jevon Chandra",
  shortName: "Jevon",
  characterClass: "Systems Architect • Project Manager • Business Analyst",
  cleanHeadline: "Project Manager | System Analyst | Business Analyst",
  level: 26,
  guild: "ERS Energy & Independent Systems Consulting",
  location: "Kalideres, West Jakarta, Indonesia",
  phone: "+60 10-942 7215",
  phoneHref: "tel:+60109427215",
  email: "jevontcg@gmail.com",
  linkedin: "https://www.linkedin.com/in/hizkiajevonchandra",
  linkedinDisplay: "linkedin.com/in/hizkiajevonchandra",
  github: "https://github.com/jevontcg-69",
  githubDisplay: "github.com/jevontcg-69",
  summary:
    "Results-driven Project Manager and Systems Analyst with a B.Sc. (Hons) in Physics and a rapid progression from Software Developer Intern to leading Digital Project Management in renewable energy. Proven track record of replacing manual workflows with centralized enterprise systems—saving over RM30,000 in ERP costs, cutting management reporting time by up to 80%, and accelerating customer response speed by over 70%.",
  rpgLore:
    "Trained in First-Principles Physics and forged in renewable-energy operations, Jevon dismantles fragmented spreadsheet & WhatsApp chaos and replaces them with unified, high-reliability enterprise platforms.",
  languages: [
    { language: "Bahasa Indonesia", proficiency: "Native", level: 100 },
    { language: "English", proficiency: "Professional", level: 92 },
    { language: "Bahasa Malaysia", proficiency: "Professional", level: 88 },
    { language: "Chinese (Mandarin)", proficiency: "Limited Working", level: 55 },
  ],
  stats: [
    {
      label: "Digital Project Management & SDLC",
      rpgLabel: "COMMAND & SDLC",
      value: 96,
      color: "from-cyan-400 to-blue-500",
      detail: "End-to-End SDLC, 7-department UAT leadership, stakeholder sign-offs & site launch readiness.",
    },
    {
      label: "Business Process Re-engineering",
      rpgLabel: "SYSTEMS ALCHEMY",
      value: 95,
      color: "from-violet-400 to-fuchsia-500",
      detail: "Replacing manual bottlenecks with centralized operational hubs, RBAC & automated executive reporting.",
    },
    {
      label: "ERP, Database & Full-Stack Architecture",
      rpgLabel: "TECH ARCHITECTURE",
      value: 92,
      color: "from-emerald-400 to-teal-500",
      detail: "Odoo 17, Laravel, React/Next.js, n8n, Apps Script, PostgreSQL, Python & VPS.",
    },
    {
      label: "Physics & Quantitative Modeling",
      rpgLabel: "ANALYTICAL CORE",
      value: 90,
      color: "from-amber-400 to-orange-500",
      detail: "B.Sc. (Hons) Physics training, Python time-series forecasting, Power BI & SIMULINK energy models.",
    },
  ] as ProfileStat[],
  impactMetrics: [
    {
      value: "RM 30,000+",
      label: "ERP Cost Saved",
      rpgLoot: "+30,000 GOLD SAVED",
      detail: "Audited Odoo 17 business requirements to prevent unnecessary third-party customizations.",
    },
    {
      value: "70% – 80%",
      label: "Faster Exec Reporting",
      rpgLoot: "-80% COOLDOWN TIME",
      detail: "Department-wide PM app adopted by all 10 members with automated live executive dashboard sync.",
    },
    {
      value: "70%+",
      label: "Faster Customer Response",
      rpgLoot: "+70% RESPONSE AGILITY",
      detail: "Moved O&M workflows off WhatsApp and email into a centralized operational hub.",
    },
    {
      value: "7 Teams",
      label: "Unified in Cross-UAT",
      rpgLoot: "7-GUILD ALLIANCE",
      detail: "Led cross-departmental UAT unifying field and back-office solar operations.",
    },
  ] as ImpactMetric[],
};

export const SKILL_BRANCHES: SkillBranch[] = [
  {
    id: "pm",
    title: "Project Management",
    rpgTitle: "Command & Delivery Tree",
    subtitle: "Leading software delivery from requirement discovery to multi-team UAT sign-off",
    accent: "cyan",
    nodes: [
      {
        id: "sdlc",
        name: "End-to-End SDLC",
        level: 96,
        tier: "Master",
        description: "Scoping, architecture, delivery, deployment, and post-launch feedback across enterprise solar, BESS, and consulting platforms.",
        usedIn: ["Ultima Global Logistic", "Centralized O&M Working Hub (NDA)", "Harrison Labs Showcase"],
      },
      {
        id: "uat",
        name: "Cross-Functional UAT Coordination",
        level: 95,
        tier: "Master",
        description: "Led cross-departmental UAT across 7 residential solar functions to unify field and back-office operations.",
        usedIn: ["Enterprise Solar & Odoo 17 ERP (NDA)", "International Mega Project QIR/MRIR"],
      },
      {
        id: "stakeholder",
        name: "Stakeholder Sign-Offs & Demos",
        level: 94,
        tier: "Master",
        description: "Led live client demonstrations and site-launch readiness for international mega-project platforms.",
        usedIn: ["Enterprise Solar & Odoo 17 ERP (NDA)", "Ultima Global Logistic"],
      },
      {
        id: "capacity",
        name: "Resource & Capacity Visibility",
        level: 92,
        tier: "Expert",
        description: "Delivered department-wide task & capacity tracking adopted by 100% of a 10-member operations team.",
        usedIn: ["Centralized O&M Working Hub (NDA)", "Enterprise Solar & Odoo 17 ERP (NDA)"],
      },
      {
        id: "launch",
        name: "Release & Site Launch Readiness",
        level: 93,
        tier: "Expert",
        description: "Production rollout governance, daily backup verification, and structured post-launch feedback loops.",
        usedIn: ["Travel & Hospitality Ops Platform (NDA)", "Ultima Global Logistic"],
      },
    ],
  },
  {
    id: "ba",
    title: "Business & System Analysis",
    rpgTitle: "Systems Alchemy Tree",
    subtitle: "Re-engineering fragmented processes into governed, cost-optimized architectures",
    accent: "violet",
    nodes: [
      {
        id: "bpr",
        name: "Business Process Re-engineering",
        level: 96,
        tier: "Master",
        description: "Replacing ad-hoc WhatsApp, email, and manual spreadsheet processes with centralized operational systems.",
        usedIn: ["Centralized O&M Working Hub (NDA)", "Ultima Global Logistic", "Travel & Hospitality Ops Platform (NDA)"],
      },
      {
        id: "req",
        name: "Requirement Gathering & Auditing",
        level: 95,
        tier: "Master",
        description: "Auditing stakeholder needs to deliver lean internal solutions and prevent costly third-party vendor bloat.",
        usedIn: ["Enterprise Solar & Odoo 17 ERP (NDA)", "Ultima Global Logistic"],
      },
      {
        id: "db-design",
        name: "Relational Database Design",
        level: 91,
        tier: "Expert",
        description: "Designing normalized PostgreSQL and SQL schemas for operational tracking, billing, and membership records.",
        usedIn: ["Travel & Hospitality Ops Platform (NDA)", "Membership Management System (NDA)"],
      },
      {
        id: "rbac",
        name: "Role-Based Access Control (RBAC)",
        level: 92,
        tier: "Expert",
        description: "Enforcing multi-level user access permissions to protect confidential operational and member data.",
        usedIn: ["Membership Management System (NDA)", "Centralized O&M Working Hub (NDA)"],
      },
      {
        id: "reporting",
        name: "Automated Reporting & ERP Optimization",
        level: 95,
        tier: "Master",
        description: "Saved over RM30,000 in ERP costs and reduced management report preparation time by 70%–80%.",
        usedIn: ["Enterprise Solar & Odoo 17 ERP (NDA)"],
      },
    ],
  },
  {
    id: "tech",
    title: "Technical & Data Stack",
    rpgTitle: "Arcane Engineering Tree",
    subtitle: "Full-stack web, ERP customization, relational databases, DevOps, and quantitative simulation",
    accent: "emerald",
    nodes: [
      {
        id: "erp-lowcode",
        name: "Odoo 17, n8n & Google Apps Script",
        level: 94,
        tier: "Master",
        description: "Enterprise ERP migration, Odoo Helpdesk integration, custom module delivery, and automated workflow pipelines with n8n and Apps Script.",
        usedIn: ["Enterprise Solar & Odoo 17 ERP (NDA)", "Centralized O&M Working Hub (NDA)"],
      },
      {
        id: "sql-pg",
        name: "PostgreSQL, SQL & Supabase",
        level: 91,
        tier: "Expert",
        description: "Production relational backends, Row-Level Security, and automated daily database backup pipelines.",
        usedIn: ["Travel & Hospitality Ops Platform (NDA)", "Interactive DOM Platformer Portfolio", "Membership Management System (NDA)"],
      },
      {
        id: "web-react",
        name: "Laravel, React, Next.js & TypeScript",
        level: 90,
        tier: "Expert",
        description: "Full-stack web applications with Laravel and Next.js, high-performance corporate portals, and operational dashboards.",
        usedIn: ["Ultima Global Logistic", "Harrison Labs Showcase", "Interactive DOM Platformer Portfolio"],
      },
      {
        id: "python-bi",
        name: "Python, Power BI & Excel Analytics",
        level: 90,
        tier: "Expert",
        description: "Time-series load forecasting, linear regression models, and automated executive dashboard syncing.",
        usedIn: ["Hybrid PV-Diesel Simulation & Python Forecasting"],
      },
      {
        id: "infra",
        name: "VPS, Linux Server & Docker",
        level: 86,
        tier: "Advanced",
        description: "Managed VPS deployments, containerized services, and automated daily database/server backups.",
        usedIn: ["Travel & Hospitality Ops Platform (NDA)", "Enterprise Solar & Odoo 17 ERP (NDA)"],
      },
      {
        id: "simulink",
        name: "MATLAB & SIMULINK",
        level: 85,
        tier: "Advanced",
        description: "Hybrid PV-Diesel simulation modeling, MPPT control systems, and preliminary battery sizing.",
        usedIn: ["Hybrid PV-Diesel Simulation & Python Forecasting"],
      },
    ],
  },
];

export const QUEST_PROJECTS: QuestProject[] = [
  // ---------- PUBLIC & LIVE SHOWCASES FIRST ----------
  {
    id: "ultima-global-logistic",
    title: "Ultima Global Logistic — Web & Operational System",
    rpgQuestName: "Global Freight Command Portal",
    questType: "Guild Contract",
    rank: "S-RANK",
    category: "Web & Full-Stack",
    clientOrOrg: "Ultima Global Logistic",
    period: "2026 – Present",
    status: "LIVE",
    summary:
      "Gathered business requirements and delivered a corporate website alongside a tailored operational management system to centralize daily logistics workflows.",
    description:
      "Partnered with stakeholders to map end-to-end freight workflows, launch Ultima Global Logistic's corporate digital presence (ultimagloballogistic.com), and deliver a tailored operational platform centralizing daily logistics coordination.",
    challenge:
      "Establishing an international-grade web storefront while unifying scattered daily logistics operations into a single structured platform.",
    architecture: [
      "Business requirement gathering & logistics workflow mapping",
      "Responsive corporate web platform live at ultimagloballogistic.com",
      "Centralized daily operational management system",
    ],
    impactLoot: [
      "Live at ultimagloballogistic.com",
      "Centralized Daily Logistics",
      "End-to-End Delivery",
    ],
    tech_stack: ["React", "Next.js", "TypeScript", "Tailwind CSS", "PostgreSQL", "VPS"],
    image_url: null,
    liveScreenshotUrl:
      "https://api.microlink.io/?url=https%3A%2F%2Fultimagloballogistic.com%2F&screenshot=true&meta=false&embed=screenshot.url",
    visualTheme: "logistics",
    demo_link: "https://ultimagloballogistic.com",
    github_link: null,
    featured: true,
  },
  {
    id: "harrison-labs-audio",
    supabaseId: "da310229-9fad-48f0-8256-d3dbc52287c2",
    title: "Harrison Labs — Car Audio Business Website",
    rpgQuestName: "Acoustic Precision Showcase",
    questType: "Guild Contract",
    rank: "A-RANK",
    category: "Web & Full-Stack",
    clientOrOrg: "Harrison Labs Indonesia",
    period: "2026",
    status: "LIVE",
    summary:
      "Performance-engineered brand showcase for Harrison Labs car audio in Indonesia, built with Next.js SSG and Cloudinary media optimization.",
    description:
      "Developed a modern, high-speed web platform for Harrison Labs (hlabsinternational.com). Leveraged Next.js Static Site Generation for SEO and fast page transitions, Tailwind CSS for responsive precision across devices, and Cloudinary for optimized high-resolution product media.",
    challenge:
      "Delivering media-rich automotive audio visuals with sub-second load speeds and a scalable foundation for product catalogs and dealer listings.",
    architecture: [
      "Next.js & React Static Site Generation (SSG) for fast performance & SEO",
      "Cloudinary CDN pipeline for lossless, fast-loading product imagery",
      "Scalable architecture ready for dealer directories & product catalogs",
    ],
    impactLoot: [
      "Live at hlabsinternational.com",
      "Sub-Second SSG Routing",
      "Optimized CDN Media",
    ],
    tech_stack: ["Next.js", "React", "Tailwind CSS", "Cloudinary", "Vercel"],
    image_url: null,
    liveScreenshotUrl:
      "https://api.microlink.io/?url=https%3A%2F%2Fhlabsinternational.com%2F&screenshot=true&meta=false&embed=screenshot.url",
    visualTheme: "audio",
    demo_link: "https://hlabsinternational.com/",
    github_link: "https://github.com/jevontcg-69/portalaudioshop",
    featured: true,
  },
  {
    id: "sesna-renewable-simulink",
    supabaseId: "1f41f907-786a-4821-9290-07d526f7b9fc",
    title: "Hybrid PV-Diesel Simulation & Python Load Forecasting",
    rpgQuestName: "Microgrid Oracle Lab",
    questType: "R&D Lab",
    rank: "A-RANK",
    category: "R&D & Data Science",
    clientOrOrg: "PT Sumber Energi Surya Nusantara (SESNA Group)",
    period: "Aug 2024 – Feb 2025",
    status: "OPEN SOURCE",
    summary:
      "Hybrid PV-Diesel SIMULINK feasibility models, Solar MPPT design, battery sizing, and 3 optimized Python short-term load forecasting models.",
    description:
      "Completed during my R&D Internship at SESNA Group in Jakarta. Developed Hybrid PV-Diesel-Battery simulation models in MATLAB/SIMULINK to evaluate system feasibility, engineered 3 optimized Python time-series models for short-term load forecasting, and contributed to preliminary battery sizing calculations for client energy solutions.",
    challenge:
      "Accurately forecasting short-term demand curves and validating hybrid solar-diesel-battery power balance prior to project deployment.",
    architecture: [
      "Hybrid PV + Diesel + Battery dynamic simulation in MATLAB/SIMULINK",
      "3 optimized Python time-series models for short-term load forecasting",
      "Preliminary BESS battery sizing calculations for commercial proposals",
    ],
    impactLoot: [
      "3 Python Forecast Models",
      "Hybrid PV-Diesel Twin",
      "Battery Sizing Engine",
    ],
    tech_stack: ["MATLAB", "SIMULINK", "Python", "Time-Series Forecasting"],
    image_url: "/matlab.png",
    visualTheme: "energy",
    demo_link: null,
    github_link: "https://github.com/jevontcg-69/matlab-projects1",
    featured: true,
  },
  {
    id: "interactive-rpg-portfolio",
    supabaseId: "daa1f041-dfcf-49aa-9909-cb34a60af9ae",
    title: "Interactive DOM Platformer Portfolio",
    rpgQuestName: "Meta-Quest: The Living DOM Dossier",
    questType: "R&D Lab",
    rank: "S-RANK",
    category: "Web & Full-Stack",
    clientOrOrg: "Personal Engineering Project",
    period: "2026",
    status: "OPEN SOURCE",
    summary:
      "Gamified Next.js portfolio where a playable character bounces directly across real DOM cards, skill chips, and buttons—complete with enemies, checkpoints, revive physics, and a 1-click Static CV toggle.",
    description:
      "Built to turn my Physics-to-Digital-PM story into a playful, zero-lag experience. Real HTML cards and buttons dynamically become solid ledges with squash-and-stretch physics, patrolling Scope Creep bugs, Spam Drones, checkpoint flags, and an instant 'Skip to Static CV' mode for busy recruiters.",
    challenge:
      "Running a responsive 60fps platformer directly on top of a real scrolling webpage without scroll lag, layout thrashing, or obstructing hiring managers.",
    architecture: [
      "Document-space compositor-locked DOM physics layer (zero scroll lag)",
      "Dynamic DOM platform scanner with ResizeObserver + card-anchored hazards & checkpoints",
      "Zero-downtime hybrid data engine (TypeScript + live Supabase sync) + Static CV toggle",
    ],
    impactLoot: [
      "Zero-Lag DOM Platformer",
      "1-Click Static CV Mode",
      "Zero-Downtime Hybrid DB",
    ],
    tech_stack: ["Next.js 16", "TypeScript", "Tailwind CSS v4", "Framer Motion", "Supabase"],
    image_url: "/game-screenshot.svg",
    visualTheme: "portfolio",
    demo_link: null,
    github_link: "https://github.com/jevontcg-69/portfolio",
    featured: true,
  },

  // ---------- STRICT NDA / CONFIDENTIAL ENTERPRISE & CLIENT SYSTEMS ----------
  {
    id: "ers-om-hub",
    title: "Centralized O&M Working Hub (Confidential / NDA)",
    rpgQuestName: "Classified Vault: Unified O&M Command",
    questType: "Main Quest",
    rank: "S-RANK",
    category: "Enterprise Systems",
    clientOrOrg: "Enterprise Renewable Energy (Internal)",
    period: "2025 – Present",
    status: "NDA PROTECTED",
    isStrictNda: true,
    ndaNotice:
      "Protected under Enterprise NDA — User interfaces, internal database schemas, and proprietary operational workflows cannot be publicly disclosed.",
    summary:
      "Architected and deployed an all-in-one internal O&M platform integrated with the Odoo Helpdesk Ticketing system—replacing fragmented WhatsApp/email coordination and accelerating customer response speed by 70%+.",
    description:
      "High-level public summary: Replaced ad-hoc communication channels with a centralized internal O&M hub integrated directly with Odoo Helpdesk Ticketing, unifying ticket routing, scheduling, safety/calibration tracking, and automated reporting. UI screenshots and internal schemas are withheld under confidentiality policy.",
    challenge:
      "Moving high-volume field and back-office operations off scattered messaging threads and into a unified ticketing and dispatch pipeline.",
    architecture: [
      "Integrated O&M platform directly with Odoo Helpdesk Ticketing system",
      "Automated workflow orchestration via n8n & Google Apps Script (UI & schemas withheld under NDA)",
      "Verified public outcome: 70%+ faster customer response speed & zero manual reporting",
    ],
    impactLoot: [
      "70%+ Faster Response",
      "Odoo Helpdesk Sync",
      "NDA Protected UI",
    ],
    tech_stack: ["Odoo Helpdesk", "n8n", "Google Apps Script", "SQL", "RBAC"],
    image_url: null,
    visualTheme: "nda",
    demo_link: null,
    github_link: null,
    featured: true,
  },
  {
    id: "ers-odoo-erp",
    title: "Odoo 17 ERP Delivery & Multi-Team Solar Ecosystem (NDA)",
    rpgQuestName: "Classified Vault: The RM30,000 ERP Shield",
    questType: "Main Quest",
    rank: "S-RANK",
    category: "Enterprise Systems",
    clientOrOrg: "Enterprise Renewable Energy (Internal)",
    period: "2025 – Present",
    status: "NDA PROTECTED",
    isStrictNda: true,
    ndaNotice:
      "Protected under Enterprise NDA — Internal ERP modules, executive dashboards, and cross-departmental UAT artifacts are confidential.",
    summary:
      "Led Odoo 17 migration & requirement audits (saving RM30,000+), built a 10-member Digital Ops PM app (-70% to -80% report prep time), and led UAT across 7 solar functions.",
    description:
      "High-level public summary: Directed internal ERP delivery, prevented unnecessary third-party customizations through requirement audits, automated executive project reporting, and coordinated cross-functional UAT across 7 departments. Internal interfaces are confidential.",
    challenge:
      "Preventing costly third-party ERP bloat while unifying multi-department operations and slashing manual management report preparation time.",
    architecture: [
      "Internal ERP views & executive BI screens withheld under NDA",
      "Verified public outcome: Over RM30,000 saved in ERP customization costs",
      "Verified public outcome: 70%–80% faster management report preparation",
    ],
    impactLoot: [
      "RM 30,000+ Cost Saved",
      "70%–80% Faster Reports",
      "7 Cross-Functions UAT",
    ],
    tech_stack: ["Odoo 17", "Python", "PostgreSQL", "Power BI", "VPS Backups"],
    image_url: null,
    visualTheme: "nda",
    demo_link: null,
    github_link: null,
    featured: true,
  },
  {
    id: "travel-hospitality-ops",
    supabaseId: "05bd3347-75de-43b5-98fd-dddd1379aa98",
    title: "Travel & Hospitality Operations & Invoicing Platform (NDA)",
    rpgQuestName: "Classified Vault: Booking-to-Billing Engine",
    questType: "Guild Contract",
    rank: "S-RANK",
    category: "Web & Full-Stack",
    clientOrOrg: "Private Travel & Hospitality Client",
    period: "2026 – Present",
    status: "NDA PROTECTED",
    isStrictNda: true,
    ndaNotice:
      "Protected under Client NDA — Client identity, application interfaces, invoice templates, and operational workflows cannot be disclosed.",
    summary:
      "Designed and built a private internal operations tracker and proforma invoice management system backed by PostgreSQL and VPS hosting, improving booking-to-billing visibility.",
    description:
      "High-level public summary: Delivered a private, self-hosted internal operations and proforma billing platform backed by PostgreSQL on VPS infrastructure. UI screenshots and proprietary business logic are strictly confidential under client agreement.",
    challenge:
      "Providing end-to-end booking-to-billing visibility through a secure, privately hosted relational platform.",
    architecture: [
      "Application UI & client billing workflows withheld under Client NDA",
      "Backed by relational PostgreSQL database & dedicated VPS hosting",
      "Improved internal booking-to-billing operational visibility",
    ],
    impactLoot: [
      "Booking-to-Billing Visibility",
      "PostgreSQL + VPS Stack",
      "Client NDA Protected",
    ],
    tech_stack: ["React", "PostgreSQL", "VPS Hosting"],
    image_url: null,
    visualTheme: "nda",
    demo_link: null,
    github_link: null,
    featured: true,
  },
  {
    id: "membership-rbac-system",
    title: "Centralized Membership Management System (NDA)",
    rpgQuestName: "Classified Vault: RBAC Access Citadel",
    questType: "Guild Contract",
    rank: "A-RANK",
    category: "Web & Full-Stack",
    clientOrOrg: "Private Organizational Client",
    period: "2026 – Present",
    status: "NDA PROTECTED",
    isStrictNda: true,
    ndaNotice:
      "Protected under Client NDA — Member management screens, organizational hierarchy, and security rules cannot be publicly shared.",
    summary:
      "Developed a centralized membership management application with Role-Based Access Control (RBAC) to ensure secure data management across different user levels.",
    description:
      "High-level public summary: Engineered a private membership administration platform enforcing tiered Role-Based Access Control (RBAC) for governed data security across user levels. Interface visuals and schema details are withheld under NDA.",
    challenge:
      "Centralizing member administration while strictly isolating data access across distinct organizational permission levels.",
    architecture: [
      "Application screens & permission matrices withheld under Client NDA",
      "Multi-level Role-Based Access Control (RBAC) enforcement",
      "Centralized secure relational data governance",
    ],
    impactLoot: [
      "Multi-Level RBAC Security",
      "Governed Data Access",
      "Client NDA Protected",
    ],
    tech_stack: ["Full-Stack Web", "PostgreSQL", "RBAC"],
    image_url: null,
    visualTheme: "nda",
    demo_link: null,
    github_link: null,
    featured: false,
  },
];

export const JOURNEY_NODES: JourneyNode[] = [
  {
    id: "ers-specialist",
    supabaseId: "0cac2c16-3c34-4bb1-8ac1-96d7a68ad1c2",
    eraType: "career",
    rpgChapter: "CHAPTER VI • ENTERPRISE COMMAND",
    title: "Software Support Specialist — Digital Project Management",
    organization: "ERS Energy",
    location: "Malaysia / Regional Renewable Energy",
    year: "Oct 2025 – Present",
    status: "ACTIVE",
    chaosBefore:
      "O&M requests scattered across WhatsApp/email, weekly reports compiled manually in Google Sheets, and RM30,000+ in proposed 3rd-party ERP customizations.",
    orderAfter:
      "Centralized O&M Hub (+70% faster response), 10/10 team adoption on automated PM app (-70% to -80% report prep time), RM30k+ saved in Odoo 17, and 7-department Solar UAT unified.",
    summary:
      "Entrusted after rapid internship progression to lead internal software delivery, digital transformation, and operational systems across residential solar and utility-scale BESS teams.",
    highlights: [
      "Centralized O&M Working Hub: Accelerated customer response speed by 70%+, eliminated manual reporting, and improved resource visibility.",
      "Digital Operations PM App: Adopted by all 10 team members with live executive dashboard sync, cutting report preparation time by 70%–80%.",
      "Odoo 17 ERP Delivery & Cost Savings: Led migration, maintenance & custom modules; audited business requirements to save over RM30,000.",
      "Enterprise Residential Solar Ecosystem & International Rollout: Led cross-departmental UAT across 7 functions and drove QIR/MRIR site-launch readiness for an international mega project.",
      "Workflow Automation & Reliability: Automated Rooftop CRM bulk lead deduplication, survey routing, and daily database/server backups.",
    ],
    loot: ["RM30,000+ ERP Saved", "-80% Reporting Time", "+70% O&M Speed", "7-Team UAT Cleared"],
    order: 7,
  },
  {
    id: "freelance-consultant",
    eraType: "consulting",
    rpgChapter: "CHAPTER V • INDEPENDENT ARCHITECT",
    title: "Independent Systems Consultant & Full-Stack Developer",
    organization: "Freelance Consulting",
    location: "Indonesia & International (Remote)",
    year: "2026 – Present",
    status: "ACTIVE",
    chaosBefore:
      "Clients managing daily freight workflows, tour bookings, proforma billing, and member registries across disconnected tools with limited visibility.",
    orderAfter:
      "Tailored web & operational platforms backed by PostgreSQL, VPS hosting, and Role-Based Access Control (RBAC) delivering end-to-end operational clarity.",
    summary:
      "Gathering business requirements and delivering production corporate web platforms and private PostgreSQL/VPS operational systems across logistics, travel, automotive audio, and membership organizations.",
    highlights: [
      "Logistics Client (Ultima Global Logistic): Delivered corporate website alongside a tailored operational system centralizing daily logistics workflows.",
      "Travel & Hospitality Client (NDA): Built an internal operations tracker and proforma invoicing platform on PostgreSQL and VPS hosting.",
      "Membership Management System (NDA) & Harrison Labs: Built an RBAC-secured membership platform and launched hlabsinternational.com.",
    ],
    loot: ["PostgreSQL + VPS Stack", "Live Client Systems", "Strict NDA & RBAC Governance"],
    order: 6,
  },
  {
    id: "ers-intern",
    supabaseId: "df582c4d-06a0-4761-8ba4-4f51f451e12c",
    eraType: "career",
    rpgChapter: "CHAPTER IV • THE PROVING GROUND",
    title: "Software Developer Intern",
    organization: "ERS Energy",
    location: "Malaysia",
    year: "Mar 2025 – Sep 2025",
    status: "COMPLETED",
    chaosBefore:
      "Rapidly scaling solar and BESS teams needed custom internal tooling without waiting on slow external software vendors.",
    orderAfter:
      "Delivered high-impact internal tools across field and back-office teams, earning direct progression to full-time Digital Project Management leadership.",
    summary:
      "Built and automated internal operational tools across residential solar and BESS teams, progressing from intern to full-time Digital Project Management lead in 7 months.",
    highlights: [
      "Engineered internal software solutions and workflow automations directly adopted by operational teams.",
      "Bridged ground-level engineering workflows with management reporting needs.",
    ],
    loot: ["Promoted to Full-Time Specialist", "Enterprise App Delivery"],
    order: 5,
  },
  {
    id: "sesna-intern",
    supabaseId: "b2128c24-97b0-4764-8d23-dacf277ede09",
    eraType: "career",
    rpgChapter: "CHAPTER III • QUANTITATIVE ENERGY R&D",
    title: "Research and Development Intern",
    organization: "PT Sumber Energi Surya Nusantara (SESNA Group)",
    location: "Jakarta, Indonesia",
    year: "Aug 2024 – Feb 2025",
    status: "COMPLETED",
    chaosBefore:
      "Commercial hybrid solar-diesel proposals required quantitative power-flow feasibility and accurate short-term load curves.",
    orderAfter:
      "SIMULINK Hybrid PV-Diesel simulation twin + 3 optimized Python time-series load forecasting models + battery sizing workflows.",
    summary:
      "Translated physics modeling and Python data science into commercial renewable-energy feasibility simulations.",
    highlights: [
      "Developed Hybrid PV-Diesel simulation models using SIMULINK to support system feasibility and design.",
      "Built 3 optimized Python time-series models for short-term load forecasting through data generation and analysis.",
      "Contributed to preliminary battery sizing calculations for project planning and client-specific energy solutions.",
    ],
    loot: ["3 Python Forecasting Models", "Hybrid PV-Diesel Simulink Twin"],
    order: 4,
  },
  {
    id: "usm-physics",
    supabaseId: "a4570a96-da5e-42ac-b7ec-afdccf91fa1b",
    eraType: "education",
    rpgChapter: "CHAPTER II • FIRST-PRINCIPLES ACADEMY",
    title: "Bachelor of Science (B.Sc.) (Hons) in Physics",
    organization: "Universiti Sains Malaysia (USM), Penang",
    location: "Penang, Malaysia • CGPA: 3.37 / 4.00",
    year: "2021 – 2025",
    status: "COMPLETED",
    summary:
      "Forged a first-principles analytical mindset across physics, data analysis (Python, SQL, R, Power BI, Excel), and campus organizational leadership.",
    highlights: [
      "Dean's List honoree; Minor in Astronomy.",
      "Coursework & Projects: Data Analysis (Python, SQL, R, Power BI, Excel); Startup Profit Prediction (Multiple Linear Regression in Python); Final Year Project on PtSn for DMFC Applications.",
      "Executive Committee, PKA USM (2023 – 2024): Delivered 3 skill-training workshops and led member engagement initiatives.",
    ],
    loot: ["B.Sc. (Hons) Physics", "Dean's List", "PKA USM Exco"],
    order: 3,
  },
  {
    id: "swinburne-foundation",
    supabaseId: "8e3e64b8-5f55-406b-a138-941765535aa0",
    eraType: "education",
    rpgChapter: "CHAPTER I • ORIGIN & ACADEMIC DISTINCTION",
    title: "Foundation in Science & Cambridge IGCSE",
    organization: "Swinburne University of Technology, Sarawak",
    location: "Kuching, Malaysia • CGPA: 3.74 / 4.00",
    year: "2020 – 2021",
    status: "COMPLETED",
    summary:
      "Graduated with high distinction following 5 A*s & 3 As in Cambridge IGCSE, earning Swinburne's premier academic scholarship and top unit commendation.",
    highlights: [
      "Deputy Vice-Chancellor's Academic Excellence Award recipient.",
      "Commended Top Scorer in FSE10024 Introductory Physical Science (Semester 2, 2020).",
      "Cambridge IGCSE (2020): 5 A*s (Mathematics, Physics, Biology, Chemistry, History) & 3 As.",
      "Non-Commissioned Officer, Boys' Brigade (2018 – Present): Led teams of 40 and 20; completed Leadership Development Courses. Member, LEO Clubs (2018 – 2020).",
    ],
    loot: ["CGPA 3.74 / 4.00", "DVC Excellence Award", "Top Scorer Commendation"],
    order: 1,
  },
];

export const TROPHY_ITEMS: TrophyItem[] = [
  {
    id: "erp-savings-milestone",
    title: "RM 30,000+ Odoo 17 Cost Optimization",
    rpgTitle: "Treasury Guardian",
    rarity: "Legendary",
    issuer: "ERS Energy",
    date: "2025-11-01",
    displayDate: "2025 – Present",
    type: "milestone",
    description:
      "Audited ERP business requirements and delivered custom Odoo 17 solutions in-house, saving over RM30,000 in unnecessary third-party customizations.",
    image_url: null,
  },
  {
    id: "top-scorer-swinburne",
    supabaseId: "5c2ddaad-ad82-45bc-8d79-6f5506e62964",
    title: "Top Scorer — FSE10024 Introductory Physical Science",
    rpgTitle: "Apex Physicist Commendation",
    rarity: "Legendary",
    issuer: "Swinburne University of Technology",
    date: "2021-04-19",
    displayDate: "April 2021",
    type: "award",
    description:
      "Awarded official Letter of Commendation as Top Scorer in FSE10024 Introductory Physical Science (Semester 2, 2020).",
    image_url: "/award1.jpg",
  },
  {
    id: "dvc-scholarship",
    supabaseId: "8b69d07d-bff9-4060-875d-9254df592480",
    title: "Deputy Vice-Chancellor's Academic Excellence Award",
    rpgTitle: "Chancellor's Crest",
    rarity: "Legendary",
    issuer: "Swinburne University of Technology, Sarawak",
    date: "2020-08-12",
    displayDate: "August 2020",
    type: "award",
    description:
      "Awarded merit scholarship at Swinburne University of Technology in recognition of academic excellence.",
    image_url: null,
  },
  {
    id: "usm-deans-list",
    supabaseId: "d5ccc514-2cb5-4283-aace-0382d553cc43",
    title: "Dean's List — B.Sc. (Hons) Physics",
    rpgTitle: "Scholar of Penang",
    rarity: "Epic",
    issuer: "Universiti Sains Malaysia (USM)",
    date: "2022-09-20",
    displayDate: "September 2022",
    type: "award",
    description:
      "Recognized on the School of Physics Dean's List at Universiti Sains Malaysia.",
    image_url: null,
  },
  {
    id: "boys-brigade-leadership",
    title: "Non-Commissioned Officer & Campus Leadership",
    rpgTitle: "Vanguard Commander",
    rarity: "Epic",
    issuer: "Boys' Brigade • PKA USM • LEO Clubs",
    date: "2024-06-01",
    displayDate: "2018 – Present",
    type: "leadership",
    description:
      "Led teams of 40 and 20 for fundraising and annual camps in Boys' Brigade; delivered 3 skill-training workshops as PKA USM Exco; managed nationwide seminar logistics in LEO Clubs.",
    image_url: null,
  },
  {
    id: "igcse-distinction",
    supabaseId: "ff0ffec1-69d3-443f-bffa-34662ddb99ad",
    title: "Cambridge IGCSE — 5 A*s & 3 As",
    rpgTitle: "Polymath Foundation",
    rarity: "Rare",
    issuer: "Cambridge Assessment International Education",
    date: "2020-06-15",
    displayDate: "2020",
    type: "milestone",
    description:
      "Achieved 5 A*s (Mathematics, Physics, Biology, Chemistry, History) and 3 As (Business Studies, Chinese Language, English).",
    image_url: null,
  },
];
