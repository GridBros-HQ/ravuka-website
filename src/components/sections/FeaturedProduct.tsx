import Container from "@/components/layout/Container";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import { cn } from "@/lib/cn";
import { glassBase, glassTones } from "@/lib/glass";

const capabilities = [
  "Sales and transaction management",
  "Product and category management",
  "Inventory and stock tracking",
  "Customer management",
  "Supplier management",
  "Purchasing and expenses",
  "Reports and business analytics",
  "Staff accounts and permissions",
  "Multi-branch management",
];

export default function FeaturedProduct() {
  return (
    <section
      id="gridbroz-pos"
      className="relative scroll-mt-[var(--header-h)] py-16 sm:py-24"
    >
      <Container>
        <div className="text-center">
          <Badge>In development</Badge>
          <h2 className="mt-4 font-display text-3xl font-bold text-white">
            Smarter Business Management Starts Here.
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-center text-white/80">
            GridBroz POS is designed to simplify everyday business operations by
            bringing sales, inventory, customers and business reporting into one
            organised platform. It is being built for retail shops, mini-marts
            and small and medium-sized businesses in Kenya.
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
            Planned capabilities
          </h3>
          <p className="mt-1 text-sm text-white/80">
            The final feature set and first release are still being defined.
          </p>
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
              Discover GridBroz POS
            </Button>
            <Button size="lg" variant="secondary" href="/contact">
              Enquire About the Product
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
