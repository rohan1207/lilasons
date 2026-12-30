import MediaPage from "@/components/pages/MediaPage";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Media & Events",
  description:
    "Photos and stories from Lilasons communities in Chhatrapati Sambhaji Nagar (Aurangabad): festivals, handovers, celebrations and life beyond the office.",
  path: "/media",
  keywords: ["Lilasons events", "Lilasons media", "Lilasons community celebrations"],
});

export default function Page() {
  return <MediaPage />;
}
