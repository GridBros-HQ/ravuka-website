import Link from "next/link";
import { GridBrozLogo } from "@/components/brand";
import { navItems } from "@/content/navigation";
import Container from "./Container";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-brand-navy text-white">
      <Container className="py-10">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
          <GridBrozLogo variant="horizontal" theme="dark" size="md" showTagline />
          <nav aria-label="Footer navigation">
            <ul className="flex flex-wrap gap-x-5 gap-y-2">
              {navItems.map((item) => (
                <li key={item.href}>
                  <Link
                    className="text-sm text-white/80 underline-offset-4 hover:text-white hover:underline"
                    href={item.href}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        {/* TODO: contact details */}
        <p className="mt-8 border-t border-white/10 pt-4 text-sm text-white/70">
          © {new Date().getFullYear()} GridBroz Technologies
        </p>
      </Container>
    </footer>
  );
}
