// Single source of truth for site copy. Update here — every section reads from this file.
// Grounded in Carlo Menoro - CV.pdf and this project's actual repos; nothing here should
// claim more than what's documented in WIA_Executive_Interview_Project / the dataset
// and platform repos this portfolio describes.

export type Status = "Complete" | "In Development" | "Architecture Complete" | "Planned Prototype";

export const site = {
  name: "Carlo Menoro",
  title: "AI & Automation | Business Intelligence | Data Analytics",
  titleShort: "Data Analytics & Automation Professional",
  supportingLine: "Power BI • SQL • Python • Google Apps Script • AI-Assisted Automation",
  location: "Metro Manila, Philippines",
  email: "plukcarlomenoro@gmail.com",
  github: "https://github.com/DAcarlomenoro-coder",
  linkedin: null as string | null, // no LinkedIn URL has been provided — omit until one exists
  resumeFile: "/resume/Carlo_Menoro_Senior_BI_Analytics_Resume.pdf",
  siteUrl: "https://carlo-menoro-professional-portfolio.vercel.app",
  // No headshot has been provided yet — Avatar renders initials until a real
  // photo is added at public/photo.jpg (then set this to "/photo.jpg").
  photo: null as string | null,
  versionANote:
    "Education: Bachelor of Science in Entrepreneurship, NBS College, Quezon City (2018–2022). Magna Cum Laude, Pioneer Valedictorian, CGPA 3.80; former President and Event Management Chairman, Student Entrepreneurs’ Society.",
};

export const seo = {
  title: "Carlo Menoro — AI & Automation | Business Intelligence | Data Analytics",
  description:
    "Portfolio of Carlo Menoro, a DataCamp Certified Data Analyst with 5+ years of reporting, data quality, workflow improvement, and AI-assisted automation experience.",
  keywords: [
    "DataCamp Certified Data Analyst",
    "Business Intelligence",
    "AI Automation",
    "Analytics Specialist",
    "Data Analytics",
    "Power BI",
    "SQL",
    "Python",
    "Dashboard Development",
    "Executive Reporting",
    "Data Quality",
    "Data Governance",
    "KPI Reporting",
    "Reporting Automation",
    "Process Improvement",
    "Microsoft Power Platform",
    "Analytics Engineering",
    "AI-Assisted Automation",
  ],
};

export const summary = {
  heading: "Transforming business processes with analytics and AI-assisted automation.",
  body: [
    "I'm a business intelligence and data analytics professional with 5+ years of experience in reporting, data quality, workflow improvement, and AI-assisted automation across healthcare, finance, CRM, and AI data environments.",
    "I use AI-assisted workflow design, SQL, Python, Power BI, Excel, Google Workspace, and Google Apps Script to identify repetitive work, improve processes, validate outputs, document workflows, and translate technical solutions into practical guidance for stakeholders.",
  ],
  notOverstating:
    "I'm explicit throughout this site about what's current BI experience, what's a developing specialization, and what's a concept — see the status label on every project and capability.",
  // Subtle credential mention for Home/About — keep accurate to how each
  // credential is actually classified elsewhere on this site (IBM's is a
  // single Coursera course, not a full IBM Professional Certificate).
  credentialLine: "DataCamp Certified Data Analyst and SQL Associate, with IBM Business Intelligence (BI) Essentials.",
};

// ============================================================
// Personal brand — Business Process Improvement & AI-Assisted Delivery
// ============================================================
// Central positioning theme, referenced from the Hero/About intro.
export const brandTheme = "Transforming Business Processes Through Analytics, Intelligent Automation, and Data-Driven Decision Making";

export const approach = {
  eyebrow: "My Approach",
  title: "Technology supports the story. Business improvement is the story.",
  body: "I believe the purpose of analytics extends beyond reporting. The real value comes from improving how people work, strengthening business processes, increasing data quality, and enabling better decisions. My approach combines Business Intelligence, analytics, automation, and AI-assisted solution design to create practical solutions that reduce manual effort, improve governance, and deliver measurable business value.",
};

// The signature visual — one consolidated methodology, not three
// overlapping lists. Phase labels double as the "Solution Delivery
// Methodology" lifecycle; the step detail is written in the "How I Deliver
// Solutions" voice.
export const processFlow = [
  { phase: "Business Understanding", detail: "Start from the business challenge, not the tool." },
  { phase: "Current-Process Analysis", detail: "Understand how the work actually happens today, and where it breaks down." },
  { phase: "Pain-Point & Root-Cause Analysis", detail: "Diagnose the specific problem, not just its symptoms." },
  { phase: "Requirements & Data Analysis", detail: "Analyze the data available and define what a solution needs to do." },
  { phase: "Solution Architecture & Design", detail: "Design a practical solution scoped to the actual problem." },
  { phase: "Analytics & Automation Development", detail: "Build the reporting, analytics, and automation the design calls for." },
  { phase: "Validation", detail: "Validate results with the stakeholders who'll actually use them." },
  { phase: "Deployment", detail: "Deploy into real operational use, not just a demo." },
  { phase: "Measuring Business Impact", detail: "Measure the outcome against the original business challenge." },
  { phase: "Continuous Improvement", detail: "Treat the solution as a starting point, not a finish line." },
];

export const businessValue = {
  eyebrow: "How I Create Business Value",
  intro: "Organized around outcomes, not tools — every item below ties back to specific work in my Professional Experience or Projects.",
  items: [
    { title: "Improving Data Quality", detail: "Evaluated AI datasets and metadata at Appen and developed data validation solutions for reporting accuracy." },
    { title: "Strengthening Data Governance", detail: "CRM health standards, structured QA workflows, and reporting standards built to hold up under audit, not just look good in a demo." },
    { title: "Automating Manual Processes", detail: "Replaced manual Excel and internal-system workflows with automated reporting at Vector — real hours saved, not just a cleaner spreadsheet." },
    { title: "Increasing Reporting Efficiency", detail: "Daily, weekly, and monthly KPI reporting engineered to run consistently instead of being rebuilt by hand each cycle." },
    { title: "Supporting Executive Decision-Making", detail: "Advised C-suite leaders at JACCS through executive reports and strategic presentations grounded in the underlying data." },
    { title: "Standardizing Business Processes", detail: "Structured quality-assurance workflows and reporting standards that replaced ad hoc, inconsistent processes at every stop." },
    { title: "Improving Operational Visibility", detail: "Power BI monitoring views that surface data-quality and performance issues before they become executive-level problems." },
    { title: "Enabling Cross-functional Collaboration", detail: "Coordinated stakeholders across departments at JACCS around shared business goals and reporting requirements." },
    { title: "Building Scalable Reporting Solutions", detail: "Configuration-driven platforms like ESIP, designed to be reconfigured for new data rather than rebuilt from scratch." },
    { title: "Driving Continuous Improvement", detail: "Root-cause analysis and process-improvement action built into the day-to-day work, not a separate initiative." },
  ],
};

export const aiAssistedDevelopment = {
  eyebrow: "AI-Assisted Solution Development",
  title: "AI accelerates the work. I own every decision.",
  intro:
    "I use AI responsibly to accelerate business analysis, requirements gathering, architecture exploration, technical documentation, prototype development, code assistance, testing support, and solution refinement.",
  ownership:
    "AI accelerates my work, but every business decision, architecture choice, validation, testing, and final approval remains under my ownership.",
};

export const careerDirection = {
  eyebrow: "Career Direction",
  title: "Where my Business Intelligence foundation is intentionally headed next.",
  intro:
    "Building on my BI, analytics, and automation experience, these are areas where I continue to deepen my skills through learning and project work. Power Platform tools beyond Power BI remain developing capabilities.",
  items: [
    { title: "Analytics Engineering", detail: "Dimensional modeling, validation frameworks, and configuration-driven data platforms, built on top of BI reporting fundamentals." },
    { title: "Microsoft Power Platform", detail: "Extending Power BI reporting into Power Automate, Power Apps, and Dataverse for governed, low-code business applications." },
    { title: "Python Automation", detail: "Using Python to accelerate data preparation, validation, and reporting pipelines that previously required manual effort." },
    { title: "AI-Assisted Business Solutions", detail: "Applying AI as an accelerant for solution design, with human review built into every workflow." },
    { title: "Enterprise Data Quality", detail: "Formalizing the data-quality and governance discipline from my BI work into repeatable, documented frameworks." },
    { title: "Workflow Automation", detail: "Reducing manual, spreadsheet-driven processes through structured, auditable automation." },
    { title: "Data Governance", detail: "Single, agreed KPI definitions and clear ownership — the foundation every reporting layer above it depends on." },
  ],
};

export const journey = [
  { label: "Business Intelligence", detail: "Executive dashboards and reporting foundations" },
  { label: "Reporting & Analytics", detail: "KPI design, financial and operational analysis" },
  { label: "Automation", detail: "Reporting and workflow automation to remove manual effort" },
  { label: "Analytics Engineering", detail: "Dimensional modeling, validation, configuration-driven platforms" },
  { label: "Power Platform", detail: "Extending BI into low-code apps, workflow, and governed data" },
  { label: "AI-Assisted Business Solutions", detail: "Using AI to accelerate design while keeping humans in the loop" },
];

export type ExperienceEntry = {
  title: string;
  company: string;
  dates: string;
  bullets: string[];
  tech: string[];
};

export const experience: ExperienceEntry[] = [
  {
    title: "Data Analytics Manager",
    company: "Independent / Freelance – Project-Based",
    dates: "Sep 2026 – Present",
    bullets: [
      "Manage project-based analytics, business intelligence, and reporting initiatives.",
      "Design automated reporting workflows and dashboards using SQL, Python, Power BI, and Google Apps Script.",
      "Develop data validation and process automation solutions to improve reporting accuracy and efficiency.",
      "Translate business requirements into actionable insights and scalable analytical solutions.",
    ],
    tech: ["SQL", "Python", "Power BI", "Google Apps Script", "Data Validation", "Workflow Automation"],
  },
  {
    title: "Senior Data Analyst",
    company: "Vector Outsourcing Solutions Philippines Inc.",
    dates: "May 2024 – Sep 2026",
    bullets: [
      "Engineered daily, weekly, and monthly KPI reporting in Power BI and Excel, using DAX-based measures to improve consistency and support faster operational decisions.",
      "Used Python and Google Apps Script to automate recurring reporting and reduce manual consolidation across Excel and Google Workspace workflows, shortening turnaround time and limiting processing error.",
      "Applied SQL-based analysis to convert medical-billing, insurance, and accounts-receivable data into financial and operational reporting for management planning.",
      "Partnered with QA and operations leaders to validate performance data, identify trends, troubleshoot discrepancies, and drive process improvements.",
    ],
    tech: ["Power BI", "DAX", "SQL", "Python", "Excel", "Google Apps Script", "Google Workspace"],
  },
  {
    title: "Business Analyst",
    company: "JACCS Finance Philippines Corp.",
    dates: "Feb 2023 – Apr 2024",
    bullets: [
      "Analyzed financial and industry KPIs using SQL-based queries and Excel models to surface trends and support revenue-oriented business propositions.",
      "Built supporting Power BI dashboards and reporting views used to advise leaders through executive reports, competitive research, and strategic presentation decks.",
      "Used Python for lightweight data preparation and analysis and coordinated cross-department data collection around shared business goals.",
    ],
    tech: ["Power BI", "SQL", "Python", "Excel", "Financial Analytics", "Process Improvement"],
  },
  {
    title: "AI Data Quality Specialist",
    company: "Appen",
    dates: "Apr 2021 – Feb 2023",
    bullets: [
      "Evaluated AI training datasets, metadata quality, and search relevance across AI programs using structured validation and quality-review processes.",
      "Performed data validation, metadata auditing, and quality assurance, translating findings into Excel and Google Sheets quality reports and improvement recommendations.",
      "Analyzed quality trends, identified recurring issues, and collaborated with stakeholders to improve consistency and operational efficiency.",
      "Supported data governance through root-cause analysis, documented feedback, and continuous process improvement.",
    ],
    tech: ["Excel", "Google Sheets", "Data Validation", "Metadata Auditing", "AI Data Quality"],
  },
];

export const powerPlatform = {
  intro:
    "The Microsoft Power Platform extends Business Intelligence and Analytics Engineering past reporting — into the workflows, applications, and governed data that decisions actually run on. Power BI is where I have real reporting depth today; Power Automate, Power Apps, and Dataverse are the direction I'm deliberately building toward next.",
  pillars: [
    {
      name: "Power BI",
      role: "Current capability",
      items: ["Executive dashboards", "KPI reporting", "Semantic models", "Data visualization", "DAX", "Power Query"],
    },
    {
      name: "Power Automate",
      role: "Developing capability",
      items: ["Workflow automation", "Approval routing", "Notifications", "Scheduled processes"],
    },
    {
      name: "Power Apps",
      role: "Developing capability",
      items: ["Internal operational applications", "Guided review workflows", "Business process digitization"],
    },
    {
      name: "Microsoft Dataverse",
      role: "Developing capability",
      items: ["Business entities", "Data governance", "Business rules", "Relationships", "Audit history"],
    },
  ],
  exploring: {
    heading: "Exploring — not production experience",
    body: "Power Pages and Copilot Studio are technologies I'm currently exploring. I'm naming them here for transparency about direction, not claiming hands-on production work with either.",
    items: ["Power Pages", "Copilot Studio"],
  },
  current: [
    "Power BI",
    "Power Query",
    "DAX",
    "SQL",
    "Python",
    "Dashboard Development",
    "Business Intelligence Reporting",
    "Data Validation",
    "Reporting Automation",
  ],
  developing: [
    "Power Automate",
    "Power Apps",
    "Dataverse",
    "Microsoft 365 Integration",
    "SharePoint Integration",
    "Power Platform Governance Fundamentals",
  ],
};

export type ProjectCategory =
  | "SQL"
  | "Power BI"
  | "Python"
  | "Analytics Engineering"
  | "AI Automation"
  | "Business Intelligence"
  | "Data Engineering";

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  "SQL",
  "Power BI",
  "Python",
  "Analytics Engineering",
  "AI Automation",
  "Business Intelligence",
  "Data Engineering",
];

export type Project = {
  title: string;
  status: Status;
  categories: ProjectCategory[];
  note?: string;
  description: string;
  // Business-first framing (flagship projects only) — shown ahead of the
  // technical description so each project reads as a business-improvement
  // initiative first, a technology demonstration second.
  businessChallenge?: string;
  businessSolution?: string;
  businessOutcome?: string;
  focus: string[];
  links?: { label: string; href: string }[];
};

export const featuredProjects: Project[] = [
  {
    title: "Enterprise Sales & Operations Dataset / Executive BI",
    status: "In Development",
    categories: ["Analytics Engineering", "Data Engineering", "Power BI", "Python", "Business Intelligence"],
    note: "Dataset, validation framework and executive Power BI dashboard built; broader ESIP platform in development.",
    businessChallenge: "Executive reporting depends on reliable data models and consistent KPI definitions.",
    businessSolution: "A configuration-driven Python dataset generator and Kimball-style analytical model supporting Power Query ETL, DAX measures, validation, and executive Power BI reporting.",
    businessOutcome: "The data foundation and standalone executive dashboard are complete; the broader platform remains in development.",
    description: "Synthetic enterprise sales and operations dataset with a dimensional model, validation framework, reusable DAX measures, and executive Power BI reporting.",
    focus: ["Python", "Kimball dimensional modeling", "Power Query", "DAX", "Power BI", "Data validation"],
  },
  {
    title: "Commerce Reporting Automation",
    status: "Complete",
    categories: ["Data Engineering", "AI Automation", "Business Intelligence"],
    note: "Portfolio reporting workflow with synthetic commerce data.",
    businessChallenge: "Manual reporting consolidation can introduce inconsistent KPI calculations.",
    businessSolution: "A governed raw-to-clean reporting pipeline with documented normalization and validation rules, deterministic KPI aggregation, and automated testing.",
    businessOutcome: "A repeatable, tested reporting workflow and clean analytical output.",
    description: "A Google Sheets and Apps Script ETL pipeline with validated synthetic commerce data, deterministic KPI aggregation, and automated tests.",
    focus: ["Google Sheets", "Google Apps Script", "Data Validation", "KPI Reporting", "Automated Testing"],
  },
  {
    title: "Commercial Analytics Dashboard",
    status: "Complete",
    categories: ["Python", "Business Intelligence"],
    note: "Originally developed as the Grace & Stella Commercial Intelligence Platform.",
    businessChallenge:
      "Commercial and leadership teams needed to explore revenue, profitability, and promotional performance themselves, not wait on a static export.",
    businessSolution:
      "A live, interactive Streamlit application (Python/Pandas/Plotly) covering revenue, margin, promotions, channels, products, and country performance.",
    businessOutcome:
      "A deployed application stakeholders can open and explore directly — real evidence of shipped, usable output, not a screenshot.",
    description:
      "An executive dashboard analyzing revenue, gross profit, net profit, promotions, channels, products, and country performance — deployed as a live, interactive Streamlit application using portfolio-safe synthetic data. No private client, customer, or employer information is displayed.",
    focus: ["Python", "Pandas", "Plotly", "Streamlit", "Commercial analytics"],
    links: [
      { label: "Live application", href: "https://commercial-intelligence-portal.plukcarlo-menoro.chatgpt.site" },
      { label: "GitHub repository", href: "https://github.com/DAcarlomenoro-coder/grace-stella-commercial-dashboard" },
    ],
  },
  {
    title: "AI-Assisted Product Information Management Platform",
    status: "Architecture Complete",
    categories: ["AI Automation", "Data Engineering"],
    note: "Prototype planned next.",
    businessChallenge:
      "Manually identifying supplier products from photos and drafting listings is slow, inconsistent, and doesn't scale.",
    businessSolution:
      "A human-in-the-loop AI-assisted design — AI accelerates identification and drafting, a person makes every publish decision — with full audit history built into the architecture from the start.",
    businessOutcome:
      "Architecture Complete — the design de-risks the build phase before a line of code is written; no application exists yet, so there's no production outcome to report.",
    description:
      "An AI-assisted PIM concept with solution architecture, data model, AI pipeline, and governance framework for supplier product identification, metadata extraction, and Shopify listing workflows. Human-in-the-loop approval and audit history are built into the design; the prototype remains planned.",
    focus: [
      "AI-assisted product enrichment",
      "Human review workflow",
      "Product governance",
      "Audit history",
      "Cloud-based intake (Google Drive)",
      "Shopify integration concept",
    ],
  },
];

export const powerPlatformConcept: Project = {
  title: "Data Quality Review & Approval Platform",
  status: "Planned Prototype",
  categories: ["Analytics Engineering", "Data Engineering", "AI Automation"],
  description:
    "A conceptual architecture — not a deployed or production solution — for an enterprise data-quality review platform built entirely on the Microsoft Power Platform, connected to Python validation services already proven in my other projects.",
  focus: ["Data quality review", "Business rules", "Guided approvals", "Audit trail", "Executive reporting"],
};

export const powerPlatformConceptFlow = [
  { step: "Power Apps", detail: "Guided review interface for analysts and stakeholders" },
  { step: "Power Automate", detail: "Approval routing, notifications, and scheduled validation runs" },
  { step: "Dataverse", detail: "Governed business entities, business rules, and audit history" },
  { step: "Power BI", detail: "Executive reporting on data-quality trends and outstanding exceptions" },
  { step: "Python validation services", detail: "The same validation logic already used in ESIP and the reporting automation projects" },
];

export const additionalCaseStudies = [
  {
    title: "Australian Logistics Performance Dashboard",
    status: "Complete" as const,
    categories: ["Power BI", "Business Intelligence"] as ProjectCategory[],
    note: "Independent portfolio project · Synthetic Australian logistics data · Deployed to Power BI Service",
    businessChallenge: "Provide a single, trustworthy view of delivery reliability, customer profitability, and subcontractor performance.",
    businessSolution: "Built a Power Query cleaning pipeline, five-table star schema, 20 explicit DAX measures, and four report pages with slicers and data-quality checks.",
    businessOutcome: "Reconciled 1,500 delivery records, AUD 419,380.88 in revenue and 80.35% on-time performance. Deployed the report to Power BI Service; public embedding is restricted by tenant permissions.",
    description: "End-to-end BI case study using a synthetic 2026 logistics dataset: executive overview, delivery performance, customer intelligence, and subcontractor scorecard. Includes the original four-page Power BI PDF and editable PBIX.",
    tech: ["Power BI", "Power Query", "DAX", "Star Schema", "Data Quality", "Power BI Service"],
    links: [
      { label: "Read case study", href: "/projects/australian-logistics" },
      { label: "View report PDF", href: "/Australian_Logistics_Performance_Dashboard.pdf" },
      { label: "Download PBIX", href: "/Australian_Logistics_Performance_Dashboard.pbix" },
    ],
  },
  {
    title: "Healthcare Revenue Dashboard",
    status: "Implemented Workflow" as const,
    categories: ["Business Intelligence"] as ProjectCategory[],
    description:
      "Automated financial reconciliation and balance-monitoring system for patient-ledger monitoring, revenue reconciliation, adjustments, and exception review.",
    tech: ["Google Sheets", "Google Apps Script", "Excel", "Reporting Automation"],
  },
  {
    title: "SQL Business Analytics Portfolio",
    status: "Portfolio Analysis Project" as const,
    categories: ["SQL", "Business Intelligence"] as ProjectCategory[],
    description:
      "PostgreSQL analysis for business performance and decision support — data validation, customer segmentation, trend queries, and ranking logic using CTEs and window functions.",
    tech: ["SQL", "PostgreSQL", "CTEs", "Window Functions"],
  },
];

export const analyticsEngineering = {
  intro: "A developing specialization, built directly on top of the BI foundation above — not a separate track.",
  items: [
    { title: "Data Modeling", detail: "Kimball dimensional modeling applied to the ESIP star schema." },
    { title: "ETL Concepts", detail: "Power Query and governed ETL pipelines moving raw data into clean, validated tables." },
    { title: "Validation Frameworks", detail: "Rules applied at generation/ingestion time rather than discovered downstream." },
    { title: "Semantic Models", detail: "Reusable DAX measure libraries defining each KPI once, referenced consistently across reports." },
    { title: "Enterprise Reporting", detail: "Executive-facing dashboards built on governed, documented data models." },
    { title: "Testing", detail: "Automated test coverage on ETL logic (43/43 passing on the reporting-automation pipeline)." },
    { title: "Documentation", detail: "Data dictionaries, relationship diagrams, and architecture decision records as standard practice." },
    { title: "Reusable Architectures", detail: "Configuration-driven, seed-driven systems designed to be reconfigured, not rewritten." },
  ],
};

export const aiAutomation = {
  intro: "AI as an accelerant for solution design — not a replacement for engineering judgment, and never auto-publishing without review.",
  ownership:
    "AI accelerates my work, but every business decision, architecture choice, validation, testing, and final approval remains under my ownership.",
  items: [
    { title: "Business analysis & requirements gathering", detail: "AI accelerates surfacing and structuring requirements — I own what actually goes into the scope." },
    { title: "Architecture exploration", detail: "Used to compare design options quickly, as with the three architecture paths evaluated for the PIM platform — the recommendation and decision are mine." },
    { title: "Technical documentation", detail: "Architecture decisions, risk registers, and open questions tracked explicitly before code is written." },
    { title: "Prototype development & code assistance", detail: "Used throughout this site's own development, documented rather than hidden." },
    { title: "Testing support", detail: "Validation rules enforced at generation/ETL time, with AI helping generate test coverage — not replace it." },
    { title: "Solution refinement", detail: "Iterating on a working design faster, with every refinement reviewed before it ships." },
    { title: "Python automation", detail: "Data generation, validation, and analytics pipelines across ESIP and the Commercial Analytics Dashboard." },
    { title: "Human-in-the-loop review", detail: "Every AI-assisted design here — the PIM platform especially — keeps a human approval step by design." },
    { title: "Explainable business rules", detail: "Validation and governance logic that can be read and audited, not opaque model output." },
  ],
};

export const coreCapabilities = [
  "AI-Assisted Automation", "Workflow Automation", "Process Improvement", "Prompt Development",
  "Reporting Automation", "Business Intelligence", "SQL", "Python", "Power BI", "DAX", "Excel",
  "Google Sheets", "Google Apps Script", "Google Workspace", "Data Validation", "Data Quality",
  "KPI Reporting", "Documentation", "Stakeholder Management", "Root-Cause Analysis", "CRM Data Quality",
];

export const techStack = [
  { category: "AI & Automation", items: ["AI-assisted workflow design", "Google Apps Script", "Automation", "Human-in-the-loop review", "Prompt development"] },
  { category: "Data & Analytics", items: ["SQL", "PostgreSQL", "Python", "Pandas", "NumPy", "Excel", "Google Sheets"] },
  { category: "Business Intelligence", items: ["Power BI", "Power Query", "DAX", "Dashboard Design", "Semantic Models", "Data Modeling", "Executive Reporting"] },
  { category: "Tools & Collaboration", items: ["Git", "GitHub", "VS Code", "Jira", "Google Workspace"] },
  { category: "Developing Power Platform Skills", items: ["Power Automate", "Power Apps", "Dataverse"] },
];

// ============================================================
// Professional Credentials — Certifications / Professional Learning / Badges
// ============================================================
// Every field here is verified against the actual certificate PDF/badge
// files in public/credentials/<slug>/ — cross-checked, for the ones with a
// public verification link, against the issuer's own verification page.
// Never invent a credential ID or verification URL for a *future* entry —
// those stay in futureCredentials with no dates/IDs until actually earned.

export type CredentialClassification = "Certification" | "Professional Learning" | "Badge and Achievement";

export type Certification = {
  slug: string;
  badgeEmoji: string;
  name: string;
  provider: string;
  classification: CredentialClassification[];
  issued: string;
  validUntil?: string;
  credentialId?: string;
  verificationUrl?: string;
  badgeImage?: string;
  certificateFile?: string;
  certificatePreview?: string;
  summary: string;
  skillsValidated: string[];
  whatLearned: string;
  realWorldApplication: string;
  relatedProjects: string[]; // Project titles — matched against featuredProjects/additionalCaseStudies
};

export const certifications: Certification[] = [
  {
    slug: "datacamp-certified-data-analyst",
    badgeEmoji: "🎖️",
    name: "DataCamp Certified Data Analyst",
    provider: "DataCamp",
    classification: ["Certification", "Badge and Achievement"],
    issued: "August 3, 2026",
    validUntil: "August 2, 2028",
    credentialId: "DA0020890574399",
    verificationUrl: "https://www.datacamp.com/certificate/DA0020890574399",
    badgeImage: "/credentials/datacamp-certified-data-analyst/badge.png",
    certificateFile: "/credentials/datacamp-certified-data-analyst/certificate.pdf",
    certificatePreview: "/credentials/datacamp-certified-data-analyst/certificate-preview.png",
    summary:
      "DataCamp's full Certified Data Analyst credential — a multi-stage assessment (timed testing, an open-ended coding challenge, and a manually-graded practical exam) validating practical capability in data analysis, SQL, data management, analytical reporting, and communicating insights through applied assessment, not a single short course.",
    skillsValidated: [
      "Analytic Fundamentals",
      "Exploratory Analysis",
      "Data Management",
      "Visualization and Reporting",
      "SQL",
      "Analytical Problem-Solving",
      "Technical Reporting",
      "Communicating Insights to Non-Technical Audiences",
    ],
    whatLearned:
      "The certification's practical exam required building a technical report for a data-science-manager audience and then adapting the same findings into a non-technical presentation — the same translation between technical depth and stakeholder-facing communication that executive reporting requires day to day, assessed under exam conditions rather than self-reported.",
    realWorldApplication:
      "Directly the discipline behind every stakeholder-facing deliverable in my Professional Experience — executive reports at JACCS, KPI reporting at Vector, and structured data-quality review at Appen — and the same translation-to-audience skill behind every project write-up on this site.",
    relatedProjects: ["Enterprise Sales & Operations Dataset / Executive BI", "Commercial Analytics Dashboard", "SQL Business Analytics Portfolio"],
  },
  {
    slug: "datacamp-sql-associate",
    badgeEmoji: "🏅",
    name: "SQL Associate",
    provider: "DataCamp",
    classification: ["Certification", "Badge and Achievement"],
    issued: "August 1, 2026",
    validUntil: "July 31, 2028",
    credentialId: "SQA0017590201915",
    badgeImage: "/credentials/datacamp-sql-associate/badge.png",
    certificateFile: "/credentials/datacamp-sql-associate/certificate.pdf",
    certificatePreview: "/credentials/datacamp-sql-associate/certificate-preview.png",
    summary:
      "A practical SQL certification involving hands-on assessment work — live problem-solving against relational data, not multiple-choice recall.",
    skillsValidated: [
      "SQL",
      "PostgreSQL",
      "Data Cleaning",
      "Data Type Conversion",
      "Categorical-data Standardization",
      "Aggregations",
      "Filtering",
      "Multi-table JOINs",
      "Relational Database Analysis",
      "Business Reporting",
      "Analytical Problem-Solving",
    ],
    whatLearned:
      "Writing and reasoning through SQL under exam conditions — cleaning and standardizing relational data, converting data types, joining across multiple tables, filtering, and building aggregations that answer a specific business question rather than just returning a technically correct result set.",
    realWorldApplication:
      "The same SQL discipline shows up directly in my Professional Experience — SQL-based reporting behind KPI and financial analysis at Vector and JACCS, and project-based reporting automation.",
    relatedProjects: ["SQL Business Analytics Portfolio", "Enterprise Sales & Operations Dataset / Executive BI"],
  },
  {
    slug: "ibm-bi-essentials",
    badgeEmoji: "📊",
    name: "Business Intelligence (BI) Essentials",
    provider: "IBM (via Coursera)",
    classification: ["Professional Learning"],
    issued: "July 21, 2026",
    credentialId: "8PU3O8X5O4NU",
    verificationUrl: "https://coursera.org/verify/8PU3O8X5O4NU",
    certificateFile: "/credentials/ibm-bi-essentials/certificate.pdf",
    certificatePreview: "/credentials/ibm-bi-essentials/certificate-preview.png",
    summary:
      "An IBM course on Coursera covering what Business Intelligence is and how organizations turn raw data into decisions — the conceptual foundation underneath the dashboards I build. A single course, not a full IBM Professional Certificate.",
    skillsValidated: [
      "Business Intelligence Fundamentals",
      "KPI Concepts",
      "Reporting",
      "Dashboards",
      "Data-informed Decision-Making",
      "BI Roles, Processes, and Business Applications",
    ],
    whatLearned:
      "How BI programs are structured end to end — from defining KPIs and reporting requirements through dashboard design and decision support — and the shared vocabulary to talk with stakeholders about BI maturity, not just build the reports.",
    realWorldApplication:
      "Directly underneath my day-to-day work: KPI reporting at Vector and JACCS and independent analytics projects, and the governance/KPI-definition discipline behind the Enterprise Sales Intelligence Platform.",
    relatedProjects: ["Enterprise Sales & Operations Dataset / Executive BI"],
  },
  {
    slug: "datacamp-ai-for-data-analysts",
    badgeEmoji: "🤖",
    name: "AI for Data Analysts",
    provider: "DataCamp",
    classification: ["Professional Learning"],
    issued: "July 9, 2026",
    credentialId: "Statement of Accomplishment #48,589,544",
    certificateFile: "/credentials/datacamp-ai-for-data-analysts/certificate.pdf",
    certificatePreview: "/credentials/datacamp-ai-for-data-analysts/certificate-preview.png",
    summary:
      "A 4-hour DataCamp course on how AI tools accelerate a modern analytics workflow — prompt-driven exploration, drafting, and reporting — without replacing the analyst's own judgment. A course completion, not a professional certification.",
    skillsValidated: [
      "AI-assisted Analytics",
      "Generative AI in Analyst Workflows",
      "Prompting for Analytical Work",
      "Productivity and Workflow Support",
      "Responsible Use of AI",
      "Communicating and Refining Analytical Outputs",
    ],
    whatLearned:
      "Practical prompting patterns for analytics work — using generative AI to accelerate data exploration, drafting, and reporting, communicating and refining AI-assisted output, and where to keep a human in the loop rather than trust AI output blindly.",
    realWorldApplication:
      "The same discipline behind every AI-assisted design on this site — the AI-Assisted PIM Platform and the Power Platform Solution Concept both keep a human-in-the-loop review step by design, not as an afterthought.",
    relatedProjects: ["AI-Assisted Product Information Management Platform", "Data Quality Review & Approval Platform"],
  },
];

export type FutureCredential = { provider: string; status: "Planned" | "In Progress" | "Future Goal" };
// Reserved slots — intentionally not started yet. Move an entry out of this
// list and into `certifications` above once it's actually earned. Every
// entry must carry a visible, unearned status — never shown bare next to a
// completed credential.
export const futureCredentials: FutureCredential[] = [
  { provider: "Microsoft", status: "Future Goal" },
  { provider: "Azure", status: "Future Goal" },
  { provider: "Power BI", status: "Future Goal" },
  { provider: "Microsoft Fabric", status: "Future Goal" },
  { provider: "AWS", status: "Future Goal" },
  { provider: "Snowflake", status: "Future Goal" },
  { provider: "dbt", status: "Future Goal" },
  { provider: "Databricks", status: "Future Goal" },
  { provider: "Google", status: "Future Goal" },
  { provider: "Coursera", status: "Future Goal" },
  { provider: "Tableau", status: "Future Goal" },
  { provider: "Oracle", status: "Future Goal" },
  { provider: "PostgreSQL", status: "Future Goal" },
  { provider: "LinkedIn Learning", status: "Future Goal" },
  { provider: "Cisco", status: "Future Goal" },
];

// 📚 Additional Professional Learning — real, but not tied to a certificate
// file/detail page (a scholarship program and self-directed practice, not
// course completions with issuer-verified documents).
export const professionalLearning = [
  "Data Engineering Philippines Scholar — 2025",
  "Enterprise BI Platform Development (self-directed)",
  "Advanced Power BI Development (self-directed)",
  "Enterprise Analytics Engineering (self-directed)",
  "AI Solution Architecture (self-directed)",
  "Python Automation Projects (self-directed)",
];

export const professionalLearningFuture: FutureCredential[] = [
  { provider: "Google Advanced Data Analytics Professional Certificate", status: "In Progress" },
  { provider: "Coursera Professional Certificates", status: "Future Goal" },
  { provider: "DataCamp Skill Tracks", status: "In Progress" },
  { provider: "Microsoft Learn Achievements", status: "Future Goal" },
  { provider: "IBM Learning Paths", status: "Future Goal" },
];

export const badgesAchievementsFuture: FutureCredential[] = [
  { provider: "Microsoft Applied Skills", status: "Future Goal" },
  { provider: "GitHub Achievements", status: "Future Goal" },
  { provider: "Kaggle", status: "Future Goal" },
  { provider: "Hackathons or speaking engagements", status: "Future Goal" },
];

// ============================================================
// Learning Roadmap
// ============================================================

export const roadmap = {
  completed: [
    { title: "AI for Data Analysts", provider: "DataCamp", date: "Jul 2026" },
    { title: "IBM BI Essentials", provider: "IBM via Coursera", date: "Jul 2026" },
    { title: "SQL Associate", provider: "DataCamp", date: "Aug 2026" },
    { title: "Certified Data Analyst", provider: "DataCamp", date: "Aug 2026" },
  ],
  inProgress: [
    { title: "Google Advanced Data Analytics Professional Certificate", detail: "In progress" },
    { title: "Microsoft Power BI", detail: "Deepening semantic modeling and DAX beyond current reporting work" },
    { title: "Microsoft Fabric", detail: "Understanding the unified data platform Power BI now sits inside" },
    { title: "Python", detail: "Extending automation and validation scripting beyond current ad hoc use" },
  ],
  planned: [
    { title: "Azure Data Engineering", detail: "" },
    { title: "dbt", detail: "" },
    { title: "Snowflake", detail: "" },
    { title: "Databricks", detail: "" },
    { title: "Analytics Engineering", detail: "A formal credential to back the developing specialization already documented on this site" },
  ],
};

// ============================================================
// Why Work With Me (recruiter section)
// ============================================================

export const whyWorkWithMe = [
  { title: "Business-first thinking", detail: "Every dashboard and query starts from the business question — KPI design at Vector and JACCS was always in service of a specific decision, not a technical exercise." },
  { title: "SQL expertise", detail: "DataCamp SQL Associate–certified, with SQL-based reporting, validation, and analytics across my BI and project-based work." },
  { title: "Business Intelligence", detail: "5+ years of professional experience in reporting, data quality, workflow improvement, and analytics, backed by IBM BI Essentials." },
  { title: "Reporting automation", detail: "Replaced manual Excel and internal-system workflows with automated reporting at Vector — measured in hours saved, not just cleaner spreadsheets." },
  { title: "Dashboard development", detail: "Power BI and Streamlit dashboards shipped from KPI definition through to a deployed, usable interface — not just static exports." },
  { title: "AI-assisted analytics", detail: "AI for Data Analysts–certified, and I use AI daily to accelerate analysis while keeping a human review step in every workflow." },
  { title: "Data quality", detail: "Evaluated AI datasets and metadata at Appen and developed data validation solutions for reporting accuracy." },
  { title: "Process improvement", detail: "Structured QA workflows and reporting standards that replaced ad hoc, inconsistent processes at every stop." },
  { title: "Stakeholder communication", detail: "Advised C-suite leaders directly at JACCS through executive reports and strategic presentations." },
  { title: "Continuous learning", detail: "Three CV-listed credentials plus AI for Data Analysts completed in 2026 — the Learning Roadmap on this site is kept current, not a one-time snapshot." },
  { title: "Leadership", detail: "Manage project-based analytics and BI initiatives, translating business requirements into actionable solutions." },
];

// ============================================================
// Blog — topics only. No article bodies exist yet; don't fabricate them.
// ============================================================

export type BlogTopic = { title: string; teaser: string };

export const blogTopics: BlogTopic[] = [
  { title: "How I Earned SQL Associate", teaser: "What the DataCamp SQL Associate exam actually tests, and how I prepared for it." },
  { title: "My Business Intelligence Journey", teaser: "From ad hoc reporting to structured BI — how the last five years actually went." },
  { title: "Using AI as a Data Analyst", teaser: "Where AI genuinely speeds up analytics work, and where it doesn't." },
  { title: "Learning PostgreSQL", teaser: "Notes from going deeper into PostgreSQL specifically, beyond generic SQL." },
  { title: "Building Dashboards with Power BI", teaser: "A walkthrough of how I actually build a Power BI report, start to finish." },
  { title: "Preparing for Microsoft Fabric", teaser: "What I'm learning as Power BI reporting moves into the wider Fabric platform." },
  { title: "Transitioning Toward Analytics Engineering", teaser: "Why I'm building this specialization deliberately, and what's still missing." },
];

