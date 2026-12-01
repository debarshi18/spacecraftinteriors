import { PageHero } from "@/components/layout/PageHero";
import { Section } from "@/components/layout/Container";
import { ContactCTA } from "@/components/home/ContactCTA";
import { developmentCategoryLabels, type DevelopmentCategory } from "@/data/developments";
import { projects } from "@/data/projects";
import { ProjectCard } from "./ProjectCard";
import { DevelopmentList } from "./DevelopmentList";

export function ProjectCategoryPage({ category }: { category: DevelopmentCategory }) {
  const label = developmentCategoryLabels[category];
  return (
    <>
      <PageHero
        crumbs={[
          { label: "Home", href: "/" },
          { label: "Projects", href: "/projects/" },
          { label, href: `/projects/${category}/` },
        ]}
        title={`${label} Interior Projects`}
        intro={`Explore completed ${label.toLowerCase()} interiors by Maverick Commercial Interior at developments around Kolkata.`}
      />
      <DevelopmentList category={category} />
      {category === "commercial" && (
        <Section tone="beige" labelledBy="portfolio-heading">
          <h2 id="portfolio-heading" className="heading-bar text-3xl font-bold text-teal">Commercial portfolio and concepts</h2>
          <p className="mt-4 text-ink-muted-strong">Spaces labelled “Illustrative” show design concepts using licensed photography.</p>
          <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {projects.map((project) => (
              <li key={project.slug}><ProjectCard project={project} sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 100vw" /></li>
            ))}
          </ul>
        </Section>
      )}
      <ContactCTA />
    </>
  );
}
