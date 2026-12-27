import type { CSSProperties } from "react";
import { HeroSceneWrapper } from "@/components/three/HeroSceneWrapper";
import { heroStats } from "@/content/portfolio";
import { ArrowDownIcon, ArrowUpRightIcon } from "@/components/ui/icons";

function delay(ms: number) {
  return { "--enter-delay": `${ms}ms` } as CSSProperties;
}

export function Hero() {
  return (
    <section
      id="top"
      aria-label="Introduction"
      className="relative isolate overflow-hidden bg-ink text-paper"
    >
      <div className="hero-grid pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="hero-glow pointer-events-none absolute inset-0" aria-hidden="true" />

      <div className="relative mx-auto grid w-full max-w-6xl gap-10 px-5 pb-16 pt-12 sm:px-8 sm:pb-20 sm:pt-16 lg:grid-cols-[1.06fr_0.94fr] lg:items-center lg:gap-4 lg:px-10 lg:pb-24 lg:pt-20">
        <div className="relative z-10">
          <p
            className="hero-enter inline-flex items-center gap-2.5 rounded-full border border-paper/15 bg-paper/5 px-4 py-2 text-xs font-semibold text-paper/75 backdrop-blur-sm"
            style={delay(0)}
          >
            <span className="relative flex h-2 w-2" aria-hidden="true">
              <span className="absolute inline-flex h-full w-full rounded-full bg-amber opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-amber-soft" />
            </span>
            B.Tech AI &amp; Data Science · 3rd Year
          </p>

          <h1
            className="hero-enter mt-7 text-balance font-display text-[3.05rem] leading-[0.94] tracking-[-0.02em] sm:text-7xl lg:text-[5.4rem]"
            style={delay(70)}
          >
            Goram Harsha
            <br />
            <span className="italic text-amber-soft">Vardhan Naik</span>
          </h1>

          <p
            className="hero-enter mt-6 text-lg font-semibold tracking-[-0.01em] text-paper sm:text-xl"
            style={delay(140)}
          >
            Aspiring Data Analyst &amp; Web Developer
          </p>

          <p
            className="hero-enter mt-3 max-w-xl text-pretty text-base leading-relaxed text-paper/65 sm:text-lg"
            style={delay(200)}
          >
            I turn raw data into clear insights — and build clean web
            experiences to share them. Currently completing my B.Tech in AI
            &amp; Data Science and looking for my next practical challenge.
          </p>

          <div
            className="hero-enter mt-8 flex flex-col gap-3 sm:flex-row sm:items-center"
            style={delay(270)}
          >
            <a
              href="#credentials"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-amber px-6 py-3.5 text-sm font-bold text-ink transition-colors hover:bg-amber-soft"
            >
              Explore credentials
              <ArrowDownIcon className="h-4 w-4" />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-paper/20 px-6 py-3.5 text-sm font-semibold text-paper transition-colors hover:border-amber/60 hover:text-amber-soft"
            >
              Get in touch
              <ArrowUpRightIcon className="h-4 w-4" />
            </a>
          </div>

          <dl
            className="hero-enter mt-10 grid max-w-xl grid-cols-1 gap-5 border-t border-paper/10 pt-7 sm:grid-cols-3 sm:gap-5"
            style={delay(340)}
          >
            {heroStats.map((stat) => (
              <div key={stat.label} className="flex flex-col">
                <dt className="eyebrow text-[10px] text-paper/45">{stat.label}</dt>
                <dd className="mt-1.5 font-display text-[1.7rem] leading-tight text-paper sm:text-[1.55rem] lg:text-[1.8rem]">
                  {stat.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="relative z-0">
          <HeroSceneWrapper />
        </div>
      </div>
    </section>
  );
}
