"use client";

import { useEffect, useRef, useState } from "react";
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
  const [activeId, setActiveId] = useState("");
  const progressRef = useRef<HTMLDivElement>(null);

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

  // Gold scroll-progress bar + active-section scroll spy (rAF throttled).
  useEffect(() => {
    let frame = 0;

    const update = () => {
      frame = 0;
      const root = document.documentElement;
      const max = root.scrollHeight - window.innerHeight;
      const progress = max > 0 ? Math.min(Math.max(window.scrollY / max, 0), 1) : 0;

      if (progressRef.current) {
        progressRef.current.style.transform = `scaleX(${progress.toFixed(4)})`;
      }

      const probe = window.innerHeight * 0.38;
      let current = "";
      for (const item of navItems) {
        const section = document.querySelector<HTMLElement>(item.href);
        if (section && section.getBoundingClientRect().top <= probe) {
          current = item.href;
        }
      }
      if (max > 0 && window.scrollY >= max - 2) {
        current = "#contact";
      }
      setActiveId((previous) => (previous === current ? previous : current));
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <header
      data-theme="dark"
      className="sticky top-0 z-50 border-b border-paper/10 bg-ink/85 text-paper backdrop-blur-xl"
    >
      <div className="mx-auto flex h-14 w-full max-w-6xl items-center justify-between px-4 sm:h-16 sm:px-8 lg:px-10">
        <a
          href="#top"
          className="group flex items-center gap-2.5 rounded-lg sm:gap-3"
          aria-label="Goram Harsha Vardhan Naik — back to top"
          onClick={() => setOpen(false)}
        >
          <span className="grid h-8 w-8 place-items-center rounded-xl border border-amber/40 bg-gradient-to-br from-amber/25 to-iris/15 text-amber-soft shadow-[inset_0_1px_0_rgba(255,255,255,0.12)] transition-colors group-hover:border-amber/70 sm:h-9 sm:w-9">
            <PrismMark />
          </span>
          <span className="flex flex-col leading-none">
            <span className="font-display text-[1.35rem] tracking-tight text-paper sm:text-2xl">
              Harsha<span className="text-amber-soft">.</span>
            </span>
            <span className="eyebrow mt-1 hidden text-[9px] text-paper/55 sm:block">
              Data &amp; Web
            </span>
          </span>
        </a>

        <nav aria-label="Primary" className="hidden items-center gap-7 lg:flex">
          {navItems.slice(0, 5).map((item) => {
            const active = activeId === item.href;
            return (
              <a
                key={item.href}
                href={item.href}
                aria-current={active ? "true" : undefined}
                className={`group relative rounded-md text-sm font-medium transition-colors ${
                  active ? "text-paper" : "text-paper/65 hover:text-paper"
                }`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute -bottom-1.5 left-0 h-px w-full origin-left bg-gradient-to-r from-amber via-amber-soft to-iris transition-transform duration-300 ${
                    active ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                  }`}
                />
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href="#contact"
            className="btn-lux hidden px-4 py-2 text-[13px] sm:inline-flex sm:px-5 sm:py-2.5 sm:text-sm"
          >
            Let&apos;s talk
          </a>
          <button
            type="button"
            className="grid h-10 w-10 place-items-center rounded-full border border-paper/15 bg-paper/5 text-paper transition-colors hover:border-amber/60 hover:text-amber-soft lg:hidden"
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

      {/* Gold scroll-progress bar */}
      <div
        className="absolute inset-x-0 -bottom-px h-[2px] overflow-hidden bg-paper/10"
        aria-hidden="true"
      >
        <div
          ref={progressRef}
          className="h-full w-full origin-left bg-gradient-to-r from-amber via-amber-soft to-iris"
          style={{ transform: "scaleX(0)" }}
        />
      </div>

      {open ? (
        <div
          id="mobile-navigation"
          className="absolute inset-x-0 top-full max-h-[calc(100svh-3.5rem)] overflow-y-auto border-b border-paper/10 bg-ink/95 shadow-[0_24px_60px_rgba(4,7,14,0.7)] backdrop-blur-xl lg:hidden"
        >
          <nav
            aria-label="Mobile"
            className="mx-auto flex max-w-6xl flex-col gap-0.5 px-4 py-3 sm:px-8"
          >
            {navItems.map((item, index) => {
              const active = activeId === item.href;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  aria-current={active ? "true" : undefined}
                  className={`flex items-center justify-between rounded-xl px-3 py-2.5 text-[15px] font-medium transition-colors ${
                    active
                      ? "bg-paper/[0.06] text-paper"
                      : "text-paper/75 hover:bg-paper/5 hover:text-paper"
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    <span
                      className={`h-1.5 w-1.5 rotate-45 transition-colors ${
                        active ? "bg-amber-soft" : "bg-paper/20"
                      }`}
                      aria-hidden="true"
                    />
                    {item.label}
                  </span>
                  <span className="eyebrow text-[10px] text-paper/40">
                    0{index + 1}
                  </span>
                </a>
              );
            })}
            <a
              href="#contact"
              onClick={() => setOpen(false)}
              className="btn-lux mt-2 w-full px-5 py-3 text-sm"
            >
              Let&apos;s talk
            </a>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
