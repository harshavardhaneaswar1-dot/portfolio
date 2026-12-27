import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { featuredProjects } from "@/content/portfolio";

const visualStyles: Record<string, string> = {
  music: "from-indigo-500/35 via-violet-500/15 to-cyan-400/20",
  retail: "from-amber-400/30 via-orange-500/15 to-emerald-400/20",
  churn: "from-cyan-400/25 via-blue-500/20 to-violet-500/25",
  netflix: "from-rose-500/30 via-red-500/15 to-amber-400/20",
};

const visualLabels: Record<string, string> = {
  music: "E E S H A R A  /  MUSIC + AI",
  retail: "RETAIL  /  SALES • PROFIT • REGION",
  churn: "CUSTOMER  /  CHURN ANALYSIS",
  netflix: "NETFLIX  /  DATA QUALITY",
};

export function FeaturedProjects() {
  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="relative overflow-hidden bg-paper py-16 text-ink sm:py-24 lg:py-28"
    >
      <div className="dot-grid pointer-events-none absolute inset-0 opacity-40" aria-hidden="true" />
      <div className="aurora-blob aurora-drift-b -right-28 top-10 h-72 w-72 bg-amber/20" aria-hidden="true" />
      <div className="relative mx-auto max-w-6xl px-4 sm:px-8 lg:px-10">
        <Reveal>
          <SectionHeading
            id="projects-heading"
            index="04"
            eyebrow="Selected Projects"
            tone="light"
            title={<>Built with curiosity.<br /><span className="text-gold-gradient-deep italic">Made to be explored.</span></>}
            description="A selection of mobile development and data analytics projects, with the code and project details available on GitHub."
          />
        </Reveal>

        <div className="mt-9 grid gap-5 sm:mt-12 md:grid-cols-2">
          {featuredProjects.map((project, index) => (
            <Reveal key={project.slug} delay={index * 85} className="h-full">
              <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-ink/10 bg-white/75 shadow-[0_20px_55px_-38px_rgba(7,11,20,0.35)] transition-all duration-500 hover:-translate-y-2 hover:border-amber/50 hover:shadow-[0_32px_70px_-38px_rgba(7,11,20,0.45)]">
                <div className={`relative isolate flex min-h-44 items-end overflow-hidden bg-gradient-to-br ${visualStyles[project.visual]} p-5 sm:min-h-52 sm:p-7`}>
                  <div className="absolute inset-0 opacity-30 [background-image:linear-gradient(to_right,rgba(7,11,20,.18)_1px,transparent_1px),linear-gradient(to_bottom,rgba(7,11,20,.18)_1px,transparent_1px)] [background-size:28px_28px]" aria-hidden="true" />
                  <div className="absolute -right-8 -top-16 h-48 w-48 rounded-full border border-white/35 transition-transform duration-700 group-hover:scale-125" aria-hidden="true" />
                  <div className="absolute -right-2 -top-10 h-36 w-36 rounded-full border border-white/30 transition-transform duration-700 group-hover:rotate-12" aria-hidden="true" />
                  <div className="relative">
                    <p className="font-mono text-[9px] font-semibold tracking-[0.22em] text-ink/65 sm:text-[10px]">{visualLabels[project.visual]}</p>
                    <p className="mt-3 max-w-md font-display text-3xl leading-none tracking-tight text-ink sm:text-4xl">{project.title}</p>
                  </div>
                  <span className="absolute right-5 top-5 rounded-full border border-ink/15 bg-white/35 px-3 py-1 font-mono text-[9px] uppercase tracking-wider text-ink/75 backdrop-blur-sm">0{index + 1}</span>
                </div>

                <div className="flex flex-1 flex-col p-5 sm:p-7">
                  <p className="eyebrow text-[9px] text-amber-deep">{project.category}</p>
                  <p className="mt-3 text-sm leading-relaxed text-ink/70">{project.description}</p>
                  <ul className="mt-5 space-y-2">
                    {project.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2 text-xs leading-relaxed text-ink/75">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-deep" />
                        {item}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {project.stack.map((item) => (
                      <span key={item} className="rounded-full border border-ink/10 bg-paper-deep/60 px-2.5 py-1 text-[10px] font-medium text-ink/70">{item}</span>
                    ))}
                  </div>
                  <div className="mt-auto flex items-center justify-between gap-3 border-t border-ink/10 pt-5 mt-6">
                    <a href={project.repo} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-xs font-bold text-ink transition-colors hover:text-amber-deep">
                      View on GitHub <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1">↗</span>
                    </a>
                    <span className="font-mono text-[9px] uppercase tracking-wider text-ink/40">Source available</span>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
