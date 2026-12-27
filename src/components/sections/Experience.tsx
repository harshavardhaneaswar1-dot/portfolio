import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { experience } from "@/content/portfolio";
import { ArrowRightIcon, SparkIcon } from "@/components/ui/icons";

export function Experience() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="relative overflow-hidden bg-paper-deep py-20 sm:py-24 lg:py-28"
    >
      <div
        className="dot-grid pointer-events-none absolute -right-10 top-10 h-56 w-56 opacity-40"
        aria-hidden="true"
      />

      <div className="relative mx-auto w-full max-w-6xl px-5 sm:px-8 lg:px-10">
        <Reveal>
          <SectionHeading
            id="experience-heading"
            index="02"
            eyebrow="Experience"
            title={
              <>
                Fifty days of
                <br />
                <span className="italic text-amber-deep">real data work.</span>
              </>
            }
            description="A remote internship with measurable outcomes — and a Best Performer award."
          />
        </Reveal>

        <Reveal className="mt-12" delay={80}>
          <article className="overflow-hidden rounded-3xl border border-ink/10 bg-paper shadow-[0_24px_70px_rgba(11,19,32,0.10)]">
            <div className="grid lg:grid-cols-[0.78fr_1.22fr]">
              {/* Dark identity panel */}
              <div className="relative overflow-hidden bg-ink p-7 text-paper sm:p-9">
                <div
                  className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-amber/20 blur-3xl"
                  aria-hidden="true"
                />
                <div
                  className="hero-grid pointer-events-none absolute inset-0 opacity-60"
                  aria-hidden="true"
                />

                <div className="relative">
                  <div className="flex items-start justify-between gap-4">
                    <span className="grid h-12 w-12 place-items-center rounded-2xl border border-amber/40 bg-amber/15 font-display text-2xl text-amber-soft">
                      EL
                    </span>
                    <span className="rounded-full border border-paper/15 px-3 py-1 text-[11px] font-semibold text-paper/65">
                      Remote
                    </span>
                  </div>

                  <p className="eyebrow mt-8 text-[10px] text-amber-soft">
                    {experience.company}
                  </p>
                  <h3 className="mt-2 text-balance font-display text-4xl leading-[1.05] tracking-[-0.01em] text-paper sm:text-[2.7rem]">
                    {experience.role}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-paper/55">
                    {experience.programme}
                  </p>

                  <dl className="mt-8 grid grid-cols-2 gap-5 border-t border-paper/10 pt-6">
                    <div>
                      <dt className="eyebrow text-[10px] text-paper/40">Period</dt>
                      <dd className="mt-1.5 text-sm font-semibold text-paper/90">
                        {experience.period}
                      </dd>
                    </div>
                    <div>
                      <dt className="eyebrow text-[10px] text-paper/40">Duration</dt>
                      <dd className="mt-1.5 text-sm font-semibold text-paper/90">
                        {experience.duration}
                      </dd>
                    </div>
                  </dl>

                  <div className="mt-8 inline-flex items-center gap-2 rounded-full border border-amber/40 bg-amber/15 px-4 py-2 text-sm font-bold text-amber-soft">
                    <SparkIcon className="h-4 w-4" />
                    {experience.award}
                  </div>
                  <p className="mt-4 text-xs text-paper/40">
                    {experience.certificateNote}
                  </p>
                </div>
              </div>

              {/* Outcomes */}
              <div className="flex flex-col p-7 sm:p-9 lg:p-10">
                <dl className="grid grid-cols-1 gap-5 sm:grid-cols-3">
                  {experience.metrics.map((metric) => (
                    <div
                      key={metric.label}
                      className="border-l-2 border-amber pl-4"
                    >
                      <dd className="font-display text-4xl leading-none text-ink">
                        {metric.value}
                      </dd>
                      <dt className="mt-2 text-xs font-medium leading-snug text-ink/55">
                        {metric.label}
                      </dt>
                    </div>
                  ))}
                </dl>

                <ul className="mt-8 space-y-4 border-t border-ink/10 pt-7">
                  {experience.bullets.map((bullet) => (
                    <li
                      key={bullet.slice(0, 36)}
                      className="relative pl-5 text-sm leading-relaxed text-ink/75 sm:text-[15px]"
                    >
                      <span
                        className="absolute left-0 top-[0.55rem] h-1.5 w-1.5 rounded-full bg-amber"
                        aria-hidden="true"
                      />
                      {bullet}
                    </li>
                  ))}
                </ul>

                <a
                  href="#credentials"
                  className="mt-8 inline-flex w-fit items-center gap-2 text-sm font-bold text-ink underline decoration-amber decoration-2 underline-offset-[6px] transition-colors hover:text-amber-deep"
                >
                  View internship certificate
                  <ArrowRightIcon className="h-4 w-4" />
                </a>
              </div>
            </div>
          </article>
        </Reveal>
      </div>
    </section>
  );
}
