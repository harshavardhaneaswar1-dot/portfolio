export const navItems = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Work", href: "#work" },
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
    "I'm a third-year B.Tech Artificial Intelligence & Data Science student at Dhanalakshmi Srinivasan University, focused on turning raw data into clear, useful insights.",
    "During a 50-day remote internship at Elevate Labs, I worked on data preparation, analysis and visualisation — and was named Best Performer. I've also completed job simulations with Tata and Deloitte Australia through Forage, and I keep strengthening my skills through free, practical courses.",
    "I'm calm under pressure, detail-oriented and enjoy communicating findings clearly — whether through a chart, a concise slide or a clean web interface. This portfolio itself is built with Next.js, Tailwind CSS and Three.js.",
  ],
  facts: [
    { label: "Based in", value: "Andhra Pradesh, India" },
    { label: "Degree", value: "B.Tech AI & Data Science, 2024–2028" },
    { label: "Current score", value: "74%" },
    { label: "Focus", value: "Data analysis · Visualisation · Web" },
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
    title: "Data & Analytics",
    items: [
      "SQL",
      "Python (pandas)",
      "Microsoft Excel",
      "Power BI",
      "Data Cleaning",
      "Exploratory Data Analysis",
      "Data Visualisation",
    ],
  },
  {
    title: "Web Development",
    items: ["HTML", "CSS", "JavaScript", "React"],
  },
  {
    title: "AI & Workflow",
    items: [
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
