import Container from "@/components/layout/Container";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import PageHeader from "@/components/sections/PageHeader";

export const metadata = {
  title: "Products",
  description: "GridBroz POS and future software products from GridBroz Technologies.",
};

const plannedCapabilities = [
  "Sales and transactions",
  "Products and categories",
  "Inventory and stock levels",
  "Purchasing and suppliers",
  "Customers",
  "Expenses",
  "Reports and profit and loss",
  "Staff accounts and permissions",
  "Receipts and invoices",
  "Multiple branches",
];

export default function ProductsPage() {
  return (
    <>
      <PageHeader
        title="Products"
        intro="Software products we plan to design, build and maintain ourselves, starting with a point-of-sale and business management system."
      />
      <section className="py-16 sm:py-20">
        <Container>
          <Card as="article" tone="pink" className="p-8 sm:p-10">
            <div className="flex">
              <Badge className="self-start">Planned</Badge>
            </div>
            <h2 className="mt-4 font-display text-3xl font-bold text-white">GridBroz POS</h2>
            <p className="mt-3 max-w-3xl text-white/80">
              A point-of-sale and business management system for retail shops, mini-marts and other
              small and medium-sized businesses in Kenya.
            </p>
            <h3 className="mt-8 font-display text-lg font-bold text-white">Planned capabilities</h3>
            <p className="mt-1 text-sm text-white/70">
              The final feature set and first release are still being defined.
            </p>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {plannedCapabilities.map((capability) => (
                <li
                  key={capability}
                  className="flex items-start gap-3 rounded-xl border border-white/10 bg-white/5 p-4 text-white/90"
                >
                  <span
                    aria-hidden="true"
                    className="mt-2 size-2 shrink-0 rounded-full bg-brand-cyan"
                  />
                  {capability}
                </li>
              ))}
            </ul>
            {/* TODO: add screenshots and demos when available */}
            {/* TODO: confirm MVP scope before listing integrations such as M-Pesa, eTIMS or offline mode */}
          </Card>
          <div className="mt-6 grid gap-6 md:grid-cols-2">
            <Card as="article" tone="cyan">
              <h3 className="font-display text-xl font-bold text-white">Pricing</h3>
              <p className="mt-3 text-white/80">
                Pricing and subscription information will be published when it is finalised.
              </p>
            </Card>
            <Card as="article" tone="purple">
              <h3 className="font-display text-xl font-bold text-white">More products to come</h3>
              <p className="mt-3 text-white/80">
                GridBroz is building a portfolio of software products. We will add them here as they
                are ready.
              </p>
            </Card>
          </div>
          <div className="mt-10 flex justify-center">
            <Button href="/contact" size="lg">
              Talk to us about GridBroz POS
            </Button>
          </div>
        </Container>
      </section>
    </>
  );
}
