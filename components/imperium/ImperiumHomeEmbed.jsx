import HomeHero from "@/components/imperium/HomeHero";
import Overview from "@/components/imperium/Overview";
import Highlights from "@/components/imperium/Highlights";
import AirportRunway from "@/components/imperium/AirportRunway";
import SignatureScale from "@/components/imperium/SignatureScale";
import Corridor from "@/components/imperium/Corridor";
import LocationMap from "@/components/imperium/LocationMap";
import KeyDistances from "@/components/imperium/KeyDistances";
import FloorPlans from "@/components/imperium/FloorPlans";
import CrowneClub from "@/components/imperium/CrowneClub";
import Proximity from "@/components/imperium/Proximity";
import Legacy from "@/components/imperium/Legacy";
import EnquirySection from "@/components/imperium/EnquirySection";

/** Full Crown project experience (no Imperium microsite nav/footer). */
export default function ImperiumHomeEmbed() {
  return (
    <div className="imperium-root">
      <HomeHero />
      <Overview />
      <Highlights />
      <AirportRunway />
      <SignatureScale />
      <Corridor />
      <LocationMap />
      <KeyDistances />
      <FloorPlans />
      <CrowneClub />
      <Proximity />
      <Legacy />
      <EnquirySection />
    </div>
  );
}
