import CompanyPage from "@/components/pages/CompanyPage";
import JsonLd from "@/components/seo/JsonLd";
import { breadcrumbLd, pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "About Lilasons Group — Builders Since 1971",
  description:
    "The Lilasons Group story: building in Chhatrapati Sambhaji Nagar (Aurangabad) since 1971, with RERA-compliant delivery, thoughtful design and Lilasons Cares.",
  path: "/our-company",
  keywords: [
    "about Lilasons Group",
    "Lilasons Group history",
    "Lilasons since 1971",
    "Lilasons Cares",
    "real estate company Aurangabad",
    "oldest builders in Aurangabad",
  ],
});

export default function Page() {
  return (
    <>
      <JsonLd
        data={breadcrumbLd([
          { name: "Home", path: "/" },
          { name: "Our Company", path: "/our-company" },
        ])}
      />
      <CompanyPage />
    </>
  );
}
