import { notFound } from "next/navigation";
import BlogDetail from "@/components/pages/BlogDetail";
import JsonLd from "@/components/seo/JsonLd";
import { BLOGS, getBlog } from "@/lib/blogs";
import { articleLd, breadcrumbLd, pageMeta } from "@/lib/seo";

export function generateStaticParams() {
  return BLOGS.map((b) => ({ slug: b.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const post = getBlog(slug);
  if (!post) return { title: "Blog" };
  const meta = pageMeta({
    title: post.title,
    description: post.excerpt,
    path: `/blogs/${post.slug}`,
    keywords: post.keywords,
    image: post.image,
    type: "article",
  });
  meta.openGraph.publishedTime = post.date;
  meta.openGraph.modifiedTime = post.updated || post.date;
  meta.openGraph.authors = [post.author];
  meta.openGraph.images = [{ url: post.image, alt: post.imageAlt }];
  return meta;
}

export default async function Page({ params }) {
  const { slug } = await params;
  const post = getBlog(slug);
  if (!post) notFound();
  return (
    <>
      <JsonLd
        data={[
          articleLd(post),
          breadcrumbLd([
            { name: "Home", path: "/" },
            { name: "Blogs", path: "/blogs" },
            { name: post.title, path: `/blogs/${post.slug}` },
          ]),
        ]}
      />
      <BlogDetail post={post} />
    </>
  );
}
