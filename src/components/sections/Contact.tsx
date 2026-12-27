import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TiltCard } from "@/components/ui/TiltCard";
import { ContactSceneWrapper } from "@/components/three/ContactSceneWrapper";
import { SITE } from "@/lib/site";
import {
  ArrowUpRightIcon,
  GithubIcon,
  MailIcon,
} from "@/components/ui/icons";

export function Contact() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      data-theme="dark"
      className="relative isolate overflow-hidden bg-ink py-14 text-paper sm:py-20 lg:py-28"
    >
      <div
        className="hero-glow pointer-events-none absolute inset-0 opacity-80"
        aria-hidden="true"
      />
      <div
        className="hero-grid pointer-events-none absolute inset-0 opacity-40"
        aria-hidden="true"
      />
      <div
        className="aurora-blob aurora-drift-b -left-20 top-10 h-64 w-64 bg-iris/30 sm:h-[380px] sm:w-[380px]"
        aria-hidden="true"
      />
      <div
        className="aurora-blob aurora-drift-a -right-20 bottom-0 h-60 w-60 bg-aqua/20 sm:h-[320px] sm:w-[320px]"
        aria-hidden="true"
      />
      <div className="noise-layer pointer-events-none absolute inset-0" aria-hidden="true" />

      <div className="relative mx-auto w-full max-w-6xl px-4 sm:px-8 lg:px-10">
        <div className="grid gap-7 lg:grid-cols-[1.04fr_0.96fr] lg:items-center lg:gap-12">
          <Reveal>
            <SectionHeading
              id="contact-heading"
              index="06"
              eyebrow="Contact"
              tone="dark"
              title={
                <>
                  Let&apos;s turn data
                  <br />
                  into <span className="text-gold-gradient italic">decisions.</span>
                </>
              }
              description="I'm looking for internship opportunities in data analytics and web development. Email is the fastest way to reach me."
            />
            <div className="mt-5 flex flex-wrap items-center gap-2 sm:mt-7 sm:gap-2.5">
              <span className="inline-flex items-center gap-2 rounded-full border border-amber/40 bg-amber/10 px-3 py-1.5 text-[11.5px] font-semibold text-amber-soft sm:px-3.5 sm:text-xs">
                <span className="relative flex h-2 w-2" aria-hidden="true">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-amber opacity-60" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-amber-soft" />
                </span>
                Open to internships
              </span>
              <span className="rounded-full border border-paper/15 bg-paper/5 px-3 py-1.5 text-[11.5px] font-medium text-paper/70 sm:px-3.5 sm:text-xs">
                Data analytics · Web development · Remote
              </span>
            </div>
          </Reveal>

          <Reveal delay={100}>
            <div className="relative">
              {/* Desktop-only 3D "Aurum Knot" behind the glass CTA card */}
              <div className="relative mx-auto hidden aspect-square w-full max-w-[360px] sm:max-w-[400px] lg:block">
                <ContactSceneWrapper />
              </div>

              <div className="glass-gradient relative z-10 rounded-3xl p-2.5 sm:p-3 lg:-mt-14">
                <div className="grid gap-2.5">
                  <TiltCard maxTilt={4} className="rounded-2xl">
                    <a
                      href={`mailto:${SITE.email}`}
                      className="group flex items-center justify-between gap-3 rounded-2xl border border-paper/10 bg-paper/[0.04] p-3.5 transition-colors hover:border-amber/55 hover:bg-paper/[0.07] sm:p-5"
                    >
                      <span className="flex min-w-0 items-center gap-3 sm:gap-4">
                        <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-amber/40 bg-gradient-to-br from-amber/25 to-iris/15 text-amber-soft sm:h-11 sm:w-11 sm:rounded-2xl">
                          <MailIcon className="h-5 w-5" />
                        </span>
                        <span className="min-w-0">
                          <span className="eyebrow block text-[9.5px] text-paper/60 sm:text-[10px]">
                            Email
                          </span>
                          <span className="mt-1 block break-all text-[13px] font-semibold text-paper sm:text-base">
                            {SITE.email}
                          </span>
                        </span>
                      </span>
                      <ArrowUpRightIcon className="h-5 w-5 shrink-0 text-paper/55 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-amber-soft" />
                    </a>
                  </TiltCard>

                  <TiltCard maxTilt={4} className="rounded-2xl">
                    <a
                      href={SITE.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center justify-between gap-3 rounded-2xl border border-paper/10 bg-paper/[0.04] p-3.5 transition-colors hover:border-amber/55 hover:bg-paper/[0.07] sm:p-5"
                    >
                      <span className="flex min-w-0 items-center gap-3 sm:gap-4">
                        <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-paper/15 bg-paper/[0.06] text-paper sm:h-11 sm:w-11 sm:rounded-2xl">
                          <GithubIcon className="h-5 w-5" />
                        </span>
                        <span className="min-w-0">
                          <span className="eyebrow block text-[9.5px] text-paper/60 sm:text-[10px]">
                            GitHub
                          </span>
                          <span className="mt-1 block break-all text-[13px] font-semibold text-paper sm:text-base">
                            @{SITE.githubHandle}
                          </span>
                        </span>
                      </span>
                      <span className="flex shrink-0 items-center gap-2">
                        <span className="sr-only">(opens in a new tab)</span>
                        <ArrowUpRightIcon className="h-5 w-5 text-paper/55 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-amber-soft" />
                      </span>
                    </a>
                  </TiltCard>

                  <div className="flex items-center gap-3 rounded-2xl border border-paper/10 bg-ink-deep/50 px-3.5 py-3 sm:px-5">
                    <span className="relative flex h-2.5 w-2.5 shrink-0" aria-hidden="true">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-amber opacity-55" />
                      <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-gradient-to-br from-amber-soft to-amber" />
                    </span>
                    <p className="text-[12px] text-paper/70 sm:text-sm">
                      Based in {SITE.location} · Open to remote internships
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
