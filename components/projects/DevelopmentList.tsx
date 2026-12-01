import { SectionTitle } from "@/components/layout/SectionTitle";
import Link from "next/link";
import { Section } from "@/components/layout/Container";
import { developmentCategoryLabels, developments, type DevelopmentCategory } from "@/data/developments";

export function DevelopmentList({ category }: { category: DevelopmentCategory }) {
  const heading = `${category}-developments`;
  return (
    <Section labelledBy={heading}>
      <SectionTitle id={heading} size="standard">
        Completed {developmentCategoryLabels[category].toLowerCase()} interiors
      </SectionTitle>
      <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {developments.filter((project) => project.category === category).map((project) => (
          <li key={project.slug}>
            <Link href={`/projects/${project.slug}/`} className="block h-full rounded-[var(--radius-card)] border border-line bg-white p-6 shadow-[var(--shadow-card)] hover:border-teal">
              <span className="block font-display text-lg font-semibold text-teal">{project.name}</span>
              {project.locality && <span className="mt-1 block text-sm text-ink-muted">{project.locality}</span>}
            </Link>
          </li>
        ))}
      </ul>
    </Section>
  );
}
