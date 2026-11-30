import Container from "@/components/layout/Container";
import Card from "@/components/ui/Card";
import PageHeader from "@/components/sections/PageHeader";
import ScholaraxCard from "@/components/sections/ScholaraxCard";

export const metadata = {
  title: "Products",
  description:
    "Scholarax is Ravuka's first software product, a live school management system for Kenyan schools.",
};

export default function ProductsPage() {
  return (
    <>
      <PageHeader
        title="Products"
        intro="Ravuka builds its own software products. Our first, Scholarax, is a school management system for Kenyan schools, live today."
      />
      <section className="py-16 sm:py-20">
        <Container>
          <ScholaraxCard />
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
