"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { navItems } from "@/content/navigation";

export default function MobileNav() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (!isOpen) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setIsOpen(false);
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  return (
    <div className="md:hidden">
      <button
        aria-controls="mobile-navigation"
        aria-expanded={isOpen}
        aria-label={isOpen ? "Close navigation" : "Open navigation"}
        className="rounded border border-brand-charcoal/10 px-3 py-2 text-sm font-medium text-brand-charcoal"
        onClick={() => setIsOpen((open) => !open)}
        type="button"
      >
        {isOpen ? "Close" : "Menu"}
      </button>
      <nav
        aria-label="Mobile navigation"
        className="absolute inset-x-0 top-full border-b border-brand-charcoal/10 bg-brand-white"
        hidden={!isOpen}
        id="mobile-navigation"
      >
        <ul className="mx-auto max-w-6xl px-4 py-2 sm:px-6">
          {navItems.map((item) => (
            <li key={item.href}>
              <Link
                className="block py-3 text-brand-charcoal underline-offset-4 hover:underline"
                href={item.href}
                onClick={() => setIsOpen(false)}
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
}
