export const navItems = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Work", href: "#work" },
  { label: "Projects", href: "#projects" },
  { label: "Credentials", href: "#credentials" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
] as const;

export type HeroStat = {
  /** Final text shown in SSR, without JS and under reduced motion. */
  value: string;
  label: string;
  /** Optional count-up target for the numeric leading value. */
  countTo?: number;
  suffix?: string;
};

export const heroStats: readonly HeroStat[] = [
  {
    value: "50 days",
    label: "Data Analyst internship",
    countTo: 50,
    suffix: " days",
  },
  { value: "Best Performer", label: "Elevate Labs award" },
  { value: "10", label: "Certificates & trainings", countTo: 10 },
];

export const about = {
  paragraphs: [
    "I'm a third-year B.Tech Artificial Intelligence & Data Science student at Dhanalakshmi Srinivasan University, focused primarily on Next.js web development, with additional interests and project experience in data analytics and mobile application development.",
    "During a 50-day remote internship at Elevate Labs, I worked on data preparation, analysis and visualisation — and was named Best Performer. I've also completed job simulations with Tata and Deloitte Australia through Forage, and I keep strengthening my skills through free, practical courses.",
    "My primary web-development framework is Next.js, built on React. I use JavaScript and TypeScript to create responsive interfaces and practical web experiences. I also build mobile applications with React Native and Expo, and explore data through analytics projects. I use AI-assisted development tools to accelerate implementation while reviewing, testing and learning how the code works. This portfolio is built with Next.js, TypeScript, Tailwind CSS and Three.js.",
  ],
  facts: [
    { label: "Based in", value: "Andhra Pradesh, India" },
    { label: "Degree", value: "B.Tech AI & Data Science, 2024–2028" },
    { label: "Current score", value: "74%" },
    { label: "Focus", value: "Next.js development · Data analytics · App development" },
  ],
} as const;

export type ExperienceMetric = {
  /** Final text shown in SSR, without JS and under reduced motion. */
  value: string;
  label: string;
  /** Optional count-up target for the numeric leading value. */
  countTo?: number;
  suffix?: string;
};

export const experience = {
  role: "Data Analyst Intern",
  company: "Elevate Labs",
  programme: "MSME & Skill India recognised programme",
  mode: "Remote",
  period: "29 Jun – 17 Aug 2026",
  duration: "50 days",
  award: "Best Performer",
  certificateNote: "Internship certificate dated 23 Aug 2026",
  metrics: [
    { value: "540K+", label: "transactions analysed", countTo: 540, suffix: "K+" },
    { value: "531K", label: "valid records prepared", countTo: 531, suffix: "K" },
    { value: "4 + 7", label: "exec charts + narrated slides" },
  ] as readonly ExperienceMetric[],
  bullets: [
    "Cleaned and analysed an online retail dataset of 540K+ transactions using Python (pandas) and Excel, preparing 531K valid records.",
    "Uncovered revenue trends — including a November 2011 peak of ~$1.51M and a February low of ~$0.52M — plus the top 10 revenue-generating countries outside the UK and top 10 customers to guide expansion.",
    "Built 4 executive charts and a 7-slide narrated presentation to communicate findings to senior stakeholders.",
    "Awarded Best Performer for consistent, high-quality delivery, analytical thinking, attention to detail and accountability.",
  ],
} as const;

export const simulations = [
  {
    slug: "tata-data-visualisation",
    organisation: "Tata",
    programme: "Forage Job Simulation",
    title: "Data Visualisation: Empowering Business with Effective Insights",
    date: "December 2026",
    summary:
      "A practical job simulation focused on turning a business scenario into clear, effective visuals and communicating the analysis.",
    tasks: [
      "Framing the business scenario",
      "Choosing the right visuals",
      "Creating effective visuals",
      "Communicating insights and analysis",
    ],
    tags: ["Data Visualisation", "Business Insight", "Communication"],
  },
  {
    slug: "deloitte-data-analytics",
    organisation: "Deloitte Australia",
    programme: "Forage Job Simulation",
    title: "Data Analytics Job Simulation",
    date: "July 2026",
    summary:
      "Completed practical tasks in data analysis and forensic technology, interpreting data to support investigation and reporting.",
    tasks: ["Data analysis", "Forensic technology", "Investigation & reporting"],
    tags: ["Data Analysis", "Forensic Technology"],
  },
] as const;

export const skillGroups = [
  {
    title: "Programming Languages",
    items: ["JavaScript", "TypeScript", "Python", "SQL"],
  },
  {
    title: "Web Development",
    items: [
      "Next.js (App Router)",
      "TypeScript",
      "JavaScript",
      "Tailwind CSS",
      "HTML",
      "CSS",
      "React (via Next.js)",
    ],
  },
  {
    title: "App Development",
    items: ["React Native", "Expo"],
  },
  {
    title: "Data Analytics",
    items: ["Power BI", "Pandas", "Microsoft Excel", "Data Cleaning", "Data Visualisation"],
  },
  {
    title: "Tools & Workflow",
    items: [
      "AI-assisted development",
      "Prompt Engineering",
      "Git & GitHub",
      "Data Storytelling",
      "Presentation",
    ],
  },
] as const;

export const portfolioStack = {
  title: "Stack behind this site",
  note: "Used to build and ship this portfolio",
  items: ["Next.js (App Router)", "TypeScript", "Tailwind CSS", "Three.js"],
} as const;

export const education = [
  {
    qualification: "B.Tech, Artificial Intelligence & Data Science",
    institution: "Dhanalakshmi Srinivasan University",
    location: "Samayapuram, Tiruchirappalli, Tamil Nadu",
    period: "2024 – 2028 (Expected)",
    score: "Current score: 74%",
  },
  {
    qualification: "Intermediate (Class XII)",
    institution: "Chaitanya College",
    location: "",
    period: "2024",
    score: "89%",
  },
  {
    qualification: "SSC (Class X)",
    institution: "Chaitanya High School",
    location: "",
    period: "2022",
    score: "78.6%",
  },
] as const;


export const featuredProjects = [
  {
    slug: "eeshara",
    title: "Eeshara",
    category: "Mobile application",
    description:
      "An AI-assisted Android-first music and file app with combined catalogue search, playback queue, playlists, lyrics, document viewing and an AI assistant.",
    stack: ["React Native", "Expo", "TypeScript", "AsyncStorage"],
    highlights: ["Dual-catalogue music search", "Player, queue and playlists", "AI assistant and document viewer"],
    repo: "https://github.com/harshavardhaneaswar1-dot/eeshara",
    visual: "music",
  },
  {
    slug: "retail-sales",
    title: "Retail Sales Dashboard",
    category: "Data analytics · Power BI",
    description:
      "An interactive Superstore report exploring sales, profit, regional performance, product categories and discount patterns across 10,194 order lines.",
    stack: ["Power BI", "Power Query", "DAX"],
    highlights: ["Sales and profit KPIs", "Regional and category analysis", "Discount versus profitability"],
    repo: "https://github.com/harshavardhaneaswar1-dot/projects-of-data-analyst-",
    visual: "retail",
  },
  {
    slug: "telco-churn",
    title: "Telecom Customer Churn",
    category: "Data analytics · Power BI",
    description:
      "A customer churn analysis using 7,043 records to explore how contract type, tenure and service choices relate to customer retention.",
    stack: ["Power BI", "Power Query", "DAX"],
    highlights: ["Churn-rate overview", "Contract and tenure comparisons", "Service-level risk patterns"],
    repo: "https://github.com/harshavardhaneaswar1-dot/projects-of-data-analyst-",
    visual: "churn",
  },
  {
    slug: "netflix-cleaning",
    title: "Netflix Data Cleaning",
    category: "Data preparation · Power BI",
    description:
      "A reproducible Power Query workflow profiling and cleaning the Netflix Titles 2021 dataset (8,807 rows × 12 columns), with documented quality checks.",
    stack: ["Power BI", "Power Query", "Data Quality"],
    highlights: ["Missing-value profiling", "Duplicate and type checks", "Documented cleaning decisions"],
    repo: "https://github.com/harshavardhaneaswar1-dot/harsha-data-cleaning-task1",
    visual: "netflix",
  },
] as const;
