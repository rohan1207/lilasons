import { notFound } from "next/navigation";
import ProjectDetail from "@/components/pages/ProjectDetail";
import JsonLd from "@/components/seo/JsonLd";
import { getProject, PROJECTS } from "@/lib/projects";
import { PROJECT_SEO, breadcrumbLd, pageMeta, projectLd } from "@/lib/seo";

export function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return { title: "Project" };
  const seo = PROJECT_SEO[project.slug] || {};
  return pageMeta({
    title: seo.title || project.title,
    absoluteTitle: seo.absoluteTitle ? seo.title : undefined,
    description: seo.description || project.summary,
    path: project.href,
    keywords: seo.keywords,
    image: project.image,
  });
}

export default async function Page({ params }) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();
  return (
    <>
      <JsonLd
        data={[
          projectLd(project),
          breadcrumbLd([
            { name: "Home", path: "/" },
            { name: "Projects", path: "/projects" },
            { name: project.title, path: project.href },
          ]),
        ]}
      />
      <ProjectDetail project={project} />
    </>
  );
}
