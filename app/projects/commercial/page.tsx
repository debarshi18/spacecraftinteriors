import { ProjectCategoryPage } from "@/components/projects/ProjectCategoryPage";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Commercial Interior Projects in Kolkata",
  path: "/projects/commercial/",
  description: "Browse completed commercial interiors across Kolkata and get practical guidance on planning an office, retail or showroom fit-out.",
});

export default function Page() {
  return <ProjectCategoryPage category="commercial" />;
}
