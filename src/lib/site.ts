export const SITE = {
  name: "Goram Harsha Vardhan Naik",
  shortName: "Harsha",
  role: "Aspiring Next.js Developer | Data Analyst | App Developer",
  email: "harshavardhaneaswar1@gmail.com",
  github: "https://github.com/harshavardhaneaswar1-dot",
  githubHandle: "harshavardhaneaswar1-dot",
  location: "Andhra Pradesh, India",
  siteUrl: "https://harshavardhaneaswar1-dot.github.io/portfolio/",
} as const;

/**
 * The site is exported under /portfolio on GitHub Pages.
 * next.config.ts `basePath` must always match BASE_PATH.
 * Use this helper once for every file in `public/`.
 */
export const BASE_PATH = "/portfolio";

export function assetPath(path: string): string {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${BASE_PATH}${normalized}`;
}
