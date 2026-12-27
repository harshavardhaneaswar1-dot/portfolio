import { SITE } from "@/lib/site";
import { ArrowUpRightIcon, GithubIcon, MailIcon } from "@/components/ui/icons";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-paper/10 bg-ink-deep text-paper/65">
      <div className="mx-auto w-full max-w-6xl px-5 py-10 sm:px-8 lg:px-10">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-display text-2xl text-paper">
              Goram Harsha Vardhan Naik
            </p>
            <p className="mt-1 text-sm text-paper/55">{SITE.role}</p>
          </div>

          <nav aria-label="Footer" className="flex flex-wrap items-center gap-5 text-sm">
            <a
              href={`mailto:${SITE.email}`}
              className="inline-flex items-center gap-2 transition-colors hover:text-amber-soft"
            >
              <MailIcon className="h-4 w-4" />
              Email
            </a>
            <a
              href={SITE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 transition-colors hover:text-amber-soft"
            >
              <GithubIcon className="h-4 w-4" />
              GitHub
            </a>
            <a
              href="#top"
              className="inline-flex items-center gap-1.5 transition-colors hover:text-amber-soft"
            >
              Back to top
              <ArrowUpRightIcon className="h-3.5 w-3.5 -rotate-45" />
            </a>
          </nav>
        </div>

        <div className="mt-8 flex flex-col gap-3 border-t border-paper/10 pt-6 text-xs text-paper/45 sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} Goram Harsha Vardhan Naik. All certificate details belong to their issuers.</p>
          <p>Built with Next.js, Tailwind CSS &amp; Three.js · No trackers or cookies.</p>
        </div>
      </div>
    </footer>
  );
}
