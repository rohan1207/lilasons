import { PROJECTS } from "@/lib/projects";
import { BLOGS } from "@/lib/blogs";
import { SITE_URL } from "@/lib/seo";

export default function sitemap() {
  const now = new Date();
  const page = (path, priority, changeFrequency = "monthly", lastModified = now) => ({
    url: `${SITE_URL}${path}`,
    lastModified,
    changeFrequency,
    priority,
  });

  return [
    page("/", 1, "weekly"),
    page("/projects", 0.95, "weekly"),
    ...PROJECTS.map((p) =>
      page(p.href, p.status === "Upcoming" || p.status === "Ongoing" ? 0.9 : 0.8, "weekly")
    ),
    page("/our-company", 0.8),
    page("/contact", 0.8),
    page("/blogs", 0.7, "weekly"),
    ...BLOGS.map((b) => page(`/blogs/${b.slug}`, 0.6, "monthly", new Date(b.updated || b.date))),
    page("/media", 0.5),
    page("/walkthrough", 0.5),
    page("/privacy-policy", 0.2, "yearly"),
    page("/terms-and-conditions", 0.2, "yearly"),
  ];
}
