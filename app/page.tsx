import { Header } from "../components/global/Header";
import { Footer } from "../components/global/Footer";
import { HeroSection } from "../components/home/HeroSection";
import { AboutSection } from "../components/home/AboutSection";
import { PositioningSection } from "../components/home/PositioningSection";
import { ServicesSection } from "../components/home/ServicesSection";
import { OffshoreSection } from "../components/home/OffshoreSection";
import { ApproachSection } from "../components/home/ApproachSection";
import { WhyUsSection } from "../components/home/WhyUsSection";
import { CommitmentSection } from "../components/home/CommitmentSection";
import { ComplianceSection } from "../components/home/ComplianceSection";
import { CtaBannerSection } from "../components/home/CtaBannerSection";
import { ContactSection } from "../components/home/ContactSection";

export default function HomePage() {
  return (
    <main className="overflow-hidden bg-white">
      <Header />
      <HeroSection />
      <AboutSection />
      <PositioningSection />
      <ServicesSection />
      <OffshoreSection />
      <ApproachSection />
      <WhyUsSection />
      <CommitmentSection />
      <ComplianceSection />
      <CtaBannerSection />
      <ContactSection />
      <Footer />
    </main>
  );
}
