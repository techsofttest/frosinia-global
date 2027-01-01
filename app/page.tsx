import type { Metadata } from "next";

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

import { getHomeData } from "@/lib/home";
import { getPages } from "@/lib/page";
import { getServiceData } from "@/lib/service";

// --------------------------------------------------
// SEO Metadata
// --------------------------------------------------

export async function generateMetadata(): Promise<Metadata> {
  const homeData = await getHomeData();

  return {
    title: homeData?.data.seo.meta_title || "Frosinia Global Group L.L.C-FZ",
    description: homeData?.data.seo.meta_description || "",
    keywords: homeData?.data.seo.meta_keywords || "",
    alternates: {
      canonical: "https://frosinia-global.vercel.app/",
    },
  };
}

// --------------------------------------------------
// Home Page
// --------------------------------------------------

export default async function HomePage() {
  const [homeData, pagesData, serviceData] = await Promise.all([
    getHomeData(),
    getPages(),
    getServiceData(),
  ]);

  return (
    <main className="overflow-x-clip bg-white">
      <Header />

      {homeData?.data.bannerData && (
        <HeroSection data={homeData.data.bannerData} />
      )}

      {pagesData && (
        <>
          <AboutSection data={pagesData.about} />

          <PositioningSection data={pagesData.philosophy} />

          <ServicesSection
            data={pagesData.services}
            services={serviceData?.data.services ?? []}
          />

          <OffshoreSection data={pagesData.specialist} />

          <ApproachSection data={pagesData.approach} />

          <WhyUsSection data={pagesData.frosinia_advantage} />

          <CommitmentSection data={pagesData.commitment} />

          <ComplianceSection data={pagesData.conduct} />

          <CtaBannerSection data={pagesData.company} />
        </>
      )}

      <ContactSection />

      <Footer />
    </main>
  );
}
