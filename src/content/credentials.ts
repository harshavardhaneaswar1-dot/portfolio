export const CREDENTIAL_CATEGORIES = [
  "Data & Analytics",
  "AI & Prompting",
  "Web & Python",
] as const;

export type CredentialCategory = (typeof CREDENTIAL_CATEGORIES)[number];

export type CredentialType =
  | "Internship"
  | "Job Simulation"
  | "Course"
  | "Certification";

export type CredentialFileFormat = "PDF" | "PNG" | "JPG";

export type Credential = {
  slug: string;
  title: string;
  issuer: string;
  /** Human-readable date shown in the UI. */
  date: string;
  /** ISO date used only for ordering (latest first). */
  sortDate: string;
  category: CredentialCategory;
  type: CredentialType;
  summary: string;
  skills: string[];
  /** Path relative to `public/`, without basePath. */
  preview: string;
  /** Original allowlisted file, relative to `public/`, without basePath. */
  file: {
    href: string;
    format: CredentialFileFormat;
  };
  credentialId?: string;
  originalTitle?: string;
  /** External verification URL — only when printed on the credential itself. */
  verifyUrl?: string;
  highlight?: string;
};

const credentialList: Credential[] = [
  {
    slug: "aws-foundations-prompt-engineering",
    title: "Foundations of Prompt Engineering",
    issuer: "AWS Training & Certification",
    date: "26 Dec 2026",
    sortDate: "2026-12-26",
    category: "AI & Prompting",
    type: "Certification",
    summary:
      "Completed the Foundations of Prompt Engineering course and earned an AWS Training & Certification completion certificate.",
    skills: ["Prompt Engineering"],
    preview: "/credentials/previews/aws-foundations-prompt-engineering.webp",
    file: {
      href: "/credentials/files/aws-foundations-prompt-engineering.pdf",
      format: "PDF",
    },
  },
  {
    slug: "kaggle-pandas",
    title: "Pandas",
    issuer: "Kaggle",
    date: "26 Dec 2026",
    sortDate: "2026-12-26",
    category: "Data & Analytics",
    type: "Course",
    summary: "Certificate of completion for the Pandas course on Kaggle.",
    skills: ["Pandas", "Python"],
    preview: "/credentials/previews/kaggle-pandas.webp",
    file: {
      href: "/credentials/files/kaggle-pandas.png",
      format: "PNG",
    },
  },
  {
    slug: "tata-data-visualisation",
    title: "Data Visualisation: Empowering Business with Effective Insights",
    issuer: "Tata · Forage",
    date: "25 Dec 2026",
    sortDate: "2026-12-25",
    category: "Data & Analytics",
    type: "Job Simulation",
    summary:
      "Completed practical tasks in framing the business scenario, choosing the right visuals, creating effective visuals, and communicating insights and analysis.",
    skills: [
      "Data Visualisation",
      "Visual Design",
      "Insight Communication",
    ],
    preview: "/credentials/previews/tata-data-visualisation.webp",
    file: {
      href: "/credentials/files/tata-data-visualisation.pdf",
      format: "PDF",
    },
  },
  {
    slug: "elevate-labs-internship",
    title: "Data Analyst Internship",
    issuer: "Elevate Labs",
    date: "29 Jun – 17 Aug 2026",
    sortDate: "2026-08-23",
    category: "Data & Analytics",
    type: "Internship",
    summary:
      "Completed a 50-day remote Data Analyst internship with consistent, high-quality delivery; awarded Best Performer. Certificate dated 23 Aug 2026.",
    skills: [
      "Data Preparation",
      "Data Analysis",
      "Data Visualisation",
      "Stakeholder Communication",
    ],
    preview: "/credentials/previews/elevate-labs-internship.webp",
    file: {
      href: "/credentials/files/elevate-labs-internship.jpg",
      format: "JPG",
    },
    highlight: "Best Performer",
  },
  {
    slug: "simplilearn-free-data-analyst",
    title: "Free Data Analyst Course",
    issuer: "Simplilearn SkillUp",
    date: "30 Jul 2026",
    sortDate: "2026-07-30",
    category: "Data & Analytics",
    type: "Course",
    summary:
      "Successfully completed the Free Data Analyst Course and earned a certificate of completion.",
    skills: ["Data Analysis"],
    preview: "/credentials/previews/simplilearn-free-data-analyst.webp",
    file: {
      href: "/credentials/files/simplilearn-free-data-analyst.pdf",
      format: "PDF",
    },
    credentialId: "10535657",
  },
  {
    slug: "simplilearn-power-bi",
    title: "Power BI for Beginners",
    issuer: "Simplilearn SkillUp · Microsoft",
    date: "26 Jul 2026",
    sortDate: "2026-07-26",
    category: "Data & Analytics",
    type: "Course",
    summary:
      "Successfully completed the Power BI for Beginners online course, a Microsoft Power BI learning programme on Simplilearn SkillUp.",
    skills: ["Power BI", "Data Visualisation"],
    preview: "/credentials/previews/simplilearn-power-bi.webp",
    file: {
      href: "/credentials/files/simplilearn-power-bi.pdf",
      format: "PDF",
    },
    credentialId: "10512937",
  },
  {
    slug: "deloitte-data-analytics",
    title: "Data Analytics Job Simulation",
    issuer: "Deloitte Australia · Forage",
    date: "5 Jul 2026",
    sortDate: "2026-07-05",
    category: "Data & Analytics",
    type: "Job Simulation",
    summary:
      "Completed practical tasks in data analysis and forensic technology, interpreting data to support investigation and reporting.",
    skills: ["Data Analysis", "Forensic Technology"],
    preview: "/credentials/previews/deloitte-data-analytics.webp",
    file: {
      href: "/credentials/files/deloitte-data-analytics.pdf",
      format: "PDF",
    },
  },
  {
    slug: "ibm-prompt-engineering",
    title: "Prompt Engineering for Everyone",
    issuer: "IBM Skills Network · Cognitive Class",
    date: "26 Apr 2026",
    sortDate: "2026-04-26",
    category: "AI & Prompting",
    type: "Course",
    summary:
      "Successfully completed and received a passing grade in Prompt Engineering for Everyone (AI0117EN), provided by IBM Skills Network on cognitiveclass.ai.",
    skills: ["Prompt Engineering"],
    preview: "/credentials/previews/ibm-prompt-engineering.webp",
    file: {
      href: "/credentials/files/ibm-prompt-engineering.pdf",
      format: "PDF",
    },
    verifyUrl:
      "https://courses.cognitiveclass.ai/certificates/643cb38d875b43029a61f514a5076718",
  },
  {
    slug: "reliance-python-programming",
    title: "Python Programming",
    issuer: "Reliance Foundation Skilling Academy · Skill India Digital Hub",
    date: "23 Apr 2026",
    sortDate: "2026-04-23",
    category: "Web & Python",
    type: "Course",
    summary:
      "Successfully completed the 90-hour online Python Programming course offered by Reliance Foundation Skilling Academy through Skill India Digital Hub.",
    skills: ["Python"],
    preview: "/credentials/previews/reliance-python-programming.webp",
    file: {
      href: "/credentials/files/reliance-python-programming.pdf",
      format: "PDF",
    },
  },
  {
    slug: "mindluster-html-image-links",
    title: "Creating Image Links in HTML",
    issuer: "Mindluster",
    date: "23 Apr 2026",
    sortDate: "2026-04-23",
    category: "Web & Python",
    type: "Course",
    summary:
      "Completed a 1-hour Mindluster course on creating links with images in HTML. The certificate is issued in Spanish.",
    skills: ["HTML"],
    preview: "/credentials/previews/mindluster-html-image-links.webp",
    file: {
      href: "/credentials/files/mindluster-html-image-links.pdf",
      format: "PDF",
    },
    credentialId: "18e4530c",
    originalTitle: "Cómo crear enlaces con imágenes en HTML",
  },
];

/** All published credentials, newest first. */
export const credentials: Credential[] = credentialList.sort((a, b) =>
  b.sortDate.localeCompare(a.sortDate),
);
