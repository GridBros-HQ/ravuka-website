"use client";

import { useEffect, useState } from "react";
import GridBrozLogo from "@/components/brand/GridBrozLogo";
import PalmSilhouette from "@/components/ui/PalmSilhouette";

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
      <div
        className="pointer-events-none absolute inset-0 intro-glow bg-[radial-gradient(ellipse_at_center,color-mix(in_srgb,var(--color-brand-purple)_35%,transparent),color-mix(in_srgb,var(--color-brand-pink)_15%,transparent)_50%,transparent)]"
      />
      <div
        className="pointer-events-none intro-sun absolute bottom-[24%] left-1/2 size-[min(60vw,18rem)] -translate-x-1/2 rounded-full bg-linear-to-b from-brand-yellow via-brand-orange to-brand-pink will-change-transform [mask-image:linear-gradient(to_bottom,black_60%,transparent)] max-sm:size-[min(48vw,14rem)]"
      />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[24%] bg-brand-navy">
        <div className="intro-glow pointer-events-none absolute inset-x-[-20%] bottom-0 h-full origin-top [transform:perspective(500px)_rotateX(60deg)] [background-size:56px_56px] [background-image:linear-gradient(to_right,color-mix(in_srgb,var(--color-brand-cyan)_55%,transparent)_1px,transparent_1px),linear-gradient(to_bottom,color-mix(in_srgb,var(--color-brand-cyan)_55%,transparent)_1px,transparent_1px)] [mask-image:linear-gradient(to_bottom,transparent,black_40%)]" />
        <div className="intro-line pointer-events-none absolute inset-x-0 top-0 h-px bg-brand-gradient" />
      </div>
      <PalmSilhouette className="intro-palm pointer-events-none absolute bottom-0 right-[2%] h-[40%] w-auto text-brand-navy" />
      <div className="pointer-events-none absolute left-1/2 top-[34%] -translate-x-1/2 -translate-y-1/2">
        <div className="pointer-events-none absolute inset-[-2rem] -z-10 rounded-full bg-radial-[at_center] from-brand-pink/30 via-brand-purple/25 to-transparent blur-2xl" />
        <div className="intro-logo pointer-events-none relative">
          <GridBrozLogo variant="stacked" size="lg" showTagline />
        </div>
      </div>
      <div className="intro-hint pointer-events-none absolute inset-x-0 bottom-6 text-center text-sm text-brand-white/70">
        Click or press any key to skip
      </div>
    </div>
  );
}
