import { SITE } from "@/lib/site";
import { ArrowUpRightIcon, GithubIcon, MailIcon } from "@/components/ui/icons";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer data-theme="dark" className="relative bg-ink-deep text-paper/70">
      <div className="section-rule opacity-70" aria-hidden="true" />
      <div className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-8 sm:py-10 lg:px-10">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between sm:gap-8">
          <div>
            <p className="font-display text-xl text-paper sm:text-2xl">
              Goram Harsha Vardhan Naik
            </p>
            <p className="mt-1 text-xs text-paper/60 sm:text-sm">{SITE.role}</p>
          </div>

          <nav
            aria-label="Footer"
            className="flex flex-wrap items-center gap-x-5 gap-y-2.5 text-[13px] sm:text-sm"
          >
            <a
              href={`mailto:${SITE.email}`}
              className="inline-flex items-center gap-2 rounded-md transition-colors hover:text-amber-soft"
            >
              <MailIcon className="h-4 w-4 text-amber-soft/80" />
              Email
            </a>
            <a
              href={SITE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-md transition-colors hover:text-amber-soft"
            >
              <GithubIcon className="h-4 w-4 text-amber-soft/80" />
              GitHub
            </a>
            <a
              href="#top"
              className="inline-flex items-center gap-1.5 rounded-md transition-colors hover:text-amber-soft"
            >
              Back to top
              <ArrowUpRightIcon className="h-3.5 w-3.5 -rotate-45" />
            </a>
          </nav>
        </div>

        <div className="mt-6 flex flex-col gap-1.5 border-t border-paper/10 pt-5 text-[11px] leading-relaxed text-paper/55 sm:flex-row sm:items-center sm:justify-between sm:text-xs">
          <p>
            © {year} Goram Harsha Vardhan Naik. All certificate details belong
            to their issuers.
          </p>
          <p>Built with Next.js, Tailwind CSS &amp; Three.js · No trackers or cookies.</p>
        </div>
      </div>
    </footer>
  );
}
