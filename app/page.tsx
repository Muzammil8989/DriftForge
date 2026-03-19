import HeroSection from "./components/HeroSection";
import LineupSection from "./components/LineupSection";
import PerformanceSection from "./components/PerformanceSection";
import GallerySection from "./components/GallerySection";
import ContactSection from "./components/ContactSection";
import ScrollStackSection from "./components/ScrollStackSection";

export default function Home() {
  return (
    <main>
      <ScrollStackSection index={0}>
        <HeroSection />
      </ScrollStackSection>

      <ScrollStackSection index={1}>
        <LineupSection />
      </ScrollStackSection>

      <ScrollStackSection index={2}>
        <PerformanceSection />
      </ScrollStackSection>

      <ScrollStackSection index={3}>
        <GallerySection />
      </ScrollStackSection>

      <ScrollStackSection index={4}>
        <ContactSection />
      </ScrollStackSection>
    </main>
  );
}
