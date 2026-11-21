import Link from "next/link";
import { navItems } from "@/content/navigation";
import Container from "./Container";

export default function Footer() {
  return (
    <footer className="bg-brand-charcoal text-brand-white">
      <Container className="py-10">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <p className="font-bold">GridBroz Technologies</p>
            <p className="mt-1 text-sm">Build Beyond Boundaries.</p>
          </div>
          <nav aria-label="Footer navigation">
            <ul className="flex flex-wrap gap-x-5 gap-y-2">
              {navItems.map((item) => (
                <li key={item.href}>
                  <Link className="text-sm underline-offset-4 hover:underline" href={item.href}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        {/* TODO: contact details */}
        <p className="mt-8 border-t border-brand-white/20 pt-4 text-sm">
          © {new Date().getFullYear()} GridBroz Technologies
        </p>
      </Container>
    </footer>
  );
}
