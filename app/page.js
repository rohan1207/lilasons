import ExperienceGate from "@/components/ExperienceGate";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  absoluteTitle: "Lilasons RR Realty | Builders in Chhatrapati Sambhaji Nagar, Aurangabad",
  title: "Lilasons RR Realty Developers",
  description:
    "Trusted builders in Chhatrapati Sambhaji Nagar (Aurangabad), Lilasons Group legacy since 1971. RERA flats, row houses, NA plots & offices on Paithan Road & Jalna Road.",
  path: "/",
});

export default function LandingPage() {
  return <ExperienceGate />;
}
