import Badge from "@/components/ui/Badge";
import Container from "@/components/layout/Container";
import { cn } from "@/lib/cn";

type PageHeaderProps = {
  title: string;
  intro: string;
  badge?: string;
};

export default function PageHeader({ title, intro, badge }: PageHeaderProps) {
  return (
    <section className="relative isolate overflow-hidden border-b border-brand-green/10">
      <Container className="py-14 sm:py-20">
        <div className="max-w-3xl">
          {badge && <Badge>{badge}</Badge>}
          <h1
            className={cn(
              "font-display text-4xl font-extrabold text-brand-green sm:text-5xl",
              badge && "mt-4",
            )}
          >
            {title}
          </h1>
          <div
            aria-hidden="true"
            className="mt-4 h-1 w-12 rounded bg-brand-cognac"
          />
          <p className="mt-4 text-lg text-brand-ink/80">{intro}</p>
        </div>
      </Container>
    </section>
  );
}
