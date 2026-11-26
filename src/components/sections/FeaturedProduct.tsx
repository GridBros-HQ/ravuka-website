import Container from "@/components/layout/Container";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import { cn } from "@/lib/cn";
import { glassBase, glassTones } from "@/lib/glass";

const capabilities = [
  "Fee invoices with M-Pesa payment support",
  "Grades and report cards",
  "Attendance",
  "Timetables",
];

export default function FeaturedProduct() {
  return (
    <section
      id="scholarax"
      className="relative scroll-mt-[var(--header-h)] py-16 sm:py-24"
    >
      <Container>
        <div className="text-center">
          <Badge>Coming soon</Badge>
          <h2 className="mt-4 font-display text-3xl font-bold text-white">
            Scholarax
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-center font-display text-xl font-bold text-white">
            Run the school. Not the paperwork.
          </p>
          <p className="mx-auto mt-3 max-w-2xl text-center text-white/80">
            A school management system built for Kenyan schools, bringing fees, grades and daily
            school records into one place.
          </p>
        </div>
        <div
          className={cn(
            "mx-auto mt-10 max-w-5xl rounded-2xl p-6 sm:p-10",
            glassBase,
            glassTones.pink,
          )}
        >
          <h3 className="font-display text-lg font-bold text-white">
            Features
          </h3>
          <ul className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {capabilities.map((capability) => (
              <li
                key={capability}
                className="flex items-start gap-3 rounded-xl border border-white/10 bg-white/5 p-4 text-white/90"
              >
                <span
                  aria-hidden="true"
                  className="mt-1 size-2 shrink-0 rounded-full bg-brand-cyan"
                />
                {capability}
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Button size="lg" href="/products">
              See our products
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
