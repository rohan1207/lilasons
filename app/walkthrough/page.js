import WalkthroughPage from "@/components/pages/WalkthroughPage";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Project Walkthrough Videos",
  description:
    "Video walkthroughs of Lilasons projects in Chhatrapati Sambhaji Nagar (Aurangabad), including Amrut Sai Gold Star in Golwadi and Amrut Sai Solitaire.",
  path: "/walkthrough",
  keywords: [
    "Amrut Sai Gold Star walkthrough",
    "Amrut Sai Solitaire video",
    "flat walkthrough Aurangabad",
  ],
});

export default function Page() {
  return <WalkthroughPage />;
}
