"use client";

import { usePathname } from "next/navigation";
import CtaBand from "./CtaBand";

export default function CtaBandGate() {
  const pathname = usePathname();

  if (pathname === "/" || pathname.startsWith("/contact")) return null;

  return <CtaBand />;
}
