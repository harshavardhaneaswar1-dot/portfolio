import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { About } from "@/components/sections/About";
import { AppliedWork } from "@/components/sections/AppliedWork";
import { Contact } from "@/components/sections/Contact";
import { Credentials } from "@/components/sections/Credentials";
import { Experience } from "@/components/sections/Experience";
import { Hero } from "@/components/sections/Hero";
import { SkillsEducation } from "@/components/sections/SkillsEducation";

export default function Home() {
  return (
    <>
      <Header />
      <main id="main" tabIndex={-1} className="outline-none">
        <Hero />
        <About />
        <Experience />
        <AppliedWork />
        <Credentials />
        <SkillsEducation />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
