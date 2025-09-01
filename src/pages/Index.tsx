import HeroSection from "@/components/HeroSection";
import StoriesSection from "@/components/StoriesSection";
import FeedSection from "@/components/FeedSection";
import ExploreSection from "@/components/ExploreSection";
import ProfileSection from "@/components/ProfileSection";
// import FinalCTASection from "@/components/FinalCTASection";

const Index = () => {
  return (
    <main className="min-h-screen">
      <HeroSection />
      <StoriesSection />
      <FeedSection />
      <ExploreSection />
      <ProfileSection />
      {/* <FinalCTASection /> */}
    </main>
  );
};

export default Index;
