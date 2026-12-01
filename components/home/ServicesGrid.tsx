import { featuredServices } from "@/data/services";
import { ServiceCard } from "@/components/services/ServiceCard";
import { Reveal } from "@/components/ui/Reveal";
import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/layout/SectionHeading";

export function ServicesGrid() {
  return (
    <section aria-labelledby="services-heading" className="pt-16 pb-10 sm:pt-20 lg:pt-24">
      <Container>
        <SectionHeading id="services-heading" link={{ href: "/services/", label: "View All Services" }}>
          Our Services
        </SectionHeading>

        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {featuredServices.map((s, i) => (
            <Reveal as="li" key={s.id} delay={i * 80}>
              <ServiceCard service={s} sizes="(min-width: 1024px) 22vw, (min-width: 640px) 45vw, 100vw" />
            </Reveal>
          ))}
        </ul>
      </Container>
    </section>
  );
}
