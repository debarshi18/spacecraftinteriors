import { ProjectCategoryPage } from "@/components/projects/ProjectCategoryPage";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Commercial Interior Projects in Kolkata",
  path: "/projects/commercial/",
  description: "Explore completed commercial interior projects by Maverick Commercial Interior at developments around Kolkata.",
});

export default function Page() {
  return <ProjectCategoryPage category="commercial" />;
}
