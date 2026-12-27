import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TiltCard } from "@/components/ui/TiltCard";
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
      className="relative isolate overflow-hidden bg-paper-deep py-14 sm:py-20 lg:py-28"
    >
      <div
        className="dot-grid pointer-events-none absolute -left-16 bottom-8 h-64 w-64 opacity-35"
        aria-hidden="true"
      />
      <div
        className="aurora-blob aurora-drift-b -right-24 top-8 h-64 w-64 bg-iris/15 sm:h-[360px] sm:w-[360px]"
        aria-hidden="true"
      />

      <div className="relative mx-auto w-full max-w-6xl px-4 sm:px-8 lg:px-10">
        <Reveal>
          <SectionHeading
            id="skills-heading"
            index="05"
            eyebrow="Skills & Education"
            title={
              <>
                Tools I work with.
                <br />
                <span className="text-gold-gradient-deep italic">
                  Grounding I&apos;ve built.
                </span>
              </>
            }
            description="Skills practised through coursework, the Elevate Labs internship and independent courses — alongside my academic record."
          />
        </Reveal>

        <div className="mt-7 grid gap-5 sm:mt-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-8">
          <div className="space-y-3.5 sm:space-y-5">
            {skillGroups.map((group, index) => (
              <Reveal key={group.title} delay={index * 70}>
                <TiltCard maxTilt={3.5} className="rounded-3xl">
                  <article className="rounded-3xl border border-ink/10 bg-paper p-4 shadow-[0_20px_50px_-32px_rgba(7,11,20,0.4)] transition-colors duration-300 hover:border-amber/60 sm:p-6">
                    <div className="flex items-center gap-3">
                      <span className="grid h-8 w-8 place-items-center rounded-xl border border-amber/35 bg-gradient-to-br from-amber/20 to-iris/10 font-mono text-[10px] font-bold text-amber-deep">
                        0{index + 1}
                      </span>
                      <h3 className="font-display text-[1.5rem] leading-none text-ink sm:text-[1.7rem]">
                        {group.title}
                      </h3>
                    </div>
                    <ul className="mt-4 flex flex-wrap gap-1.5 sm:mt-5 sm:gap-2">
                      {group.items.map((item) => (
                        <li
                          key={item}
                          className="rounded-full border border-ink/10 bg-paper-deep/70 px-3 py-1.5 text-[12.5px] font-medium text-ink/80 transition-colors hover:border-amber/60 hover:bg-paper sm:px-3.5 sm:text-sm"
                        >
                          {item}
                        </li>
                      ))}
                    </ul>
                  </article>
                </TiltCard>
              </Reveal>
            ))}

            <Reveal delay={210}>
              <TiltCard maxTilt={3.5} className="rounded-3xl">
                <div
                  data-theme="dark"
                  className="gradient-border relative flex flex-col gap-3.5 overflow-hidden rounded-3xl p-4 text-paper sm:gap-4 sm:p-6"
                >
                  <div
                    className="pointer-events-none absolute -right-10 -top-12 h-40 w-40 rounded-full bg-iris/25 blur-3xl"
                    aria-hidden="true"
                  />
                  <div
                    className="pointer-events-none absolute -bottom-12 left-10 h-36 w-36 rounded-full bg-amber/20 blur-3xl"
                    aria-hidden="true"
                  />
                  <div className="relative">
                    <p className="eyebrow text-[10px] text-amber-soft">
                      {portfolioStack.title}
                    </p>
                    <p className="mt-1.5 text-[13px] text-paper/70 sm:text-sm">
                      {portfolioStack.note}
                    </p>
                  </div>
                  <ul className="relative flex flex-wrap gap-2">
                    {portfolioStack.items.map((item) => (
                      <li
                        key={item}
                        className="rounded-full border border-paper/15 bg-paper/[0.06] px-3 py-1.5 text-[11.5px] font-semibold text-paper/85 sm:text-xs"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </TiltCard>
            </Reveal>
          </div>

          <Reveal delay={120}>
            <TiltCard maxTilt={3} className="h-full rounded-3xl">
              <div className="h-full rounded-3xl border border-ink/10 bg-paper p-4 shadow-[0_20px_50px_-32px_rgba(7,11,20,0.4)] sm:p-7">
                <div className="flex items-center justify-between gap-4">
                  <h3 className="font-display text-[1.7rem] leading-none text-ink sm:text-[1.9rem]">
                    Education
                  </h3>
                  <span className="eyebrow text-[9px] text-ink/60 sm:text-[10px]">
                    Academic record
                  </span>
                </div>

                <ol className="mt-6 space-y-5 sm:mt-7 sm:space-y-7">
                  {education.map((item) => (
                    <li
                      key={item.qualification}
                      className="relative border-l-2 border-amber/45 pl-4 sm:pl-5"
                    >
                      <span
                        className="absolute -left-[5px] top-1.5 h-2 w-2 rotate-45 bg-gradient-to-br from-amber-soft to-amber-deep ring-4 ring-amber/15"
                        aria-hidden="true"
                      />
                      <p className="eyebrow text-[9.5px] text-amber-deep sm:text-[10px]">
                        {item.period}
                      </p>
                      <h4 className="mt-1.5 text-[15px] font-bold leading-snug text-ink sm:text-base">
                        {item.qualification}
                      </h4>
                      <p className="mt-1 text-[13px] leading-relaxed text-ink/65 sm:text-sm">
                        {item.institution}
                        {item.location ? ` · ${item.location}` : ""}
                      </p>
                      <p className="mt-2 inline-flex rounded-full border border-ink/10 bg-paper-deep px-3 py-1 text-[11px] font-bold text-ink/80 sm:text-xs">
                        {item.score}
                      </p>
                    </li>
                  ))}
                </ol>
              </div>
            </TiltCard>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
