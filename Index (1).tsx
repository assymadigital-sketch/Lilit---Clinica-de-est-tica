import HeroSection from "@/components/HeroSection";
import ServicesSection from "@/components/ServicesSection";
import AboutSection from "@/components/AboutSection";
import LocationSection from "@/components/LocationSection";
import ScarcitySection from "@/components/ScarcitySection";
import MobileBottomBar from "@/components/MobileBottomBar";

const Index = () => {
  return (
    <main className="scroll-smooth pb-20 md:pb-0">
      <HeroSection />
      <ServicesSection />
      <AboutSection />
      <LocationSection />
      <ScarcitySection />
      <MobileBottomBar />
    </main>
  );
};

export default Index;
