"use client";

import { useEffect, useState } from "react";
import { navItems } from "@/content/navigation";
import Button from "@/components/ui/Button";
import NavLink from "./NavLink";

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
        className="rounded-lg border border-white/20 px-3 py-2 text-sm font-medium text-white hover:bg-white/10"
        onClick={() => setIsOpen((open) => !open)}
        type="button"
      >
        {isOpen ? "Close" : "Menu"}
      </button>
      <nav
        aria-label="Mobile navigation"
        className="absolute inset-x-0 top-full border-b border-white/10 bg-brand-navy/95 backdrop-blur-xl"
        hidden={!isOpen}
        id="mobile-navigation"
      >
        <ul className="mx-auto max-w-6xl px-4 py-2 sm:px-6">
          {navItems.map((item) => (
            <li key={item.href}>
              <NavLink
                key={item.href}
                href={item.href}
                onClick={() => setIsOpen(false)}
                className="block py-3 text-white/90 hover:text-white"
              >
                {item.label}
              </NavLink>
            </li>
          ))}
        </ul>
        <div className="mx-auto max-w-6xl px-4 pb-4 sm:px-6">
          <Button href="/contact" className="w-full">
            Request a quote
          </Button>
        </div>
      </nav>
    </div>
  );
}
