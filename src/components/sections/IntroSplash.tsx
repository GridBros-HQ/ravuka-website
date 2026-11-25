"use client";

import { useState } from "react";
import GridBrozLogo from "@/components/brand/GridBrozLogo";

export default function IntroSplash() {
  const [phase, setPhase] = useState<"playing" | "done">("playing");

  if (phase === "done") {
    return null;
  }

  return (
    <div
      aria-hidden="true"
      className="intro-splash"
      onAnimationEnd={(event) => {
        if (
          event.target !== event.currentTarget ||
          event.animationName !== "intro-exit"
        ) {
          return;
        }

        try {
          sessionStorage.setItem("gb-intro", "1");
        } catch {}

        setPhase("done");
      }}
    >
      <div aria-hidden="true" className="intro-bg pointer-events-none absolute inset-0" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-linear-to-b from-brand-navy/50 via-brand-navy/20 to-brand-navy/60"
      />
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center px-4">
        <div className="intro-panel relative flex flex-col items-center rounded-3xl border border-white/25 bg-brand-navy/55 px-8 py-10 shadow-2xl shadow-brand-pink/20 backdrop-blur-xl max-sm:backdrop-blur-md sm:px-14 sm:py-12">
          <div className="intro-logo">
            <GridBrozLogo variant="stacked" size="lg" showTagline />
          </div>
          <div className="intro-line mx-auto mt-6 h-px w-40 bg-brand-gradient" />
          <p className="mt-5 text-center text-xs font-semibold uppercase tracking-[0.3em] text-white/80 motion-safe:animate-pulse">
            Loading
          </p>
          <div
            aria-hidden="true"
            className="mx-auto mt-3 h-1.5 w-[min(70vw,18rem)] overflow-hidden rounded-full bg-white/15"
          >
            <div className="intro-progress h-full w-full origin-left rounded-full bg-brand-gradient" />
          </div>
        </div>
      </div>
    </div>
  );
}
