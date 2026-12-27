import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { about } from "@/content/portfolio";

export function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative bg-paper py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto grid w-full max-w-6xl gap-12 px-5 sm:px-8 lg:grid-cols-[0.86fr_1.14fr] lg:gap-16 lg:px-10">
        <Reveal>
          <SectionHeading
            id="about-heading"
            index="01"
            eyebrow="About"
            title={
              <>
                From raw data
                <br />
                to <span className="italic text-amber-deep">clear insight.</span>
              </>
            }
          />

          <dl className="mt-10 grid grid-cols-1 gap-x-8 gap-y-6 border-t border-ink/10 pt-7 sm:grid-cols-2">
            {about.facts.map((fact) => (
              <div key={fact.label}>
                <dt className="eyebrow text-[10px] text-ink/45">{fact.label}</dt>
                <dd className="mt-1.5 text-sm font-semibold leading-snug text-ink">
                  {fact.value}
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>

        <Reveal delay={100}>
          <div className="max-w-2xl lg:pt-2">
            <p className="text-pretty text-xl font-medium leading-[1.5] tracking-[-0.01em] text-ink sm:text-2xl sm:leading-[1.45]">
              {about.paragraphs[0]}
            </p>
            <div className="mt-6 space-y-5 text-pretty text-base leading-relaxed text-ink/70 sm:text-lg">
              {about.paragraphs.slice(1).map((paragraph) => (
                <p key={paragraph.slice(0, 32)}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-ink/10 pt-6 text-sm">
              <span className="eyebrow text-[10px] text-amber-deep">
                Currently
              </span>
              <span className="text-ink/70">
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
