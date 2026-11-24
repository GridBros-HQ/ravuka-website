import type { ReactNode } from "react";

import { cn } from "@/lib/cn";
import { glassBase, glassTones, type GlassTone } from "@/lib/glass";

type Props = {
  children: ReactNode;
  className?: string;
  as?: "div" | "article" | "li";
  id?: string;
  interactive?: boolean;
  tone?: GlassTone;
};

export default function Card({
  children,
  className,
  as: Component = "div",
  id,
  interactive = false,
  tone = "neutral",
}: Props) {
  return (
    <Component
      id={id}
      className={cn(
        "rounded-2xl p-6 text-white",
        glassBase,
        glassTones[tone],
        interactive &&
          "motion-safe:transition-[border-color,box-shadow] hover:border-white/40 hover:shadow-brand-pink/20",
        className,
      )}
    >
      {children}
    </Component>
  );
}