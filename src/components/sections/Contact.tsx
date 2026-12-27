import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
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
      className="relative isolate overflow-hidden bg-ink py-20 text-paper sm:py-24 lg:py-28"
    >
      <div
        className="hero-glow pointer-events-none absolute inset-0 opacity-80"
        aria-hidden="true"
      />
      <div
        className="hero-grid pointer-events-none absolute inset-0 opacity-40"
        aria-hidden="true"
      />

      <div className="relative mx-auto w-full max-w-6xl px-5 sm:px-8 lg:px-10">
        <div className="grid gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-16">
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
                  into <span className="italic text-amber-soft">decisions.</span>
                </>
              }
              description="I'm looking for internship opportunities in data analytics and web development. Email is the fastest way to reach me."
            />
          </Reveal>

          <Reveal delay={100}>
            <div className="grid gap-4">
              <a
                href={`mailto:${SITE.email}`}
                className="group flex items-center justify-between gap-4 rounded-3xl border border-paper/15 bg-paper/[0.04] p-5 transition-colors hover:border-amber/60 hover:bg-paper/[0.07] sm:p-6"
              >
                <span className="flex min-w-0 items-center gap-4">
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl border border-amber/40 bg-amber/15 text-amber-soft">
                    <MailIcon className="h-5 w-5" />
                  </span>
                  <span className="min-w-0">
                    <span className="eyebrow block text-[10px] text-paper/50">
                      Email
                    </span>
                    <span className="mt-1 block break-all text-sm font-semibold text-paper sm:text-base">
                      {SITE.email}
                    </span>
                  </span>
                </span>
                <ArrowUpRightIcon className="h-5 w-5 shrink-0 text-paper/45 transition-colors group-hover:text-amber-soft" />
              </a>

              <a
                href={SITE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between gap-4 rounded-3xl border border-paper/15 bg-paper/[0.04] p-5 transition-colors hover:border-amber/60 hover:bg-paper/[0.07] sm:p-6"
              >
                <span className="flex min-w-0 items-center gap-4">
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl border border-paper/15 bg-paper/5 text-paper">
                    <GithubIcon className="h-5 w-5" />
                  </span>
                  <span className="min-w-0">
                    <span className="eyebrow block text-[10px] text-paper/50">
                      GitHub
                    </span>
                    <span className="mt-1 block break-all text-sm font-semibold text-paper sm:text-base">
                      @{SITE.githubHandle}
                    </span>
                  </span>
                </span>
                <span className="flex shrink-0 items-center gap-2">
                  <span className="sr-only">(opens in a new tab)</span>
                  <ArrowUpRightIcon className="h-5 w-5 text-paper/45 transition-colors group-hover:text-amber-soft" />
                </span>
              </a>

              <div className="flex items-center gap-4 rounded-3xl border border-paper/10 px-5 py-4 sm:px-6">
                <span
                  className="relative flex h-2.5 w-2.5 shrink-0"
                  aria-hidden="true"
                >
                  <span className="absolute inline-flex h-full w-full rounded-full bg-amber opacity-60" />
                  <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-amber-soft" />
                </span>
                <p className="text-sm text-paper/65">
                  Based in {SITE.location} · Open to remote internships
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
