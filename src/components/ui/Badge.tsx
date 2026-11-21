import type { ReactNode } from "react";

import { cn } from "@/lib/cn";

type Props = {
  variant?: "mint" | "yellow" | "outline";
  children: ReactNode;
  className?: string;
};

const variantClasses: Record<NonNullable<Props["variant"]>, string> = {
  mint: "bg-brand-mint text-brand-charcoal",
  yellow: "bg-brand-yellow text-brand-charcoal",
  outline: "border border-brand-charcoal/20 text-brand-charcoal",
};

export default function Badge({ variant = "mint", children, className }: Props) {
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
