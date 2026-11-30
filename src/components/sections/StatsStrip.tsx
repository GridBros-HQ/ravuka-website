import Container from "@/components/layout/Container";
import { services } from "@/content/services";
import { team } from "@/content/team";

const stats = [
  { value: services.length, label: "Service areas" },
  { value: team.length, label: "Founding developers" },
  { value: 1, label: "Product built" },
  { value: "Kenya", label: "Based in Nairobi" },
];

export default function StatsStrip() {
  return (
    <section className="pb-14 lg:pb-20">
      <Container>
        <div className="grid grid-cols-2 rounded-md bg-brand-green text-brand-cream lg:grid-cols-4">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="p-6 text-center lg:border-l lg:border-white/10 first:border-0"
            >
              <p className="font-display text-4xl font-bold text-brand-sand">
                {stat.value}
              </p>
              <p className="text-sm text-brand-cream/80">{stat.label}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
