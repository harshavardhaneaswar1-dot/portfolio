import type { CSSProperties } from "react";
import { HeroSceneWrapper } from "@/components/three/HeroSceneWrapper";
import { heroStats } from "@/content/portfolio";
import { CountUp } from "@/components/ui/CountUp";
import {
  ArrowDownIcon,
  ArrowUpRightIcon,
  SparkIcon,
} from "@/components/ui/icons";

function delay(ms: number) {
  return { "--enter-delay": `${ms}ms` } as CSSProperties;
}

export function Hero() {
  return (
    <section
      id="top"
      aria-label="Introduction"
      data-theme="dark"
      className="relative isolate overflow-hidden bg-ink text-paper"
    >
      <div className="hero-grid pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="hero-glow pointer-events-none absolute inset-0" aria-hidden="true" />
      <div
        className="aurora-blob aurora-drift-a -left-24 top-[-8%] h-64 w-64 bg-iris/35 sm:h-[420px] sm:w-[420px]"
        aria-hidden="true"
      />
      <div
        className="aurora-blob aurora-drift-b bottom-[6%] left-[16%] h-56 w-56 bg-aqua/20 sm:h-[340px] sm:w-[340px]"
        aria-hidden="true"
      />
      <div className="noise-layer pointer-events-none absolute inset-0" aria-hidden="true" />

      <div className="relative mx-auto w-full max-w-6xl px-4 pb-10 pt-7 sm:px-8 sm:pb-14 sm:pt-12 lg:px-10 lg:pb-20 lg:pt-16">
        {/*
          Phones (< sm): name/role → prism → paragraph/CTAs → stats, so the
          scene stays in the first screen instead of dropping below the fold.
          Tablet + desktop (sm+): copy in column 1, scene spanning both rows
          in column 2, so the prism sits beside the text and never hangs low.
        */}
        <div className="grid sm:grid-cols-[1.05fr_0.95fr] sm:grid-rows-[auto_auto] sm:gap-x-5 lg:grid-cols-[1.06fr_0.94fr] lg:gap-x-6">
          <div className="relative z-10 sm:col-start-1 sm:row-start-1 sm:self-end">
            <p
              className="hero-enter inline-flex items-center gap-2 rounded-full border border-paper/15 bg-paper/5 px-3 py-1.5 text-[11px] font-semibold text-paper/80 backdrop-blur-sm sm:gap-2.5 sm:px-4 sm:py-2 sm:text-xs"
              style={delay(0)}
            >
              <span className="relative flex h-2 w-2" aria-hidden="true">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-amber opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-gradient-to-br from-amber-soft to-amber" />
              </span>
              B.Tech AI &amp; Data Science · 3rd Year
            </p>

            <h1
              className="hero-enter mt-3.5 text-balance font-display text-[2.55rem] leading-[0.95] tracking-[-0.02em] sm:mt-6 sm:text-7xl sm:leading-[0.94] lg:text-[5.2rem]"
              style={delay(70)}
            >
              Goram Harsha
              <br />
              <span className="text-gold-gradient italic">Vardhan Naik</span>
            </h1>

            <p
              className="hero-enter mt-3 flex items-center gap-2.5 text-[15px] font-semibold tracking-[-0.01em] text-paper sm:mt-5 sm:text-xl"
              style={delay(140)}
            >
              <span
                className="hidden h-px w-6 bg-gradient-to-r from-amber to-transparent sm:block"
                aria-hidden="true"
              />
              Aspiring Data Analyst &amp; Web Developer
            </p>
          </div>

          <div className="relative z-0 mx-auto mt-2 w-full max-w-[180px] sm:col-start-2 sm:row-span-2 sm:row-start-1 sm:my-0 sm:max-w-[300px] md:max-w-[360px] lg:max-w-[500px] sm:self-center">
            <HeroSceneWrapper />

            <div
              className="float-chip glass-card pointer-events-none absolute -left-12 top-[12%] z-10 hidden items-center gap-2 rounded-2xl px-3.5 py-2.5 xl:flex"
              aria-hidden="true"
            >
              <span className="grid h-7 w-7 place-items-center rounded-lg bg-amber/20 text-amber-soft">
                <SparkIcon className="h-3.5 w-3.5" />
              </span>
              <span className="leading-tight">
                <span className="block text-[11px] font-bold text-paper">
                  Best Performer
                </span>
                <span className="block text-[10px] text-paper/65">
                  Elevate Labs internship
                </span>
              </span>
            </div>

            <div
              className="float-chip glass-card pointer-events-none absolute -right-6 bottom-[14%] z-10 hidden items-center gap-2 rounded-2xl px-3.5 py-2.5 xl:flex"
              style={{ "--float-delay": "-3.2s" } as CSSProperties}
              aria-hidden="true"
            >
              <span className="relative flex h-2 w-2" aria-hidden="true">
                <span className="absolute inline-flex h-full w-full rounded-full bg-aqua opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-aqua" />
              </span>
              <span className="leading-tight">
                <span className="block text-[11px] font-bold text-paper">
                  540K+ transactions
                </span>
                <span className="block text-[10px] text-paper/65">
                  analysed during internship
                </span>
              </span>
            </div>
          </div>

          <div className="relative z-10 sm:col-start-1 sm:row-start-2 sm:self-start">
            <p
              className="hero-enter mt-2 max-w-xl text-pretty text-[14.5px] leading-relaxed text-paper/70 sm:mt-5 sm:text-lg lg:mt-6"
              style={delay(200)}
            >
              I turn raw data into clear insights — and build clean web
              experiences to share them. Currently completing my B.Tech in AI
              &amp; Data Science and looking for my next practical challenge.
            </p>

            <div
              className="hero-enter mt-4 flex items-center gap-2.5 sm:mt-7 sm:gap-3"
              style={delay(270)}
            >
              <a
                href="#credentials"
                className="btn-lux flex-1 whitespace-nowrap px-3.5 py-3 text-[13px] sm:flex-none sm:px-6 sm:py-3.5 sm:text-sm"
              >
                <span className="sm:hidden">Credentials</span>
                <span className="hidden sm:inline">Explore credentials</span>
                <ArrowDownIcon className="h-4 w-4" />
              </a>
              <a
                href="#contact"
                className="btn-ghost flex-1 whitespace-nowrap px-3.5 py-3 text-[13px] font-semibold sm:flex-none sm:px-6 sm:py-3.5 sm:text-sm"
              >
                <span className="sm:hidden">Contact</span>
                <span className="hidden sm:inline">Get in touch</span>
                <ArrowUpRightIcon className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>

        <dl
          className="hero-enter glass-card relative mt-6 grid grid-cols-3 divide-x divide-paper/10 rounded-2xl px-1 py-3 sm:mt-8 sm:px-2 sm:py-5 lg:mt-8"
          style={delay(340)}
        >
          {heroStats.map((stat) => (
            <div key={stat.label} className="flex flex-col px-2 sm:px-5">
              <dt className="eyebrow text-[8.5px] leading-snug tracking-[0.14em] text-paper/55 sm:text-[10px] sm:tracking-[0.2em]">
                {stat.label}
              </dt>
              <dd className="mt-1 font-display text-[1.3rem] leading-[1.05] sm:mt-1.5 sm:text-[1.85rem]">
                <span className="text-gold-gradient inline-block">
                  {stat.countTo !== undefined ? (
                    <CountUp
                      value={stat.countTo}
                      suffix={stat.suffix ?? ""}
                      className="tabular-nums"
                    />
                  ) : (
                    stat.value
                  )}
                </span>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
