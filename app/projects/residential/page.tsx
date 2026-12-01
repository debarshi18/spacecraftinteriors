import { ProjectCategoryPage } from "@/components/projects/ProjectCategoryPage";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Residential Interior Projects in Kolkata",
  path: "/projects/residential/",
  description: "Explore completed home interiors in New Alipore, EM Bypass, Ruby Crossing, Lake Town and New Town, with practical advice for planning your home.",
});

export default function Page() {
  return <ProjectCategoryPage category="residential" />;
}
