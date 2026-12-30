import BlogsIndex from "@/components/pages/BlogsIndex";
import JsonLd from "@/components/seo/JsonLd";
import { breadcrumbLd, pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Home Buying Guides for Aurangabad",
  description:
    "Guides to buying a home in Chhatrapati Sambhaji Nagar (Aurangabad): locations, RERA checks, amenities, first-time buyer checklists and growth corridors.",
  path: "/blogs",
  keywords: [
    "Aurangabad real estate blog",
    "home buying guide Chhatrapati Sambhaji Nagar",
    "RERA guide Maharashtra",
    "property investment Aurangabad",
    "first time home buyer Aurangabad",
  ],
});

export default function Page() {
  return (
    <>
      <JsonLd
        data={breadcrumbLd([
          { name: "Home", path: "/" },
          { name: "Blogs", path: "/blogs" },
        ])}
      />
      <BlogsIndex />
    </>
  );
}
