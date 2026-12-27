"use client";

import dynamic from "next/dynamic";

const HeroScene = dynamic(() => import("./HeroScene"), {
  ssr: false,
  loading: () => null,
});

/**
 * Holds the CSS/SVG fallback and the browser-only Three.js canvas.
 * Decorative only — hidden from assistive technology.
 * Compact on mobile (~190px) and grows to 520px on desktop.
 */
export function HeroSceneWrapper() {
  return (
    <div
      className="hero-scene-enter relative mx-auto aspect-[10/11] w-full max-w-[180px] sm:max-w-[320px] lg:max-w-[520px]"
      aria-hidden="true"
    >
      <div className="absolute inset-[14%] rounded-full bg-amber/25 blur-3xl" />
      <div className="absolute left-[6%] top-[12%] h-[34%] w-[34%] rounded-full bg-iris/25 blur-2xl" />
      <div className="absolute bottom-[10%] right-[4%] h-[30%] w-[30%] rounded-full bg-aqua/20 blur-2xl" />

      {/* Static fallback: visible while loading, without JS, or without WebGL */}
      <div className="absolute inset-0 grid place-items-center">
        <div className="fallback-ring relative grid h-[60%] w-[60%] place-items-center rounded-full border border-amber/35">
          <div className="grid h-[72%] w-[72%] place-items-center rounded-full border border-aqua/25 bg-ink-soft/50">
            <svg viewBox="0 0 200 200" className="h-[66%] w-[66%] text-amber-soft" fill="none">
              <path
                d="M100 26 164 146H36Z"
                fill="#D9A441"
                fillOpacity=".2"
                stroke="currentColor"
                strokeWidth="2.6"
                strokeLinejoin="round"
              />
              <path
                d="M100 26v120M36 146l88-70M164 146l-88-70"
                stroke="#F7F2E8"
                strokeWidth="1.2"
                opacity=".55"
              />
            </svg>
          </div>
        </div>
        <div className="absolute h-[74%] w-[74%] rotate-[24deg] scale-y-[0.4] rounded-full border border-aqua/30" />
        <div className="absolute h-[88%] w-[88%] -rotate-[32deg] scale-y-[0.46] rounded-full border border-amber/30" />
        <div className="absolute h-[96%] w-[96%] rotate-[62deg] scale-y-[0.34] rounded-full border border-iris/25" />
        <span className="absolute right-0 top-[22%] h-2 w-2 rounded-full bg-amber-soft/90" />
        <span className="absolute bottom-[16%] left-[10%] h-1.5 w-1.5 rounded-full bg-paper/70" />
        <span className="absolute bottom-[30%] right-[8%] h-1.5 w-1.5 rounded-full bg-aqua/80" />
      </div>

      <div className="absolute inset-0">
        <HeroScene />
      </div>
    </div>
  );
}
