import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import {
  education,
  portfolioStack,
  skillGroups,
} from "@/content/portfolio";

export function SkillsEducation() {
  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="relative overflow-hidden bg-paper-deep py-20 sm:py-24 lg:py-28"
    >
      <div
        className="dot-grid pointer-events-none absolute -left-16 bottom-8 h-64 w-64 opacity-40"
        aria-hidden="true"
      />

      <div className="relative mx-auto w-full max-w-6xl px-5 sm:px-8 lg:px-10">
        <Reveal>
          <SectionHeading
            id="skills-heading"
            index="05"
            eyebrow="Skills & Education"
            title={
              <>
                Tools I work with.
                <br />
                <span className="italic text-amber-deep">
                  Grounding I&apos;ve built.
                </span>
              </>
            }
            description="Skills practised through coursework, the Elevate Labs internship and independent courses — alongside my academic record."
          />
        </Reveal>

        <div className="mt-12 grid gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10">
          <div className="space-y-5">
            {skillGroups.map((group, index) => (
              <Reveal key={group.title} delay={index * 70}>
                <article className="rounded-3xl border border-ink/10 bg-paper p-6 shadow-[0_16px_40px_rgba(11,19,32,0.05)] sm:p-7">
                  <div className="flex items-center gap-3">
                    <span className="eyebrow text-[10px] text-amber-deep">
                      0{index + 1}
                    </span>
                    <h3 className="font-display text-[1.7rem] leading-none text-ink">
                      {group.title}
                    </h3>
                  </div>
                  <ul className="mt-5 flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <li
                        key={item}
                        className="rounded-full border border-ink/10 bg-paper-deep px-3.5 py-1.5 text-sm font-medium text-ink/80"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            ))}

            <Reveal delay={210}>
              <div className="flex flex-col gap-4 rounded-3xl border border-ink/10 bg-ink p-6 text-paper sm:p-7">
                <div>
                  <p className="eyebrow text-[10px] text-amber-soft">
                    {portfolioStack.title}
                  </p>
                  <p className="mt-1.5 text-sm text-paper/65">
                    {portfolioStack.note}
                  </p>
                </div>
                <ul className="flex flex-wrap gap-2">
                  {portfolioStack.items.map((item) => (
                    <li
                      key={item}
                      className="rounded-full border border-paper/15 bg-paper/5 px-3 py-1.5 text-xs font-semibold text-paper/80"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>

          <Reveal delay={120}>
            <div className="rounded-3xl border border-ink/10 bg-paper p-6 shadow-[0_16px_40px_rgba(11,19,32,0.05)] sm:p-8">
              <div className="flex items-center justify-between gap-4">
                <h3 className="font-display text-[1.9rem] leading-none text-ink">
                  Education
                </h3>
                <span className="eyebrow text-[10px] text-ink/50">
                  Academic record
                </span>
              </div>

              <ol className="mt-7 space-y-7">
                {education.map((item) => (
                  <li
                    key={item.qualification}
                    className="relative border-l-2 border-amber/70 pl-5"
                  >
                    <span
                      className="absolute -left-[5px] top-1.5 h-2 w-2 rounded-full bg-amber"
                      aria-hidden="true"
                    />
                    <p className="eyebrow text-[10px] text-amber-deep">
                      {item.period}
                    </p>
                    <h4 className="mt-1.5 text-base font-bold leading-snug text-ink">
                      {item.qualification}
                    </h4>
                    <p className="mt-1 text-sm leading-relaxed text-ink/65">
                      {item.institution}
                      {item.location ? ` · ${item.location}` : ""}
                    </p>
                    <p className="mt-2 inline-flex rounded-full bg-paper-deep px-3 py-1 text-xs font-bold text-ink/75">
                      {item.score}
                    </p>
                  </li>
                ))}
              </ol>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
