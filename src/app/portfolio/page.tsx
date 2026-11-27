import Container from "@/components/layout/Container";
import PageHeader from "@/components/sections/PageHeader";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";

export const metadata = {
  title: "Portfolio",
  description: "Projects we have built and are permitted to share.",
};

export default function PortfolioPage() {
  return (
    <>
      <PageHeader
        title="Portfolio"
        intro="Projects we have built and are permitted to share."
      />
      <section className="py-16 sm:py-20">
        <Container>
          <Card
            as="article"
            tone="pink"
            className="mx-auto max-w-2xl p-8 text-center sm:p-10"
          >
            <div className="flex justify-center">
              <Badge>Coming soon</Badge>
            </div>
            <h2 className="mt-4 font-display text-2xl font-bold text-inherit">
              Portfolio coming soon
            </h2>
            <p className="mt-3 text-inherit opacity-90">
              We only showcase projects we have permission to share. In the
              meantime, get in touch to discuss your project.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <Button href="/contact">Discuss your project</Button>
              <Button variant="outline" href="/services">
                View services
              </Button>
            </div>
          </Card>
          {/* TODO: real projects, screenshots, technologies and case studies once permission is given */}
        </Container>
      </section>
    </>
  );
}
