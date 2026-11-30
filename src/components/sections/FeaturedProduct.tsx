import Container from "@/components/layout/Container";
import ScholaraxCard from "@/components/sections/ScholaraxCard";

export default function FeaturedProduct() {
  return (
    <section
      id="scholarax"
      className="relative scroll-mt-[var(--header-h)] border-t border-brand-green/10 py-16 sm:py-24"
    >
      <Container>
        <ScholaraxCard />
      </Container>
    </section>
  );
}
