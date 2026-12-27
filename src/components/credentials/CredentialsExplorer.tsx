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
import { TiltCard } from "@/components/ui/TiltCard";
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
      <div className="mt-6 flex flex-col gap-3 sm:mt-10 lg:flex-row lg:items-center lg:justify-between lg:gap-5">
        <div
          role="group"
          aria-label="Filter credentials by category"
          className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:px-0 sm:pb-0"
        >
          {FILTERS.map((filter) => {
            const active = activeFilter === filter;
            return (
              <button
                key={filter}
                type="button"
                aria-pressed={active}
                onClick={() => setActiveFilter(filter)}
                className={`inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-full border px-3.5 py-2 text-[13px] font-semibold transition-all duration-300 sm:px-4 sm:text-sm ${
                  active
                    ? "border-transparent bg-ink text-paper shadow-[0_12px_28px_-14px_rgba(7,11,20,0.7)]"
                    : "border-ink/15 bg-paper/70 text-ink/75 hover:border-amber hover:bg-paper hover:text-ink"
                }`}
              >
                {active ? (
                  <span
                    className="h-1.5 w-1.5 rotate-45 bg-amber-soft"
                    aria-hidden="true"
                  />
                ) : null}
                {filter}
                <span
                  className={`rounded-full px-1.5 py-0.5 font-mono text-[10px] leading-none ${
                    active
                      ? "bg-amber/20 text-amber-soft"
                      : "bg-ink/[0.06] text-ink/65"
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
          className="text-xs text-ink/65 sm:text-sm lg:text-right"
        >
          Showing <span className="font-bold text-ink">{visible.length}</span> of{" "}
          {credentials.length} credentials
        </p>
      </div>

      <div className="mt-5 grid gap-4 sm:mt-8 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3 lg:gap-6">
        {visible.map((credential, index) => (
          <TiltCard
            key={credential.slug}
            maxTilt={5}
            className="credential-card h-full rounded-3xl"
            style={
              {
                "--card-delay": `${Math.min(index, 6) * 55}ms`,
              } as CSSProperties
            }
          >
            <article className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-ink/10 bg-paper shadow-[0_22px_55px_-34px_rgba(7,11,20,0.45)] transition-[border-color,box-shadow] duration-300 hover:border-amber/60 hover:shadow-[0_34px_70px_-32px_rgba(7,11,20,0.35)]">
              <div className="relative aspect-[16/10] overflow-hidden border-b border-ink/10 bg-gradient-to-br from-paper-deep via-paper to-paper-deep sm:aspect-[4/3]">
                <div
                  className="dot-grid pointer-events-none absolute inset-0 opacity-30"
                  aria-hidden="true"
                />
                <div
                  className="pointer-events-none absolute inset-x-8 top-1/3 bottom-0 rounded-full bg-amber/25 blur-2xl"
                  aria-hidden="true"
                />
                <Image
                  src={assetPath(credential.preview)}
                  alt={`${credential.title} certificate — ${credential.issuer}`}
                  fill
                  sizes="(min-width: 1024px) 360px, (min-width: 640px) 46vw, 92vw"
                  className="relative object-contain p-3 transition-transform duration-700 ease-out group-hover:scale-[1.03] sm:p-4"
                />
                <span className="absolute left-3 top-3 rounded-full border border-ink/10 bg-paper/90 px-2.5 py-1 text-[9.5px] font-bold uppercase tracking-[0.12em] text-ink/75 backdrop-blur-sm">
                  {TYPE_LABEL[credential.type]}
                </span>
                {credential.highlight ? (
                  <span className="absolute right-3 top-3 inline-flex items-center gap-1 rounded-full bg-gradient-to-r from-amber-soft to-amber px-2.5 py-1 text-[9.5px] font-bold uppercase tracking-[0.1em] text-ink shadow-[0_8px_20px_-8px_rgba(217,164,65,0.8)]">
                    <SparkIcon className="h-3 w-3" />
                    {credential.highlight}
                  </span>
                ) : null}
              </div>

              <div className="flex flex-1 flex-col p-4 sm:p-5 lg:p-6">
                <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-amber-deep sm:text-[11px]">
                  {credential.issuer}
                </p>
                <h3 className="mt-1.5 text-balance font-display text-[1.3rem] leading-[1.12] tracking-[-0.01em] text-ink sm:text-[1.4rem] lg:text-[1.5rem]">
                  {credential.title}
                </h3>
                <p className="mt-2 text-[11px] font-semibold text-ink/60 sm:text-xs">
                  {credential.date}
                </p>

                <div className="mt-auto pt-4">
                  <div className="flex items-center justify-between gap-3 border-t border-ink/10 pt-3.5">
                    <button
                      type="button"
                      onClick={(event) => openCredential(credential, event)}
                      className="inline-flex items-center gap-1.5 text-[13px] font-bold text-ink transition-colors after:absolute after:inset-0 after:content-[''] focus-visible:outline-none group-hover:text-amber-deep sm:text-sm"
                    >
                      View credential
                      <span className="sr-only">: {credential.title}</span>
                      <ArrowUpRightIcon className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </button>
                    <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink/60">
                      {credential.file.format}
                    </span>
                  </div>
                </div>
              </div>
            </article>
          </TiltCard>
        ))}
      </div>

      <dialog
        ref={dialogRef}
        data-theme="dark"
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
              className="absolute right-2.5 top-2.5 z-20 grid h-9 w-9 place-items-center rounded-full border border-amber/40 bg-ink/85 text-paper backdrop-blur transition-colors hover:bg-amber hover:text-ink sm:right-4 sm:top-4 sm:h-10 sm:w-10"
            >
              <CloseIcon className="h-5 w-5" />
            </button>

            <div className="flex max-h-[calc(100dvh-1.25rem)] flex-col md:h-[min(80dvh,680px)] md:max-h-none md:flex-row">
              <div className="dialog-stage relative h-[30dvh] min-h-[170px] shrink-0 overflow-hidden border-b border-paper/10 md:h-auto md:w-[58%] md:border-b-0 md:border-r">
                <div
                  className="dot-grid-dark pointer-events-none absolute inset-0 opacity-40"
                  aria-hidden="true"
                />
                <Image
                  src={assetPath(selected.preview)}
                  alt={`${selected.title} certificate — ${selected.issuer}`}
                  fill
                  sizes="(min-width: 768px) 600px, 92vw"
                  className="relative object-contain p-3 sm:p-6 md:p-8"
                />
              </div>

              <div className="flex min-h-0 flex-1 flex-col bg-[#0a101d] md:w-[42%]">
                <div className="min-h-0 flex-1 overflow-y-auto px-4 pb-5 pt-5 sm:px-6 sm:pt-6 lg:px-7">
                  <div className="flex flex-wrap items-center gap-1.5 pr-9 sm:gap-2 sm:pr-10">
                    <span className="rounded-full bg-amber px-2.5 py-1 text-[9.5px] font-bold uppercase tracking-[0.12em] text-ink sm:px-3 sm:text-[10px]">
                      {TYPE_LABEL[selected.type]}
                    </span>
                    <span className="rounded-full border border-paper/20 px-2.5 py-1 text-[9.5px] font-bold uppercase tracking-[0.12em] text-paper/75 sm:px-3 sm:text-[10px]">
                      {selected.category}
                    </span>
                    {selected.highlight ? (
                      <span className="inline-flex items-center gap-1 rounded-full border border-amber/40 bg-amber/15 px-2.5 py-1 text-[9.5px] font-bold uppercase tracking-[0.12em] text-amber-soft sm:px-3 sm:text-[10px]">
                        <SparkIcon className="h-3 w-3" />
                        {selected.highlight}
                      </span>
                    ) : null}
                  </div>

                  <p className="mt-4 text-[11px] font-bold uppercase tracking-[0.14em] text-amber-soft sm:text-xs">
                    {selected.issuer}
                  </p>
                  <h2
                    id="credential-viewer-title"
                    className="mt-1.5 text-balance font-display text-[1.65rem] leading-[1.08] tracking-[-0.01em] text-paper sm:text-[2.1rem]"
                  >
                    {selected.title}
                  </h2>
                  <p className="mt-2.5 text-[13px] font-semibold text-paper/65 sm:text-sm">
                    {selected.date}
                  </p>

                  <p className="mt-4 text-[13.5px] leading-relaxed text-paper/75 sm:text-sm">
                    {selected.summary}
                  </p>

                  <dl className="mt-5 grid grid-cols-2 gap-x-4 gap-y-3.5 border-t border-paper/10 pt-4 text-[13px] sm:text-sm">
                    <div>
                      <dt className="eyebrow text-[9.5px] text-paper/55 sm:text-[10px]">
                        Issued by
                      </dt>
                      <dd className="mt-1 font-semibold text-paper">
                        {selected.issuer}
                      </dd>
                    </div>
                    <div>
                      <dt className="eyebrow text-[9.5px] text-paper/55 sm:text-[10px]">
                        Date
                      </dt>
                      <dd className="mt-1 font-semibold text-paper">
                        {selected.date}
                      </dd>
                    </div>
                    {selected.credentialId ? (
                      <div>
                        <dt className="eyebrow text-[9.5px] text-paper/55 sm:text-[10px]">
                          Credential ID
                        </dt>
                        <dd className="mt-1 break-words font-mono text-[12px] font-semibold text-paper">
                          {selected.credentialId}
                        </dd>
                      </div>
                    ) : null}
                    {selected.originalTitle ? (
                      <div>
                        <dt className="eyebrow text-[9.5px] text-paper/55 sm:text-[10px]">
                          Original title
                        </dt>
                        <dd className="mt-1 font-semibold italic text-paper">
                          {selected.originalTitle}
                        </dd>
                      </div>
                    ) : null}
                  </dl>

                  <div className="mt-5 border-t border-paper/10 pt-4">
                    <p className="eyebrow text-[9.5px] text-paper/55 sm:text-[10px]">
                      Skills
                    </p>
                    <ul className="mt-2.5 flex flex-wrap gap-1.5 sm:gap-2">
                      {selected.skills.map((skill) => (
                        <li
                          key={skill}
                          className="inline-flex items-center gap-1.5 rounded-full border border-paper/10 bg-paper/[0.06] px-2.5 py-1 text-[11.5px] font-semibold text-paper/85 sm:px-3 sm:py-1.5 sm:text-xs"
                        >
                          <CheckIcon className="h-3 w-3 text-amber-soft" />
                          {skill}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2.5 border-t border-paper/10 bg-ink-deep/70 px-4 py-3.5 sm:gap-3 sm:px-6 sm:py-4">
                  <a
                    href={assetPath(selected.file.href)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-lux flex-1 px-4 py-2.5 text-[13px] sm:flex-none sm:px-5 sm:text-sm"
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
                      className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-paper/20 px-4 py-2.5 text-[13px] font-semibold text-paper transition-colors hover:border-amber/60 hover:text-amber-soft sm:flex-none sm:px-5 sm:text-sm"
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
