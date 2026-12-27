"use client";

import { useEffect, useState } from "react";
import { navItems } from "@/content/portfolio";
import { CloseIcon, MenuIcon } from "@/components/ui/icons";

function PrismMark() {
  return (
    <svg
      viewBox="0 0 32 32"
      className="h-5 w-5"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M16 3.5 27.5 25H4.5Z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path
        d="M16 3.5V25M4.5 25 22.2 12.8M27.5 25 9.8 12.8"
        stroke="currentColor"
        strokeWidth="1"
        opacity=".6"
      />
    </svg>
  );
}

export function Header() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    const media = window.matchMedia("(min-width: 1024px)");
    const onChange = (event: MediaQueryListEvent) => {
      if (event.matches) setOpen(false);
    };

    window.addEventListener("keydown", onKeyDown);
    media.addEventListener("change", onChange);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      media.removeEventListener("change", onChange);
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-50 border-b border-paper/10 bg-ink/90 text-paper backdrop-blur-xl">
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between px-5 sm:px-8 lg:px-10">
        <a
          href="#top"
          className="group flex items-center gap-3 rounded-lg"
          aria-label="Goram Harsha Vardhan Naik — back to top"
          onClick={() => setOpen(false)}
        >
          <span className="grid h-9 w-9 place-items-center rounded-xl border border-amber/40 bg-amber/15 text-amber-soft transition-colors group-hover:bg-amber/25">
            <PrismMark />
          </span>
          <span className="flex flex-col leading-none">
            <span className="font-display text-2xl tracking-tight text-paper">
              Harsha<span className="text-amber-soft">.</span>
            </span>
            <span className="eyebrow mt-1 hidden text-[9px] text-paper/50 sm:block">
              Data &amp; Web
            </span>
          </span>
        </a>

        <nav aria-label="Primary" className="hidden items-center gap-7 lg:flex">
          {navItems.slice(0, 5).map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-paper/65 transition-colors hover:text-paper"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href="#contact"
            className="hidden rounded-full bg-amber px-5 py-2.5 text-sm font-bold text-ink transition-colors hover:bg-amber-soft sm:inline-flex"
          >
            Let&apos;s talk
          </a>
          <button
            type="button"
            className="grid h-10 w-10 place-items-center rounded-full border border-paper/15 text-paper transition-colors hover:border-amber/60 hover:text-amber-soft lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-navigation"
            aria-label={open ? "Close navigation menu" : "Open navigation menu"}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? (
              <CloseIcon className="h-5 w-5" />
            ) : (
              <MenuIcon className="h-5 w-5" />
            )}
          </button>
        </div>
      </div>

      {open ? (
        <div
          id="mobile-navigation"
          className="absolute inset-x-0 top-full max-h-[calc(100svh-4rem)] overflow-y-auto border-b border-paper/10 bg-ink shadow-[0_24px_60px_rgba(7,12,21,0.55)] lg:hidden"
        >
          <nav
            aria-label="Mobile"
            className="mx-auto flex max-w-6xl flex-col gap-1 px-5 py-4 sm:px-8"
          >
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="flex items-center justify-between rounded-xl px-3 py-3.5 text-base font-medium text-paper/80 transition-colors hover:bg-paper/5 hover:text-paper"
              >
                {item.label}
                <span className="eyebrow text-[10px] text-paper/35">
                  0{navItems.indexOf(item) + 1}
                </span>
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setOpen(false)}
              className="mt-3 inline-flex items-center justify-center rounded-full bg-amber px-5 py-3 text-sm font-bold text-ink"
            >
              Let&apos;s talk
            </a>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
