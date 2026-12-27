"use client";

import Image from "next/image";
import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type MouseEvent as ReactMouseEvent,
} from "react";
import {
  CREDENTIAL_CATEGORIES,
  credentials,
  type Credential,
  type CredentialCategory,
} from "@/content/credentials";
import { assetPath } from "@/lib/site";
import {
  ArrowUpRightIcon,
  CheckIcon,
  CloseIcon,
  SparkIcon,
} from "@/components/ui/icons";

type Filter = "All" | CredentialCategory;

const FILTERS: readonly Filter[] = ["All", ...CREDENTIAL_CATEGORIES];

const TYPE_LABEL: Record<Credential["type"], string> = {
  Internship: "Internship",
  "Job Simulation": "Job simulation",
  Course: "Course",
  Certification: "Certification",
};

export function CredentialsExplorer() {
  const [activeFilter, setActiveFilter] = useState<Filter>("All");
  const [selected, setSelected] = useState<Credential | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);

  const counts = useMemo(() => {
    const result: Record<Filter, number> = {
      All: credentials.length,
      "Data & Analytics": 0,
      "AI & Prompting": 0,
      "Web & Python": 0,
    };
    for (const credential of credentials) {
      result[credential.category] += 1;
    }
    return result;
  }, []);

  const visible = useMemo(
    () =>
      activeFilter === "All"
        ? credentials
        : credentials.filter(
            (credential) => credential.category === activeFilter,
          ),
    [activeFilter],
  );

  /**
   * Opens the native modal dialog for the selected credential, locks page
   * scroll, and restores both scroll and focus to the triggering card on close
   * (whether closed by button, Escape, backdrop, or unmount).
   */
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || !selected) return;

    if (!dialog.open) {
      dialog.showModal();
    }

    const { body } = document;
    const previousOverflow = body.style.overflow;
    const previousPaddingRight = body.style.paddingRight;
    const scrollbarWidth =
      window.innerWidth - document.documentElement.clientWidth;

    body.style.overflow = "hidden";
    if (scrollbarWidth > 0) {
      body.style.paddingRight = `${scrollbarWidth}px`;
    }

    return () => {
      body.style.overflow = previousOverflow;
      body.style.paddingRight = previousPaddingRight;
      if (dialog.open) {
        dialog.close();
      }
      triggerRef.current?.focus({ preventScroll: true });
    };
  }, [selected]);

  const openCredential = (
    credential: Credential,
    event: ReactMouseEvent<HTMLButtonElement>,
  ) => {
    triggerRef.current = event.currentTarget;
    setSelected(credential);
  };

  const closeViewer = useCallback(() => {
    const dialog = dialogRef.current;
    if (dialog?.open) {
      dialog.close();
    }
    setSelected(null);
  }, []);

  const handleDialogClick = (event: ReactMouseEvent<HTMLDialogElement>) => {
    // Clicks on the ::backdrop are dispatched to the dialog element itself.
    if (event.target === event.currentTarget) {
      closeViewer();
    }
  };

  return (
    <>
      <div className="mt-10 flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
        <div
          role="group"
          aria-label="Filter credentials by category"
          className="flex flex-wrap gap-2"
        >
          {FILTERS.map((filter) => {
            const active = activeFilter === filter;
            return (
              <button
                key={filter}
                type="button"
                aria-pressed={active}
                onClick={() => setActiveFilter(filter)}
                className={`inline-flex items-center gap-2 rounded-full border px-4 py-2.5 text-sm font-semibold transition-colors ${
                  active
                    ? "border-ink bg-ink text-paper"
                    : "border-ink/15 bg-paper text-ink/70 hover:border-amber hover:text-ink"
                }`}
              >
                {filter}
                <span
                  className={`rounded-full px-1.5 py-0.5 font-mono text-[10px] leading-none ${
                    active
                      ? "bg-paper/15 text-paper/80"
                      : "bg-ink/5 text-ink/60"
                  }`}
                >
                  {counts[filter]}
                </span>
              </button>
            );
          })}
        </div>

        <p
          aria-live="polite"
          className="text-sm text-ink/60 lg:text-right"
        >
          Showing{" "}
          <span className="font-bold text-ink">{visible.length}</span> of{" "}
          {credentials.length} credentials
        </p>
      </div>

      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((credential, index) => (
          <article
            key={credential.slug}
            className="credential-card group relative flex h-full flex-col overflow-hidden rounded-3xl border border-ink/10 bg-paper shadow-[0_18px_50px_rgba(11,19,32,0.06)] transition-[transform,border-color,box-shadow] duration-300 hover:-translate-y-1 hover:border-amber/60 hover:shadow-[0_26px_60px_rgba(11,19,32,0.12)]"
            style={
              {
                "--card-delay": `${Math.min(index, 6) * 55}ms`,
              } as CSSProperties
            }
          >
            <div className="relative aspect-[4/3] overflow-hidden border-b border-ink/10 bg-paper-deep">
              <Image
                src={assetPath(credential.preview)}
                alt={`${credential.title} certificate — ${credential.issuer}`}
                fill
                sizes="(min-width: 1024px) 360px, (min-width: 640px) 46vw, 92vw"
                className="object-contain p-3 transition-transform duration-500 ease-out group-hover:scale-[1.025] sm:p-4"
              />
              <span className="absolute left-3 top-3 rounded-full border border-ink/10 bg-paper/90 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.12em] text-ink/75 backdrop-blur-sm">
                {TYPE_LABEL[credential.type]}
              </span>
              {credential.highlight ? (
                <span className="absolute right-3 top-3 inline-flex items-center gap-1 rounded-full bg-amber px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.1em] text-ink">
                  <SparkIcon className="h-3 w-3" />
                  {credential.highlight}
                </span>
              ) : null}
            </div>

            <div className="flex flex-1 flex-col p-5 sm:p-6">
              <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-amber-deep">
                {credential.issuer}
              </p>
              <h3 className="mt-2 text-balance font-display text-[1.55rem] leading-[1.12] tracking-[-0.01em] text-ink">
                {credential.title}
              </h3>
              <p className="mt-2.5 text-xs font-semibold text-ink/55">
                {credential.date}
              </p>

              <div className="mt-auto pt-5">
                <div className="flex items-center justify-between gap-3 border-t border-ink/10 pt-4">
                  <button
                    type="button"
                    onClick={(event) => openCredential(credential, event)}
                    className="inline-flex items-center gap-1.5 text-sm font-bold text-ink transition-colors after:absolute after:inset-0 after:content-[''] focus-visible:outline-none group-hover:text-amber-deep"
                  >
                    View credential
                    <span className="sr-only">: {credential.title}</span>
                    <ArrowUpRightIcon className="h-4 w-4" />
                  </button>
                  <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink/50">
                    {credential.file.format}
                  </span>
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>

      <dialog
        ref={dialogRef}
        className="credential-dialog"
        aria-labelledby="credential-viewer-title"
        onClose={() => setSelected(null)}
        onClick={handleDialogClick}
      >
        {selected ? (
          <>
            <button
              type="button"
              onClick={closeViewer}
              aria-label="Close credential viewer"
              className="absolute right-3 top-3 z-20 grid h-10 w-10 place-items-center rounded-full border border-paper/20 bg-ink/85 text-paper backdrop-blur transition-colors hover:bg-ink hover:text-amber-soft sm:right-4 sm:top-4"
            >
              <CloseIcon className="h-5 w-5" />
            </button>

            <div className="flex max-h-[calc(100dvh-1.5rem)] flex-col md:h-[min(80dvh,680px)] md:max-h-none md:flex-row">
              <div className="relative h-[32dvh] min-h-[190px] shrink-0 overflow-hidden border-b border-ink/10 bg-paper-deep md:h-auto md:w-[58%] md:border-b-0 md:border-r">
                <div
                  className="dot-grid pointer-events-none absolute inset-0 opacity-40"
                  aria-hidden="true"
                />
                <Image
                  src={assetPath(selected.preview)}
                  alt={`${selected.title} certificate — ${selected.issuer}`}
                  fill
                  sizes="(min-width: 768px) 600px, 92vw"
                  className="object-contain p-4 sm:p-7 md:p-9"
                />
              </div>

              <div className="flex min-h-0 flex-1 flex-col bg-paper md:w-[42%]">
                <div className="min-h-0 flex-1 overflow-y-auto px-5 pb-6 pt-6 sm:px-7">
                  <div className="flex flex-wrap items-center gap-2 pr-10">
                    <span className="rounded-full bg-ink px-3 py-1 text-[10px] font-bold uppercase tracking-[0.12em] text-paper">
                      {TYPE_LABEL[selected.type]}
                    </span>
                    <span className="rounded-full border border-ink/15 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.12em] text-ink/65">
                      {selected.category}
                    </span>
                    {selected.highlight ? (
                      <span className="inline-flex items-center gap-1 rounded-full bg-amber px-3 py-1 text-[10px] font-bold uppercase tracking-[0.12em] text-ink">
                        <SparkIcon className="h-3 w-3" />
                        {selected.highlight}
                      </span>
                    ) : null}
                  </div>

                  <p className="mt-5 text-xs font-bold uppercase tracking-[0.14em] text-amber-deep">
                    {selected.issuer}
                  </p>
                  <h2
                    id="credential-viewer-title"
                    className="mt-2 text-balance font-display text-[2rem] leading-[1.08] tracking-[-0.01em] text-ink sm:text-[2.3rem]"
                  >
                    {selected.title}
                  </h2>
                  <p className="mt-3 text-sm font-semibold text-ink/60">
                    {selected.date}
                  </p>

                  <p className="mt-5 text-sm leading-relaxed text-ink/70">
                    {selected.summary}
                  </p>

                  <dl className="mt-6 grid grid-cols-1 gap-4 border-t border-ink/10 pt-5 text-sm sm:grid-cols-2">
                    <div>
                      <dt className="eyebrow text-[10px] text-ink/50">
                        Issued by
                      </dt>
                      <dd className="mt-1 font-semibold text-ink">
                        {selected.issuer}
                      </dd>
                    </div>
                    <div>
                      <dt className="eyebrow text-[10px] text-ink/50">Date</dt>
                      <dd className="mt-1 font-semibold text-ink">
                        {selected.date}
                      </dd>
                    </div>
                    {selected.credentialId ? (
                      <div>
                        <dt className="eyebrow text-[10px] text-ink/50">
                          Credential ID
                        </dt>
                        <dd className="mt-1 font-mono text-[13px] font-semibold text-ink">
                          {selected.credentialId}
                        </dd>
                      </div>
                    ) : null}
                    {selected.originalTitle ? (
                      <div>
                        <dt className="eyebrow text-[10px] text-ink/50">
                          Original title
                        </dt>
                        <dd className="mt-1 font-semibold italic text-ink">
                          {selected.originalTitle}
                        </dd>
                      </div>
                    ) : null}
                  </dl>

                  <div className="mt-6 border-t border-ink/10 pt-5">
                    <p className="eyebrow text-[10px] text-ink/50">Skills</p>
                    <ul className="mt-3 flex flex-wrap gap-2">
                      {selected.skills.map((skill) => (
                        <li
                          key={skill}
                          className="inline-flex items-center gap-1.5 rounded-full bg-paper-deep px-3 py-1.5 text-xs font-semibold text-ink/80"
                        >
                          <CheckIcon className="h-3 w-3 text-amber-deep" />
                          {skill}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3 border-t border-ink/10 bg-paper px-5 py-4 sm:px-7">
                  <a
                    href={assetPath(selected.file.href)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-ink px-5 py-2.5 text-sm font-bold text-paper transition-colors hover:bg-ink-soft hover:text-amber-soft"
                  >
                    Open original {selected.file.format}
                    <span className="sr-only"> (opens in a new tab)</span>
                    <ArrowUpRightIcon className="h-4 w-4" />
                  </a>
                  {selected.verifyUrl ? (
                    <a
                      href={selected.verifyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 rounded-full border border-ink/20 px-5 py-2.5 text-sm font-semibold text-ink transition-colors hover:border-amber hover:bg-paper-deep"
                    >
                      Verify certificate
                      <span className="sr-only"> (opens in a new tab)</span>
                      <ArrowUpRightIcon className="h-4 w-4" />
                    </a>
                  ) : null}
                </div>
              </div>
            </div>
          </>
        ) : null}
      </dialog>
    </>
  );
}
