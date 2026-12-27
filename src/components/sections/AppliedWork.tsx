import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TiltCard } from "@/components/ui/TiltCard";
import { SimulationVisual } from "@/components/ui/SimulationVisual";
import { simulations } from "@/content/portfolio";
import { ArrowRightIcon, CheckIcon } from "@/components/ui/icons";

const monograms: Record<string, string> = {
  Tata: "T",
  "Deloitte Australia": "D",
};

export function AppliedWork() {
  return (
    <section
      id="work"
      aria-labelledby="work-heading"
      data-theme="dark"
      className="relative isolate overflow-hidden bg-ink py-14 text-paper sm:py-20 lg:py-28"
    >
      <div
        className="hero-glow pointer-events-none absolute inset-0 opacity-70"
        aria-hidden="true"
      />
      <div
        className="hero-grid pointer-events-none absolute inset-0 opacity-50"
        aria-hidden="true"
      />
      <div
        className="aurora-blob aurora-drift-a -right-24 top-16 h-64 w-64 bg-iris/30 sm:h-[380px] sm:w-[380px]"
        aria-hidden="true"
      />
      <div
        className="aurora-blob aurora-drift-c -left-24 bottom-0 h-60 w-60 bg-aqua/20 sm:h-[340px] sm:w-[340px]"
        aria-hidden="true"
      />
      <div className="noise-layer pointer-events-none absolute inset-0" aria-hidden="true" />

      <div className="relative mx-auto w-full max-w-6xl px-4 sm:px-8 lg:px-10">
        <div className="flex flex-col gap-5 sm:gap-8 lg:flex-row lg:items-end lg:justify-between">
          <Reveal>
            <SectionHeading
              id="work-heading"
              index="03"
              eyebrow="Applied Work"
              tone="dark"
              title={
                <>
                  Simulations.
                  <br />
                  <span className="text-gold-gradient italic">Not just theory.</span>
                </>
              }
              description="Two Forage job simulations where I practised turning business questions into visual, defensible answers."
            />
          </Reveal>

          <Reveal delay={90}>
            <p className="max-w-xs border-l-2 border-amber/60 pl-3.5 text-[11.5px] leading-relaxed text-paper/65 sm:pl-4 sm:text-xs lg:mb-1.5">
              Clearly labelled: Forage job simulations are practical virtual
              programmes, not employment.
            </p>
          </Reveal>
        </div>

        <div className="mt-7 grid gap-4 sm:mt-12 sm:gap-6 md:grid-cols-2">
          {simulations.map((simulation, index) => (
            <Reveal key={simulation.slug} delay={index * 90} className="h-full">
              <TiltCard maxTilt={4.5} className="h-full rounded-3xl">
                <article className="gradient-border group relative flex h-full flex-col overflow-hidden rounded-3xl p-4 transition-shadow duration-300 hover:shadow-[0_44px_100px_-44px_rgba(217,164,65,0.42)] sm:p-6 lg:p-7">
                  <div className="flex items-start justify-between gap-3">
                    <span className="grid h-10 w-10 place-items-center rounded-2xl border border-amber/45 bg-gradient-to-br from-amber/25 to-iris/15 font-display text-2xl text-amber-soft shadow-[inset_0_1px_0_rgba(255,255,255,0.14)] sm:h-11 sm:w-11">
                      {monograms[simulation.organisation] ??
                        simulation.organisation.charAt(0)}
                    </span>
                    <span className="rounded-full border border-paper/15 bg-paper/5 px-3 py-1 text-[10.5px] font-semibold text-paper/70 sm:text-[11px]">
                      {simulation.programme}
                    </span>
                  </div>

                  <figure className="mt-4 rounded-2xl border border-paper/10 bg-ink-deep/65 p-2.5 sm:mt-5 sm:p-3.5">
                    <SimulationVisual
                      variant={
                        simulation.slug === "tata-data-visualisation"
                          ? "tata"
                          : "deloitte"
                      }
                      className="h-auto w-full"
                    />
                    <figcaption className="mt-2 flex items-center justify-between px-1 font-mono text-[9px] uppercase tracking-[0.15em] text-paper/55 sm:text-[10px]">
                      <span>Illustrative preview</span>
                      <span>Not real data</span>
                    </figcaption>
                  </figure>

                  <p className="eyebrow mt-5 text-[10px] text-amber-soft sm:mt-6">
                    {simulation.organisation} · {simulation.date}
                  </p>
                  <h3 className="mt-2 text-balance font-display text-[1.55rem] leading-[1.08] tracking-[-0.01em] text-paper sm:text-[1.95rem]">
                    {simulation.title}
                  </h3>
                  <p className="mt-3 text-[13.5px] leading-relaxed text-paper/70 sm:text-sm">
                    {simulation.summary}
                  </p>

                  <ul className="mt-5 space-y-2.5 border-t border-paper/10 pt-5">
                    {simulation.tasks.map((task) => (
                      <li
                        key={task}
                        className="flex items-start gap-2.5 text-[13.5px] leading-relaxed text-paper/80 sm:text-sm"
                      >
                        <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-amber-soft" />
                        {task}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-auto flex flex-wrap gap-2 pt-5">
                    {simulation.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-paper/10 bg-paper/[0.06] px-2.5 py-1 text-[11px] font-medium text-paper/70 sm:text-xs"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <a
                    href="#credentials"
                    className="mt-5 inline-flex w-fit items-center gap-2 rounded-md text-[13px] font-bold text-amber-soft transition-colors hover:text-paper sm:text-sm"
                  >
                    See the certificate
                    <ArrowRightIcon className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </a>
                </article>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
