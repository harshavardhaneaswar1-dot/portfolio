import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TiltCard } from "@/components/ui/TiltCard";
import { CountUp } from "@/components/ui/CountUp";
import { experience } from "@/content/portfolio";
import { ArrowRightIcon, SparkIcon } from "@/components/ui/icons";

export function Experience() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="relative isolate overflow-hidden bg-paper-deep py-14 sm:py-20 lg:py-28"
    >
      <div
        className="dot-grid pointer-events-none absolute -right-10 top-8 h-56 w-56 opacity-35"
        aria-hidden="true"
      />
      <div
        className="aurora-blob aurora-drift-a -left-24 bottom-0 h-64 w-64 bg-amber/25 sm:h-[360px] sm:w-[360px]"
        aria-hidden="true"
      />

      <div className="relative mx-auto w-full max-w-6xl px-4 sm:px-8 lg:px-10">
        <Reveal>
          <SectionHeading
            id="experience-heading"
            index="02"
            eyebrow="Experience"
            title={
              <>
                Fifty days of
                <br />
                <span className="text-gold-gradient-deep italic">real data work.</span>
              </>
            }
            description="A remote internship with measurable outcomes — and a Best Performer award."
          />
        </Reveal>

        <Reveal className="mt-7 sm:mt-12" delay={80}>
          <TiltCard maxTilt={2.2} className="h-full rounded-3xl">
            <article className="relative overflow-hidden rounded-3xl border border-ink/10 bg-paper shadow-[0_34px_90px_-46px_rgba(7,11,20,0.5)]">
              <div className="grid lg:grid-cols-[0.78fr_1.22fr]">
                {/* Dark identity panel */}
                <div
                  data-theme="dark"
                  className="relative overflow-hidden bg-ink p-5 text-paper sm:p-8 lg:p-9"
                >
                  <div
                    className="pointer-events-none absolute -right-14 -top-14 h-52 w-52 rounded-full bg-amber/25 blur-3xl"
                    aria-hidden="true"
                  />
                  <div
                    className="pointer-events-none absolute -left-16 bottom-0 h-48 w-48 rounded-full bg-iris/25 blur-3xl"
                    aria-hidden="true"
                  />
                  <div
                    className="hero-grid pointer-events-none absolute inset-0 opacity-60"
                    aria-hidden="true"
                  />
                  <div
                    className="noise-layer pointer-events-none absolute inset-0"
                    aria-hidden="true"
                  />

                  <div className="relative">
                    <div className="flex items-start justify-between gap-4">
                      <span className="grid h-11 w-11 place-items-center rounded-2xl border border-amber/45 bg-gradient-to-br from-amber/25 to-iris/15 font-display text-2xl text-amber-soft shadow-[inset_0_1px_0_rgba(255,255,255,0.15)] sm:h-12 sm:w-12">
                        EL
                      </span>
                      <span className="rounded-full border border-paper/15 bg-paper/5 px-3 py-1 text-[11px] font-semibold text-paper/70">
                        Remote
                      </span>
                    </div>

                    <p className="eyebrow mt-6 text-[10px] text-amber-soft sm:mt-8">
                      {experience.company}
                    </p>
                    <h3 className="mt-2 text-balance font-display text-[2rem] leading-[1.05] tracking-[-0.01em] text-paper sm:text-[2.7rem]">
                      {experience.role}
                    </h3>
                    <p className="mt-2.5 text-[13px] leading-relaxed text-paper/65 sm:text-sm">
                      {experience.programme}
                    </p>

                    <dl className="mt-6 grid grid-cols-2 gap-4 border-t border-paper/10 pt-5 sm:mt-8 sm:gap-5 sm:pt-6">
                      <div>
                        <dt className="eyebrow text-[10px] text-paper/55">Period</dt>
                        <dd className="mt-1.5 text-[13px] font-semibold text-paper/90 sm:text-sm">
                          {experience.period}
                        </dd>
                      </div>
                      <div>
                        <dt className="eyebrow text-[10px] text-paper/55">Duration</dt>
                        <dd className="mt-1.5 text-[13px] font-semibold text-paper/90 sm:text-sm">
                          {experience.duration}
                        </dd>
                      </div>
                    </dl>

                    <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-amber/45 bg-amber/15 px-3.5 py-1.5 text-[13px] font-bold text-amber-soft sm:mt-8 sm:px-4 sm:py-2 sm:text-sm">
                      <SparkIcon className="h-4 w-4" />
                      {experience.award}
                    </div>
                    <p className="mt-3 text-[11px] text-paper/55 sm:text-xs">
                      {experience.certificateNote}
                    </p>
                  </div>
                </div>

                {/* Outcomes */}
                <div className="flex flex-col p-5 sm:p-8 lg:p-10">
                  <dl className="grid grid-cols-2 gap-x-4 gap-y-5 sm:grid-cols-3 sm:gap-5">
                    {experience.metrics.map((metric) => (
                      <div
                        key={metric.label}
                        className="flex flex-col-reverse border-l-2 border-amber pl-3.5 sm:pl-4"
                      >
                        <dt className="mt-2 text-[11.5px] font-medium leading-snug text-ink/65 sm:text-xs">
                          {metric.label}
                        </dt>
                        <dd className="font-display text-[1.75rem] leading-none sm:text-4xl">
                          <span className="text-gold-gradient-deep inline-block">
                            {metric.countTo !== undefined ? (
                              <CountUp
                                value={metric.countTo}
                                suffix={metric.suffix ?? ""}
                                className="tabular-nums"
                              />
                            ) : (
                              metric.value
                            )}
                          </span>
                        </dd>
                      </div>
                    ))}
                  </dl>

                  <ul className="mt-6 space-y-3.5 border-t border-ink/10 pt-5 sm:mt-8 sm:space-y-4 sm:pt-7">
                    {experience.bullets.map((bullet) => (
                      <li
                        key={bullet.slice(0, 36)}
                        className="relative pl-5 text-[13.5px] leading-relaxed text-ink/75 sm:text-[15px]"
                      >
                        <span
                          className="absolute left-0 top-[0.5rem] h-1.5 w-1.5 rotate-45 bg-gradient-to-br from-amber to-amber-deep"
                          aria-hidden="true"
                        />
                        {bullet}
                      </li>
                    ))}
                  </ul>

                  <a
                    href="#credentials"
                    className="mt-6 inline-flex w-fit items-center gap-2 rounded-full border border-ink/15 bg-paper px-4 py-2 text-[13px] font-bold text-ink transition-colors hover:border-amber hover:bg-paper-deep sm:mt-8 sm:text-sm"
                  >
                    View internship certificate
                    <ArrowRightIcon className="h-4 w-4 text-amber-deep" />
                  </a>
                </div>
              </div>
            </article>
          </TiltCard>
        </Reveal>
      </div>
    </section>
  );
}
