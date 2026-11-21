import Container from "@/components/layout/Container";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";

export default function Divisions() {
  return (
    <section className="border-t border-white/10 py-16 sm:py-20">
      <Container>
        <h2 className="text-center font-display text-3xl font-bold text-white sm:text-4xl">
          What we do
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-center text-white/80">
          GridBroz Technologies has two directions: software products we own and maintain, and
          custom technology solutions for clients.
        </p>
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          <Card as="article" interactive className="flex flex-col">
            <Badge className="self-start">Coming soon</Badge>
            <h3 className="mt-4 font-display text-xl font-bold text-white">
              Our software products
            </h3>
            <p className="mt-3 text-white/80">
              We design, build and maintain our own software for businesses. Our first product is a
              point-of-sale and business management system for retail shops, mini-marts and other
              small and medium-sized businesses in Kenya.
            </p>
            <Button variant="outline" href="/products" className="mt-6 self-start">
              View products
            </Button>
          </Card>
          <Card as="article" interactive className="flex flex-col">
            <Badge variant="cyan" className="self-start">For clients</Badge>
            <h3 className="mt-4 font-display text-xl font-bold text-white">
              Custom software and services
            </h3>
            <p className="mt-3 text-white/80">
              Websites, e-commerce, custom software, AI and automation, and software consulting and
              technical support for organisations that need a reliable technology partner.
            </p>
            <Button variant="outline" href="/services" className="mt-6 self-start">
              View services
            </Button>
          </Card>
        </div>
        {/* TODO: routes built in later tasks */}
      </Container>
    </section>
  );
}
