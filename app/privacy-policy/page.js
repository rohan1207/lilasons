import LegalPage from "@/components/pages/LegalPage";
import { PRIVACY } from "@/lib/legal";

export const metadata = {
  title: "Privacy Policy",
  description:
    "How Lilasons RR Realty Developers collects, uses, and protects personal information from website enquiries and visits.",
  alternates: { canonical: "/privacy-policy" },
};

export default function Page() {
  return (
    <LegalPage
      title={PRIVACY.title}
      eyebrow={PRIVACY.eyebrow}
      updated={PRIVACY.updated}
      sections={PRIVACY.sections}
    />
  );
}
