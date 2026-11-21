import type { ReactNode } from "react";

import { cn } from "@/lib/cn";

type Props = {
  children: ReactNode;
  className?: string;
  as?: "div" | "article" | "li";
  id?: string;
  interactive?: boolean;
};

export default function Card({
  children,
  className,
  as: Component = "div",
  id,
  interactive = false,
}: Props) {
  return (
    <Component
      id={id}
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