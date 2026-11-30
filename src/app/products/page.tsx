import Container from "@/components/layout/Container";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import PageHeader from "@/components/sections/PageHeader";

export const metadata = {
  title: "Products",
  description:
    "Scholarax is Ravuka's first software product, a live school management system for Kenyan schools.",
};

const scholaraxFeatures = [
  "Fee invoices and balances, set once per term",
  "M-Pesa payments requested by STK push and matched to the student's invoice",
  "Parent fee portal for checking balances and paying from a phone",
  "Multi-campus support, each campus with its own records",
  "Printable CBC and KCSE (8-4-4) report cards",
  "Attendance, timetables and inventory",
];

export default function ProductsPage() {
  return (
    <>
      <PageHeader
        title="Products"
        intro="Ravuka builds its own software products. Our first, Scholarax, is a school management system for Kenyan schools, live today."
      />
      <section className="py-16 sm:py-20">
        <Container>
          <Card as="article" tone="pink" className="p-8 sm:p-10">
            <div className="flex">
              <Badge className="self-start">Live</Badge>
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
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Button
                href="https://scholarax.co.ke"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Visit Scholarax (opens in a new tab)"
                size="lg"
              >
                Visit Scholarax
              </Button>
              <Button href="/contact" size="lg" variant="outline">
                Talk to us about Scholarax
              </Button>
            </div>
          </Card>
          <Card as="article" tone="yellow" className="mt-6 p-8 sm:p-10">
            <h2 className="font-display text-xl font-bold text-inherit">Scholarax pricing</h2>
            <p className="mt-3 text-inherit opacity-90">From KES 80 per student per term.</p>
            <ul className="mt-3 space-y-1 text-inherit opacity-90">
              <li>Academic Suite: KES 80 per student per term</li>
              <li>Finance Suite: KES 90 per student per term</li>
              <li>Complete Suite: KES 130 per student per term</li>
            </ul>
            <p className="mt-3 text-inherit opacity-90">
              Minimum charges may apply for small schools. See scholarax.co.ke for details.
            </p>
          </Card>
        </Container>
      </section>
    </>
  );
}
