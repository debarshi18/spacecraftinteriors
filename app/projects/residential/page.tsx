import { ProjectCategoryPage } from "@/components/projects/ProjectCategoryPage";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Residential Interior Projects in Kolkata",
  path: "/projects/residential/",
  description: "Explore completed residential interior projects by Maverick Commercial Interior at developments around Kolkata.",
});

export default function Page() {
  return <ProjectCategoryPage category="residential" />;
}
