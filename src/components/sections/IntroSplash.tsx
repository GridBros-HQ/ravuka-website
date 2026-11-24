"use client";

import { useEffect, useState } from "react";
import GridBrozLogo from "@/components/brand/GridBrozLogo";

export default function IntroSplash() {
  const [phase, setPhase] = useState<"playing" | "done">("playing");
  const [skipped, setSkipped] = useState(false);

  useEffect(() => {
    const handleSkip = () => setSkipped(true);
    const options = { passive: true, once: true };

    window.addEventListener("keydown", handleSkip, options);
    window.addEventListener("pointerdown", handleSkip, options);
    window.addEventListener("wheel", handleSkip, options);
    window.addEventListener("touchstart", handleSkip, options);

    return () => {
      window.removeEventListener("keydown", handleSkip);
      window.removeEventListener("pointerdown", handleSkip);
      window.removeEventListener("wheel", handleSkip);
      window.removeEventListener("touchstart", handleSkip);
    };
  }, []);

  if (phase === "done") {
    return null;
  }

  return (
    <div
      aria-hidden="true"
      className={`intro-splash${skipped ? " intro-skip" : ""}`}
      onAnimationEnd={(event) => {
        if (
          event.target !== event.currentTarget ||
          (event.animationName !== "intro-exit" && event.animationName !== "intro-skip-exit")
        ) {
          return;
        }

        try {
          sessionStorage.setItem("gb-intro", "1");
        } catch {}

        setPhase("done");
      }}
    >
      <div className="intro-bg pointer-events-none absolute inset-0" />
      <div className="pointer-events-none absolute inset-0 bg-linear-to-b from-brand-navy/50 via-brand-navy/20 to-brand-navy/60" />
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center px-4">
        <div className="intro-panel relative rounded-3xl border border-white/25 bg-brand-navy/55 px-8 py-10 shadow-2xl shadow-brand-pink/20 backdrop-blur-xl max-sm:backdrop-blur-md sm:px-14 sm:py-12">
          <div className="intro-logo">
            <GridBrozLogo variant="stacked" size="lg" showTagline />
          </div>
          <div className="intro-line mx-auto mt-6 h-px w-40 bg-brand-gradient" />
        </div>
      </div>
      <div className="intro-hint pointer-events-none absolute inset-x-0 bottom-6 text-center text-sm text-white/80">
        Click or press any key to skip
      </div>
    </div>
  );
}
