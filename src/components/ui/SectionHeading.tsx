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
        className={`mb-4 flex items-center gap-2.5 sm:mb-5 sm:gap-3 ${centered ? "justify-center" : ""}`}
      >
        <span
          className={`eyebrow text-[10px] font-bold sm:text-[11px] ${
            dark ? "text-amber-soft" : "text-amber-deep"
          }`}
        >
          {index}
        </span>
        <span
          className="h-px w-7 bg-gradient-to-r from-amber via-iris/80 to-aqua/70 sm:w-10"
          aria-hidden="true"
        />
        <span
          className={`eyebrow text-[10px] sm:text-[11px] ${
            dark ? "text-paper/60" : "text-ink/65"
          }`}
        >
          {eyebrow}
        </span>
      </div>

      <h2
        id={id}
        className={`text-balance font-display text-[2.3rem] leading-[1.02] tracking-[-0.015em] sm:text-5xl lg:text-[3.4rem] ${
          dark ? "text-paper" : "text-ink"
        }`}
      >
        {title}
      </h2>

      {description ? (
        <p
          className={`mt-3.5 text-pretty text-[15px] leading-relaxed sm:mt-5 sm:text-lg ${
            dark ? "text-paper/70" : "text-ink/70"
          }`}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}
