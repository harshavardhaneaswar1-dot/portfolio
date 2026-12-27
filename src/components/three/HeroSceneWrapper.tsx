"use client";

import dynamic from "next/dynamic";

const HeroScene = dynamic(() => import("./HeroScene"), {
  ssr: false,
  loading: () => null,
});

/**
 * Holds the CSS/SVG fallback and the browser-only Three.js canvas.
 * Decorative only — hidden from assistive technology.
 */
export function HeroSceneWrapper() {
  return (
    <div
      className="hero-scene-enter relative mx-auto aspect-[10/11] w-full max-w-[340px] sm:max-w-[420px] lg:max-w-[520px]"
      aria-hidden="true"
    >
      <div className="absolute inset-6 rounded-full bg-amber/20 blur-3xl" />

      {/* Static fallback: visible while loading, without JS, with reduced motion, or without WebGL */}
      <div className="absolute inset-0 grid place-items-center">
        <div className="fallback-ring relative grid h-[60%] w-[60%] place-items-center rounded-full border border-amber/30">
          <div className="grid h-[68%] w-[68%] place-items-center rounded-full border border-paper/15 bg-ink-soft/40">
            <svg viewBox="0 0 200 200" className="h-[64%] w-[64%] text-amber-soft/80" fill="none">
              <path
                d="M100 26 164 146H36Z"
                stroke="currentColor"
                strokeWidth="2.4"
                strokeLinejoin="round"
              />
              <path
                d="M100 26v120M36 146l88-70M164 146l-88-70"
                stroke="#F7F4ED"
                strokeWidth="1.1"
                opacity=".45"
              />
            </svg>
          </div>
        </div>
        <div className="absolute h-[74%] w-[74%] rotate-[24deg] scale-y-[0.4] rounded-full border border-paper/12" />
        <div className="absolute h-[88%] w-[88%] -rotate-[32deg] scale-y-[0.46] rounded-full border border-amber/25" />
        <span className="absolute -right-2 top-[22%] h-2 w-2 rounded-full bg-amber-soft/90" />
        <span className="absolute bottom-[18%] left-[12%] h-1.5 w-1.5 rounded-full bg-paper/70" />
        <span className="absolute right-[8%] bottom-[30%] h-1 w-1 rounded-full bg-amber/80" />
      </div>

      <div className="absolute inset-0">
        <HeroScene />
      </div>
    </div>
  );
}
