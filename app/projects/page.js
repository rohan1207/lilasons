import ProjectsIndex from "@/components/pages/ProjectsIndex";
import JsonLd from "@/components/seo/JsonLd";
import { breadcrumbLd, faqLd, pageMeta, projectsListLd } from "@/lib/seo";
import { PROJECT_FAQS } from "@/lib/faqs";

export const metadata = pageMeta({
  title: "New Projects in Chhatrapati Sambhaji Nagar",
  description:
    "Ongoing, upcoming & completed Lilasons projects in Chhatrapati Sambhaji Nagar (Aurangabad): RERA flats, 4 BHK row houses, NA plots, offices & showrooms.",
  path: "/projects",
  keywords: [
    "new projects in Aurangabad",
    "ongoing projects Chhatrapati Sambhaji Nagar",
    "upcoming projects Aurangabad",
    "completed projects Lilasons",
    "residential projects Aurangabad",
    "commercial projects Chhatrapati Sambhaji Nagar",
  ],
});

export default function Page() {
  return (
    <>
      <JsonLd
        data={[
          projectsListLd(),
          faqLd(PROJECT_FAQS),
          breadcrumbLd([
            { name: "Home", path: "/" },
            { name: "Projects", path: "/projects" },
          ]),
        ]}
      />
      <ProjectsIndex />
    </>
  );
}
