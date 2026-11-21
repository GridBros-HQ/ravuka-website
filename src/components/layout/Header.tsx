import Link from "next/link";
import { navItems } from "@/content/navigation";
import Container from "./Container";
import MobileNav from "./MobileNav";

export default function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-brand-charcoal/10 bg-brand-white">
      <Container className="flex items-center justify-between py-4">
        <Link aria-label="GridBroz Technologies home" className="text-brand-charcoal" href="/">
          {/* TODO: The logo SVG replaces this wordmark. */}
          <span className="block text-lg font-bold leading-tight">GridBroz</span>
          <span className="block text-[0.625rem] font-semibold uppercase tracking-[0.2em]">
            Technologies
          </span>
        </Link>
        <nav aria-label="Main navigation" className="hidden items-center gap-6 md:flex">
          {navItems.map((item) => (
            <Link
              className="text-sm font-medium text-brand-charcoal underline-offset-4 hover:underline"
              href={item.href}
              key={item.href}
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <MobileNav />
      </Container>
    </header>
  );
}
