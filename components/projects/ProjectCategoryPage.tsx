import { SectionTitle } from "@/components/layout/SectionTitle";
import Link from "next/link";
import { PageHero } from "@/components/layout/PageHero";
import { Section } from "@/components/layout/Container";
import { ContactCTA } from "@/components/home/ContactCTA";
import { developmentCategoryLabels, type DevelopmentCategory } from "@/data/developments";
import { projects } from "@/data/projects";
import { ProjectCard } from "./ProjectCard";
import { DevelopmentList } from "./DevelopmentList";

const categoryGuidance = {
  commercial: {
    heading: "What to plan before a commercial fit-out",
    paragraphs: [
      "For an office, work out how many people will use the space and how often they need meeting rooms, quiet work areas and visitor access. For a shop or showroom, map how customers browse, reach displays and find the checkout. These decisions shape how much area to allocate to circulation and storage.",
      "Ask your building manager about approvals, permitted work hours and the available electrical, ventilation and fire-safety systems. Get furniture, lighting and service plans coordinated early so that the layout can be costed before work starts.",
    ],
  },
  residential: {
    heading: "What to plan before starting a home interior",
    paragraphs: [
      "Use these completed interiors across New Alipore, EM Bypass, Ruby Crossing, Lake Town and New Town as a starting point for browsing Maverick’s residential work. If you’re planning your own home, start by identifying which rooms need storage, space for work or study, and lighting for several activities.",
      "Before finalising a budget, separate fixed work such as cabinetry, electrical changes and kitchen fittings from movable furniture and decor. Confirm site measurements and building rules before placing orders, especially where appliance clearances or plumbing affect the layout.",
    ],
  },
} satisfies Record<DevelopmentCategory, { heading: string; paragraphs: string[] }>;

export function ProjectCategoryPage({ category }: { category: DevelopmentCategory }) {
  const label = developmentCategoryLabels[category];
  const guidance = categoryGuidance[category];
  return (
    <>
      <PageHero
        crumbs={[
          { label: "Home", href: "/" },
          { label: "Projects", href: "/projects/" },
          { label, href: `/projects/${category}/` },
        ]}
        title={`${label} Interior Projects in Kolkata`}
        intro={`Explore completed ${label.toLowerCase()} interiors by Maverick Commercial Interior at developments around Kolkata.`}
      />
      <DevelopmentList category={category} />
      {category === "commercial" && (
        <Section tone="beige" labelledBy="portfolio-heading">
          <SectionTitle id="portfolio-heading" size="standard">Commercial portfolio and concepts</SectionTitle>
          <p className="mt-4 text-ink-muted-strong">Spaces labelled “Illustrative” show design concepts using licensed photography.</p>
          <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {projects.map((project) => (
              <li key={project.slug}><ProjectCard project={project} sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 100vw" /></li>
            ))}
          </ul>
        </Section>
      )}
      <Section labelledBy="project-planning">
        <div className="max-w-3xl">
          <SectionTitle id="project-planning" size="standard">{guidance.heading}</SectionTitle>
          {guidance.paragraphs.map((paragraph) => (
            <p key={paragraph} className="mt-4 text-ink-muted-strong">{paragraph}</p>
          ))}
          {category === "commercial" && (
            <Link href="/services/office-interiors/" className="mt-6 inline-block font-semibold text-teal underline underline-offset-4">
              Explore office interior design services
            </Link>
          )}
        </div>
      </Section>
      <ContactCTA />
    </>
  );
}
