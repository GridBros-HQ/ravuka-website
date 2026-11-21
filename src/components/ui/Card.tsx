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
        "rounded-2xl border border-brand-charcoal/10 bg-brand-white p-6 shadow-sm",
        interactive && "motion-safe:transition-shadow hover:shadow-md",
        className,
      )}
    >
      {children}
    </Component>
  );
}
