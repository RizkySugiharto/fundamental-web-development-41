import Navbar from "./components/ui/Navbar";
import HeroSection from "./components/section/HeroSection";
import ProfileSection from "./components/section/ProfileSection";
import IntroSection from "./components/section/IntroSection";
import CapabilitiesSection from "./components/section/CapabilitiesSection";
import HighlightsSection from "./components/section/HighlightsSection";
import ServicesSection from "./components/section/ServicesSection";
import ShowcaseSection from "./components/section/ShowcaseSection";
import PortfolioSection from "./components/section/PortfolioSection";
import ContactSection from "./components/section/ContactSection";
import Footer from "./components/ui/Footer";

export default function App() {
  return (
    <div className="page-wrapper">
      <Navbar />
      <main>
        <HeroSection />
        <ProfileSection />
        <IntroSection />
        <CapabilitiesSection />
        <HighlightsSection />
        <ServicesSection />
        <ShowcaseSection />
        <PortfolioSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
