import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Instrument_Serif, Manrope } from "next/font/google";
import { SITE } from "@/lib/site";
import "./globals.css";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-instrument",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.siteUrl),
  title: {
    default: "Goram Harsha Vardhan Naik — Data Analyst & Web Developer",
    template: "%s · Goram Harsha Vardhan Naik",
  },
  description:
    "Portfolio of Goram Harsha Vardhan Naik — B.Tech AI & Data Science student, Best Performer Data Analyst Intern, and aspiring web developer. Explore verified internship experience, Forage job simulations and 10 certificates.",
  keywords: [
    "Goram Harsha Vardhan Naik",
    "Data Analyst",
    "Web Developer",
    "B.Tech Artificial Intelligence and Data Science",
    "Power BI",
    "SQL",
    "Python",
    "Portfolio",
  ],
  authors: [{ name: SITE.name }],
  alternates: {
    canonical: SITE.siteUrl,
  },
  openGraph: {
    type: "profile",
    title: "Goram Harsha Vardhan Naik — Data Analyst & Web Developer",
    description:
      "50-day Data Analyst internship (Best Performer), Forage job simulations with Tata and Deloitte Australia, and 10 certificates & trainings.",
    url: SITE.siteUrl,
    siteName: "Goram Harsha Vardhan Naik — Portfolio",
    locale: "en_IN",
    images: [
      {
        url: "og-image.png",
        width: 1200,
        height: 630,
        alt: "Goram Harsha Vardhan Naik — Data Analyst & Web Developer portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Goram Harsha Vardhan Naik — Data Analyst & Web Developer",
    description:
      "Data analysis, visualisation and web — internship, job simulations and certificates.",
    images: ["og-image.png"],
  },
};

export const viewport: Viewport = {
  themeColor: "#070B14",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${manrope.variable} ${instrumentSerif.variable}`}
    >
      <body className="min-h-screen bg-paper font-sans text-ink antialiased">
        <a
          href="#main"
          className="sr-only z-[100] rounded-full bg-amber px-5 py-3 text-sm font-semibold text-ink focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
        >
          Skip to main content
        </a>
        {children}
      </body>
    </html>
  );
}
