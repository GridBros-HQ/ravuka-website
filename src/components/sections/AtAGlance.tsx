import Button from "@/components/ui/Button";
import Container from "@/components/layout/Container";
import { cn } from "@/lib/cn";
import { glassBase, glassTones } from "@/lib/glass";
import { services } from "@/content/services";
import { team } from "@/content/team";

const stats = [
  { value: services.length, label: "Service areas", color: "text-brand-pink" },
  {
    value: team.length,
    label: "Founding developers",
    color: "text-brand-cyan",
  },
  { value: 1, label: "Product built", color: "text-brand-orange" },
];

export default function AtAGlance() {
  return (
    <section className="relative bg-linear-to-b from-brand-navy/30 to-brand-navy/80 py-16 sm:py-24">
      <Container className="grid items-center gap-6 lg:grid-cols-[1fr_1.4fr]">
        <div className="flex flex-col justify-center">
          <h2 className="text-sm font-semibold uppercase tracking-widest text-white/70">
            At a glance
          </h2>
          <div className="mt-6 grid grid-cols-3 gap-3">
            {stats.map((stat) => (
              <div key={stat.label}>
                <p className={`font-display text-4xl font-extrabold ${stat.color}`}>
                  {stat.value}
                </p>
                <p className="mt-1 text-sm text-white/80">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
        <div className={cn("rounded-2xl p-6 sm:p-8", glassBase, glassTones.purple)}>
          <h2 className="font-display text-3xl font-bold text-inherit sm:text-4xl">
            Build <span className="text-inherit">Beyond Boundaries.</span>
          </h2>
          <p className="mt-4 text-inherit opacity-90">
            Tell us about your project and we will reply with a quotation.
          </p>
          <Button href="/contact" className="mt-6">
            Request a quote
          </Button>
        </div>
      </Container>
    </section>
  );
}
