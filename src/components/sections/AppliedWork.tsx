import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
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
      className="relative isolate overflow-hidden bg-ink py-20 text-paper sm:py-24 lg:py-28"
    >
      <div
        className="hero-glow pointer-events-none absolute inset-0 opacity-70"
        aria-hidden="true"
      />
      <div
        className="hero-grid pointer-events-none absolute inset-0 opacity-50"
        aria-hidden="true"
      />

      <div className="relative mx-auto w-full max-w-6xl px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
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
                  <span className="italic text-amber-soft">Not just theory.</span>
                </>
              }
              description="Two Forage job simulations where I practised turning business questions into visual, defensible answers."
            />
          </Reveal>

          <Reveal delay={90}>
            <p className="max-w-xs border-l-2 border-amber/60 pl-4 text-xs leading-relaxed text-paper/50 lg:mb-1.5">
              Clearly labelled: Forage job simulations are practical virtual
              programmes, not employment.
            </p>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {simulations.map((simulation, index) => (
            <Reveal key={simulation.slug} delay={index * 90}>
              <article className="group flex h-full flex-col rounded-3xl border border-paper/10 bg-ink-soft/70 p-7 transition-colors duration-300 hover:border-amber/40 sm:p-8">
                <div className="flex items-start justify-between gap-4">
                  <span className="grid h-11 w-11 place-items-center rounded-2xl border border-paper/15 bg-paper/5 font-display text-2xl text-amber-soft">
                    {monograms[simulation.organisation] ?? simulation.organisation.charAt(0)}
                  </span>
                  <span className="rounded-full border border-paper/15 px-3 py-1 text-[11px] font-semibold text-paper/60">
                    {simulation.programme}
                  </span>
                </div>

                <p className="eyebrow mt-8 text-[10px] text-amber-soft">
                  {simulation.organisation} · {simulation.date}
                </p>
                <h3 className="mt-3 text-balance font-display text-[2rem] leading-[1.08] tracking-[-0.01em] text-paper sm:text-[2.2rem]">
                  {simulation.title}
                </h3>
                <p className="mt-4 text-sm leading-relaxed text-paper/65">
                  {simulation.summary}
                </p>

                <ul className="mt-6 space-y-3 border-t border-paper/10 pt-6">
                  {simulation.tasks.map((task) => (
                    <li
                      key={task}
                      className="flex items-start gap-3 text-sm leading-relaxed text-paper/75"
                    >
                      <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-amber-soft" />
                      {task}
                    </li>
                  ))}
                </ul>

                <div className="mt-auto flex flex-wrap gap-2 pt-7">
                  {simulation.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full bg-paper/5 px-3 py-1.5 text-xs font-medium text-paper/60"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <a
                  href="#credentials"
                  className="mt-6 inline-flex w-fit items-center gap-2 text-sm font-bold text-amber-soft transition-colors hover:text-paper"
                >
                  See the certificate
                  <ArrowRightIcon className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </a>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
