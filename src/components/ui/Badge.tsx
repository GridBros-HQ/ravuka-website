import type { ReactNode } from "react";

import { cn } from "@/lib/cn";

type Props = {
  variant?: "yellow" | "cyan" | "pink" | "outline" | "green";
  children: ReactNode;
  className?: string;
};

const variantClasses: Record<NonNullable<Props["variant"]>, string> = {
  yellow: "bg-brand-sand text-brand-green",
  cyan: "bg-brand-green-soft text-white",
  pink: "bg-brand-cognac text-white",
  outline: "border border-white/30 text-white",
  green: "border border-brand-green/30 bg-white text-brand-green",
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
