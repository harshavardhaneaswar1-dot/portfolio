import type { ReactNode } from "react";

type SectionHeadingProps = {
  id?: string;
  index: string;
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
  tone?: "light" | "dark";
  align?: "left" | "center";
  className?: string;
};

export function SectionHeading({
  id,
  index,
  eyebrow,
  title,
  description,
  tone = "light",
  align = "left",
  className = "",
}: SectionHeadingProps) {
  const dark = tone === "dark";
  const centered = align === "center";

  return (
    <div
      className={`${centered ? "mx-auto max-w-2xl text-center" : "max-w-2xl"} ${className}`}
    >
      <div
        className={`mb-5 flex items-center gap-3 ${centered ? "justify-center" : ""}`}
      >
        <span
          className={`eyebrow ${dark ? "text-amber-soft" : "text-amber-deep"}`}
        >
          {index}
        </span>
        <span className="h-px w-8 bg-amber" aria-hidden="true" />
        <span className={`eyebrow ${dark ? "text-paper/55" : "text-ink/55"}`}>
          {eyebrow}
        </span>
      </div>

      <h2
        id={id}
        className={`text-balance font-display text-4xl leading-[1.04] tracking-[-0.01em] sm:text-5xl lg:text-[3.4rem] ${
          dark ? "text-paper" : "text-ink"
        }`}
      >
        {title}
      </h2>

      {description ? (
        <p
          className={`mt-5 text-pretty text-base leading-relaxed sm:text-lg ${
            dark ? "text-paper/65" : "text-ink/65"
          }`}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}
