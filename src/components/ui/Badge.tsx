import type { ReactNode } from "react";

import { cn } from "@/lib/cn";

type Props = {
  variant?: "yellow" | "cyan" | "pink" | "outline";
  children: ReactNode;
  className?: string;
};

const variantClasses: Record<NonNullable<Props["variant"]>, string> = {
  yellow: "bg-brand-yellow text-brand-navy",
  cyan: "bg-brand-cyan text-brand-navy",
  pink: "bg-brand-pink text-brand-navy",
  outline: "border border-white/30 text-white",
};

export default function Badge({ variant = "yellow", children, className }: Props) {
  return (
    <span
      className={cn(
        "inline-block rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-wider",
        variantClasses[variant],
        className,
      )}
    >
      {children}
    </span>
  );
}
