"use client";

import { useEffect, useRef, type ReactNode } from "react";

type HeroParallaxProps = {
  className: string;
  children: ReactNode;
};

export default function HeroParallax({ className, children }: HeroParallaxProps) {
  const wrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const wrapper = wrapperRef.current;
    const section = wrapper?.parentElement;

    if (
      !wrapper ||
      !section ||
      !window.matchMedia("(hover: hover) and (pointer: fine)").matches ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const element = wrapper;
    const heroSection = section;

    let frame = 0;
    let pointerX = 0;
    let pointerY = 0;

    const handlePointerMove = (event: PointerEvent) => {
      const bounds = heroSection.getBoundingClientRect();
      pointerX = Math.max(-0.5, Math.min(0.5, (event.clientX - bounds.left) / bounds.width - 0.5));
      pointerY = Math.max(-0.5, Math.min(0.5, (event.clientY - bounds.top) / bounds.height - 0.5));

      if (!frame) {
        frame = window.requestAnimationFrame(() => {
          element.style.setProperty("--px", String(pointerX));
          element.style.setProperty("--py", String(pointerY));
          frame = 0;
        });
      }
    };

    const handlePointerLeave = () => {
      if (frame) window.cancelAnimationFrame(frame);
      frame = 0;
      element.style.setProperty("--px", "0");
      element.style.setProperty("--py", "0");
    };

    heroSection.addEventListener("pointermove", handlePointerMove);
    heroSection.addEventListener("pointerleave", handlePointerLeave);

    return () => {
      heroSection.removeEventListener("pointermove", handlePointerMove);
      heroSection.removeEventListener("pointerleave", handlePointerLeave);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div ref={wrapperRef} className={className}>
      {children}
    </div>
  );
}
