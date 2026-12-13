import HeroSlider from "../components/home/HeroSlider";
import LearningJourneySection from "../components/home/LearningJourneySection";
import VidyaBharatiSpread from "../components/home/VidyaBharatiSpread";
import ToppersSpotlight from "../components/home/ToppersSpotlight";
import FacilityExplorer from "../components/home/FacilityExplorer";
import HeritageTimelineBand from "../components/home/HeritageTimelineBand";
import FacultySpotlight from "../components/home/FacultySpotlight";
import MagazineGalleryMosaic from "../components/home/MagazineGalleryMosaic";
import PrincipalLetter from "../components/home/PrincipalLetter";
import NoticesGazette from "../components/home/NoticesGazette";
import AdmissionsContactBand from "../components/home/AdmissionsContactBand";

export default function Home() {
  return (
    <div>
      <HeroSlider autoplayIntervalMs={3500} />
      <LearningJourneySection />
      <VidyaBharatiSpread />
      <ToppersSpotlight />
      <FacilityExplorer />
      <HeritageTimelineBand />
      <FacultySpotlight />
      <MagazineGalleryMosaic />
      <PrincipalLetter />
      <NoticesGazette />
      <AdmissionsContactBand />
    </div>
  );
}
