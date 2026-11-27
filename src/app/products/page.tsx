import Container from "@/components/layout/Container";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import PageHeader from "@/components/sections/PageHeader";

export const metadata = {
  title: "Products",
  description:
    "Scholarax is the first GridBroz software product, with a point-of-sale system planned next.",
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

const scholaraxFeatures = [
  "Fee invoices with M-Pesa payment support",
  "Grades and report cards",
  "Attendance",
  "Timetables",
  "Inventory and library",
  "Student, parent and staff records",
];

export default function ProductsPage() {
  return (
    <>
      <PageHeader
        title="Products"
        intro="GridBroz builds its own software products, starting with Scholarax, a school management system, with a point-of-sale system planned next."
      />
      <section className="py-16 sm:py-20">
        <Container>
          <Card as="article" tone="pink" className="p-8 sm:p-10">
            <div className="flex">
              <Badge className="self-start">Coming soon</Badge>
            </div>
            <h2 className="mt-4 font-display text-3xl font-bold text-inherit">Scholarax</h2>
            <p className="mt-3 font-display text-xl font-bold text-inherit">
              Run the school. Not the paperwork.
            </p>
            <p className="mt-3 max-w-3xl text-inherit opacity-90">
              A school management system built for Kenyan schools, bringing fees, grades and daily
              school records into one place.
            </p>
            <h3 className="mt-8 font-display text-lg font-bold text-inherit">Features</h3>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {scholaraxFeatures.map((feature) => (
                <li
                  key={feature}
                  className="flex items-start gap-3 rounded-xl border border-current/20 p-4 text-inherit"
                >
                  <span
                    aria-hidden="true"
                    className="mt-2 size-2 shrink-0 rounded-full bg-current/60"
                  />
                  {feature}
                </li>
              ))}
            </ul>
            <div className="mt-8 flex justify-center">
              <Button href="/contact" size="lg">
                Talk to us about Scholarax
              </Button>
            </div>
          </Card>
          <Card as="article" tone="cyan" className="mt-6 p-8 sm:p-10">
            <div className="flex">
              <Badge className="self-start">Planned</Badge>
            </div>
            <h2 className="mt-4 font-display text-3xl font-bold text-inherit">GridBroz POS</h2>
            <p className="mt-3 max-w-3xl text-inherit opacity-90">
              A point-of-sale and business management system for retail shops, mini-marts and other
              small and medium-sized businesses in Kenya.
            </p>
            <h3 className="mt-8 font-display text-lg font-bold text-inherit">Planned capabilities</h3>
            <p className="mt-1 text-sm text-inherit opacity-90">
              The final feature set and first release are still being defined.
            </p>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {plannedCapabilities.map((capability) => (
                <li
                  key={capability}
                  className="flex items-start gap-3 rounded-xl border border-current/20 p-4 text-inherit"
                >
                  <span
                    aria-hidden="true"
                    className="mt-2 size-2 shrink-0 rounded-full bg-current/60"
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
              <h3 className="font-display text-xl font-bold text-inherit">Pricing</h3>
              <p className="mt-3 text-inherit opacity-90">
                Pricing and subscription information will be published when it is finalised.
              </p>
            </Card>
            <Card as="article" tone="purple">
              <h3 className="font-display text-xl font-bold text-inherit">More products to come</h3>
              <p className="mt-3 text-inherit opacity-90">
                GridBroz is building a portfolio of software products. We will add them here as they
                are ready.
              </p>
            </Card>
          </div>
        </Container>
      </section>
    </>
  );
}
