import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { about } from "@/content/portfolio";

export function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative isolate overflow-hidden bg-paper py-14 sm:py-20 lg:py-28"
    >
      <div
        className="aurora-blob aurora-drift-b -right-24 top-10 h-64 w-64 bg-amber/25 sm:h-[380px] sm:w-[380px]"
        aria-hidden="true"
      />
      <div
        className="aurora-blob aurora-drift-c -left-28 bottom-0 h-60 w-60 bg-iris/15 sm:h-[340px] sm:w-[340px]"
        aria-hidden="true"
      />

      <div className="relative mx-auto grid w-full max-w-6xl gap-7 px-4 sm:px-8 lg:grid-cols-[0.86fr_1.14fr] lg:gap-14 lg:px-10">
        <Reveal>
          <SectionHeading
            id="about-heading"
            index="01"
            eyebrow="About"
            title={
              <>
                From raw data
                <br />
                to <span className="text-gold-gradient-deep italic">clear insight.</span>
              </>
            }
          />

          <dl className="mt-6 grid grid-cols-2 gap-2.5 sm:mt-8 sm:gap-3">
            {about.facts.map((fact) => (
              <div
                key={fact.label}
                className="rounded-2xl border border-ink/10 bg-paper/70 p-3 backdrop-blur-sm sm:p-4"
              >
                <dt className="eyebrow flex items-center gap-2 text-[9px] text-ink/60 sm:text-[10px]">
                  <span
                    className="h-1 w-1 rotate-45 bg-amber-deep"
                    aria-hidden="true"
                  />
                  {fact.label}
                </dt>
                <dd className="mt-1.5 text-[13px] font-semibold leading-snug text-ink sm:text-sm">
                  {fact.value}
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>

        <Reveal delay={100}>
          <div className="card-light max-w-2xl rounded-3xl p-5 sm:p-8 lg:mt-2">
            <p className="text-pretty text-[1.15rem] font-medium leading-[1.5] tracking-[-0.01em] text-ink sm:text-2xl sm:leading-[1.45]">
              {about.paragraphs[0]}
            </p>
            <div
              className="my-5 h-px w-full bg-gradient-to-r from-amber/60 via-ink/10 to-transparent sm:my-6"
              aria-hidden="true"
            />
            <div className="space-y-3.5 text-pretty text-[14.5px] leading-relaxed text-ink/75 sm:space-y-5 sm:text-lg">
              {about.paragraphs.slice(1).map((paragraph) => (
                <p key={paragraph.slice(0, 32)}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-2.5 border-t border-ink/10 pt-5 text-[13px] sm:mt-8 sm:pt-6 sm:text-sm">
              <span className="inline-flex items-center gap-2 rounded-full bg-ink px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-amber-soft">
                <span className="relative flex h-1.5 w-1.5" aria-hidden="true">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-amber opacity-70" />
                  <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-amber-soft" />
                </span>
                Currently
              </span>
              <span className="text-ink/75">
                Finishing B.Tech · Building this portfolio with Next.js &amp;
                Three.js · Open to internships
              </span>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
