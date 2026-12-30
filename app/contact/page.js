import ContactPage from "@/components/pages/ContactPage";
import JsonLd from "@/components/seo/JsonLd";
import { breadcrumbLd, pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Contact Us & Book a Site Visit",
  description:
    "Office No. 119, Amrut Sai Solitaire, Railway Station Road, Chhatrapati Sambhaji Nagar 431001. Call +91 98234 41147, WhatsApp, or email sales@lilasonsrrrealty.com.",
  path: "/contact",
  keywords: [
    "contact Lilasons RR Realty",
    "Lilasons office address",
    "book site visit Aurangabad",
    "real estate enquiry Chhatrapati Sambhaji Nagar",
    "builder office Railway Station Road Aurangabad",
  ],
});

export default function Page() {
  return (
    <>
      <JsonLd
        data={breadcrumbLd([
          { name: "Home", path: "/" },
          { name: "Contact", path: "/contact" },
        ])}
      />
      <ContactPage />
    </>
  );
}
