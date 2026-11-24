"use client";

import { usePathname } from "next/navigation";
import { cn } from "@/lib/cn";

export default function BackdropDim() {
  const pathname = usePathname();

  return (
    <div
      aria-hidden="true"
      className={cn(
        "absolute inset-0 bg-brand-navy motion-safe:transition-opacity motion-safe:duration-500",
        pathname === "/" ? "opacity-0" : "opacity-35",
      )}
    />
  );
}
