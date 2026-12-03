/**
 * Everything personal on the site lives here.
 * Edit this file to change copy, projects, skills or links. No HTML needed.
 */

export const site = {
  name: "Narayan Shanku",
  initials: "NS",
  url: "https://narayanshanku.com",
  role: "AI Engineer · Forward Deployed Engineer",
  location: "Cincinnati, OH",
  email: "narayan.r.shanku@gmail.com",
  resume: "/images/my-cv.pdf",
  description:
    "Narayan Shanku is an AI engineer and forward deployed engineer who ships LLM systems into real workflows, end to end, from first conversation to production metrics.",
  // Shown in the hero status pill. Keep it short and true.
  status: "Open to AI Engineer / FDE roles · 2026",
  // Analytics. Set ONE of these; leave both empty to disable.
  // Google Tag Manager container ID ("GTM-…"). GA4 is then configured inside GTM.
  gtmId: "GTM-N54MD8RQ",
  // Or a direct GA4 Measurement ID ("G-…"), from GA: Admin → Data streams → your stream.
  gaMeasurementId: "",
  // Google Apps Script endpoint used by the contact form.
  contactEndpoint:
    "https://script.google.com/macros/s/AKfycbywUaV9Sjscf6Gi0uw1q0ZB8bZIyVNnbfHElcvpl3Vmb62zzY_BtoYTS75ulPujwMPT/exec",
};

export const socials = [
  { label: "GitHub", href: "https://github.com/Narayan-Shanku", handle: "Narayan-Shanku" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/narayan-shanku/", handle: "in/narayan-shanku" },
  { label: "Email", href: `mailto:${site.email}`, handle: site.email },
];

export const hero = {
  kicker: "AI Engineer · Forward Deployed Engineer",
  headline: "I ship AI into the messy middle of real workflows.",
  // Words in the headline that get the highlighter treatment.
  highlight: "messy middle",
  lede:
    "I sit with the people doing the work, find the step that is actually broken, and build the LLM system that fixes it: integrated with their data, evaluated like software, and deployed where they already work.",
};

/** The forward-deployed loop. This is the "how I work" section. */
export const loop = [
  {
    step: "01",
    title: "Embed",
    body: "Start with the user, not the model. Shadow the workflow, map the systems it touches, and find the one decision that is slow, expensive or wrong.",
  },
  {
    step: "02",
    title: "Define the eval",
    body: "Write down what “good” means before writing a prompt: test cases from real data, pass/fail criteria, and the metric the business already cares about.",
  },
  {
    step: "03",
    title: "Prototype",
    body: "A thin vertical slice in days, not a deck. Retrieval, tools and guardrails wired to real data so stakeholders can react to something that runs.",
  },
  {
    step: "04",
    title: "Ship",
    body: "APIs, auth, databases, cloud deployment and observability. The unglamorous integration work is where most AI projects die, so it is where I spend my time.",
  },
  {
    step: "05",
    title: "Measure",
    body: "Instrument everything, track quality and cost, and turn usage into dashboards people trust. If it cannot be measured, it cannot be improved.",
  },
];

/** Short proof points shown under the hero. Keep them factual. */
export const proof = [
  { value: "Enterprise", label: ".NET + SQL systems shipped at HCL Technologies" },
  { value: "120+", label: "students taught in hands-on data labs" },
  { value: "MS IS", label: "University of Cincinnati, Dec 2026" },
];

export type Project = {
  title: string;
  summary: string;
  problem: string;
  approach: string;
  outcome: string;
  stack: string[];
  category: "AI" | "Full-stack" | "Data";
  links: { label: string; href: string }[];
  featured?: boolean;
  status?: "Live" | "In progress" | "Shipped";
};

/**
 * Add AI projects at the top of this list as you build them.
 * category "AI" gets highlighted styling automatically.
 */
export const projects: Project[] = [
  {
    title: "House Buddy",
    summary:
      "Household inventory app that enriches items by UPC with nutrition and eco scores, deployed live on Azure.",
    problem:
      "People track pantry items with notes and memory, with no view of what they own, where it lives, or how healthy it is.",
    approach:
      "Schema-first model for products, places and inventory. A single “manage items” flow calls Open Food Facts plus a fallback UPC API, then writes quantity, expiry and location in place.",
    outcome:
      "A live, shareable web app on Azure App Service + Azure SQL, with external API integration and fallbacks handled like production code.",
    stack: ["C#", "ASP.NET Core", "EF Core", "Azure App Service", "Azure SQL", "REST APIs"],
    category: "Full-stack",
    status: "Live",
    featured: true,
    links: [
      { label: "Live demo", href: "https://inventorymanagement202512021656021234-bxcwg3apckcvhkbt.northcentralus-01.azurewebsites.net" },
      { label: "GitHub", href: "https://github.com/Narayan-Shanku/HouseBuddy" },
    ],
  },
  {
    title: "F1 Driver Performance Profile",
    summary:
      "Decision-ready driver analytics from 1950–2024 qualifying and race data, built around custom KPIs.",
    problem:
      "F1 data is dense and inconsistent across eras. A manager needs one answer fast: how well is this driver actually performing?",
    approach:
      "Multi-year data model with standardized result flags and position deltas. Custom KPIs for qualifying strength, reliability, points efficiency and race consistency (stdev-based).",
    outcome:
      "A KPI strip, diagnostic charts and season summaries that answer the question in seconds. The same eval-first thinking I now apply to LLM systems.",
    stack: ["Tableau", "KPI design", "Data modeling", "SQL"],
    category: "Data",
    status: "Shipped",
    featured: true,
    links: [
      { label: "Dashboard", href: "https://public.tableau.com/app/profile/narayan.shanku/viz/F1DriverPerformanceProfile/DriverPerformanceDashboard" },
    ],
  },
  {
    title: "BuildMate",
    summary:
      "Multi-entity architecture management system with schema-first design and cloud-ready deployment.",
    problem:
      "Manage related architecture-domain entities with consistent CRUD, stable relationships and deployable persistence.",
    approach:
      "Relational schema first, multi-level CRUD across related entities, validation and error handling, configured for Azure hosting with Azure SQL.",
    outcome: "Proof I can design the database, build the app layer and ship it like a real system.",
    stack: ["C#", "ASP.NET Core", "EF Core", "Azure SQL"],
    category: "Full-stack",
    status: "Shipped",
    links: [{ label: "GitHub", href: "https://github.com/Narayan-Shanku/BuildMate" }],
  },
  {
    title: "Netflix Usage Dashboard",
    summary: "Viewing patterns, segmentation and trends turned into a scannable story.",
    problem: "Explain usage behavior so decision-makers can spot trends and outliers quickly.",
    approach: "Defined KPIs, validated filters, and designed the layout for scanning with supporting breakdowns.",
    outcome: "A narrative dashboard with consistent KPI logic.",
    stack: ["Tableau", "Analytics", "Storytelling"],
    category: "Data",
    status: "Shipped",
    links: [
      { label: "Dashboard", href: "https://public.tableau.com/app/profile/narayan.shanku/viz/NetflixDashboard_17621331802460/Netflix" },
    ],
  },
];

/**
 * Toolbox. Prune anything you would not want to be grilled on in an interview.
 */
export const toolbox = [
  {
    group: "AI engineering",
    items: [
      "LLM APIs (Claude, OpenAI)",
      "RAG & retrieval",
      "Embeddings & vector search",
      "Tool use & agents",
      "MCP",
      "Prompt & eval design",
      "Structured outputs",
      "Python",
    ],
  },
  {
    group: "Product engineering",
    items: ["C#", "ASP.NET Core", "EF Core", "REST APIs", "TypeScript", "JavaScript", "Razor Pages", "Git"],
  },
  {
    group: "Cloud & delivery",
    items: ["Azure App Service", "Azure SQL", "GitHub Actions", "API integration", "n8n / Zapier", "UAT & stakeholder releases"],
  },
  {
    group: "Data & measurement",
    items: ["SQL", "Data modeling", "Databricks", "PySpark", "Delta Lake", "Tableau", "Power BI", "KPI design"],
  },
];

export const experience = [
  {
    role: "Graduate Teaching Assistant",
    org: "University of Cincinnati",
    period: "Current",
    body: "Lead hands-on labs for 120+ students, turning messy business problems into clear, repeatable analytical workflows. Most of the job is translation: meeting people where they are and getting them to a working result.",
    tags: ["Python", "Data analysis", "Excel", "Mentoring"],
  },
  {
    role: "MS, Information Systems",
    org: "University of Cincinnati",
    period: "Expected Dec 2026",
    body: "Depth in data platforms and applied AI for business decisions: Generative AI, data warehousing & BI, big data integration, data mining.",
    tags: ["Generative AI", "Data warehousing", "Big data", "Data mining"],
  },
  {
    role: "Software Engineer",
    org: "HCL Technologies",
    period: "Enterprise delivery",
    body: "Built and supported enterprise applications with cross-functional teams and stakeholder-facing releases. Learned what it takes to ship inside a customer's constraints: their data, their review process, their deadlines.",
    tags: [".NET", "APIs", "SQL", "EF Core", "UAT"],
  },
];

/**
 * The /now page (https://nownownow.com/about). Update it every month or so.
 * Keep each item short and true.
 */
export const now = {
  updated: "2026-12-02",
  sections: [
    {
      title: "Building",
      items: [
        "This site and its journal, as a place to log what I build and learn in public.",
        "Small LLM prototypes with evals written first, so I can tell whether a change actually helped.",
      ],
    },
    {
      title: "Learning",
      items: [
        "Retrieval, tool use and agent patterns, and how they fail in production.",
        "Eval design: turning a fuzzy “is this answer good?” into checks that run in CI.",
      ],
    },
    {
      title: "Finishing",
      items: ["MS in Information Systems at the University of Cincinnati, graduating December 2026."],
    },
    {
      title: "Looking for",
      items: [
        "AI Engineer and Forward Deployed Engineer roles where I can sit close to customers and ship.",
      ],
    },
  ],
};

/** Education shown on /resume. */
export const education = [
  {
    degree: "MS, Information Systems",
    org: "University of Cincinnati",
    period: "Expected Dec 2026",
    detail: "Generative AI · Data warehousing & BI · Big data integration · Data mining · Data visualization",
  },
];
