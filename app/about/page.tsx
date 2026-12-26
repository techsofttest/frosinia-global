import { Header } from "../../components/global/Header";
import { Footer } from "../../components/global/Footer";
import { PageHero } from "../../components/global/PageHero";
import { AboutOverviewSection } from "../../components/about/AboutOverviewSection";
import { CtaBannerSection } from "../../components/home/CtaBannerSection";

export default function AboutPage() {
  return (
    <main className="overflow-x-clip bg-white">
      <Header />

      <PageHero
        eyebrow="About Us"
        title="Business begins with the right"
        accent="connection."
        description="Frosinia Global Group L.L.C-FZ is a Dubai-based commercial brokerage company licensed in the Meydan Free Zone."
        dividerFill="fill-[#ECEBE8]"
        imageSrc="/hero/about.jpg"
        imageAlt="About Frosinia Global Group"
      />

      <AboutOverviewSection />
      <CtaBannerSection dividerFill="fill-brand" />
      <Footer />
    </main>
  );
}
