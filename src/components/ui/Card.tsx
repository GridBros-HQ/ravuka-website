import type { ReactNode } from "react";

import { cn } from "@/lib/cn";

type Props = {
  children: ReactNode;
  className?: string;
  as?: "div" | "article" | "li";
  interactive?: boolean;
};

export default function Card({
  children,
  className,
  as: Component = "div",
  interactive = false,
}: Props) {
  return (
    <Component
      className={cn(
        "rounded-2xl border border-white/10 bg-white/5 p-6 text-white backdrop-blur-sm",
        interactive && "motion-safe:transition-colors hover:border-white/20 hover:bg-white/10",
        className,
      )}
    >
      {children}
    </Component>
  );
}
