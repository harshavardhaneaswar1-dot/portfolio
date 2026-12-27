import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { About } from "@/components/sections/About";
import { AppliedWork } from "@/components/sections/AppliedWork";
import { Contact } from "@/components/sections/Contact";
import { Credentials } from "@/components/sections/Credentials";
import { Experience } from "@/components/sections/Experience";
import { FeaturedProjects } from "@/components/sections/FeaturedProjects";
import { Hero } from "@/components/sections/Hero";
import { SkillsEducation } from "@/components/sections/SkillsEducation";
import { Marquee } from "@/components/ui/Marquee";
import { credentials } from "@/content/credentials";

/** Distinct issuers, newest first — used only for the decorative ticker. */
const issuers = Array.from(
  new Set(credentials.map((credential) => credential.issuer)),
);

export default function Home() {
  return (
    <>
      <Header />
      <main id="main" tabIndex={-1} className="outline-none">
        <Hero />
        <Marquee items={issuers} />
        <About />
        <Experience />
        <AppliedWork />
        <FeaturedProjects />
        <Credentials />
        <SkillsEducation />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
