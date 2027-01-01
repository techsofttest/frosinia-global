import type { Metadata } from "next";

import { Header } from "../../components/global/Header";
import { Footer } from "../../components/global/Footer";
import { PageHero } from "../../components/global/PageHero";
import { ComplianceDetailsSection } from "../../components/compliance/ComplianceDetailsSection";
import { CtaBannerSection } from "../../components/home/CtaBannerSection";

import { getComplianceData } from "@/lib/compliance";
import { getPages } from "@/lib/page";

// --------------------------------------------------
// SEO Metadata
// --------------------------------------------------

export async function generateMetadata(): Promise<Metadata> {
  const complianceData = await getComplianceData();

  return {
    title:
      complianceData?.data.seo.meta_title || "Frosinia Global Group L.L.C-FZ",

    description: complianceData?.data.seo.meta_description || "",

    keywords: complianceData?.data.seo.meta_keywords || "",

    alternates: {
      canonical: "https://frosinia-global.vercel.app/compliance",
    },
  };
}

// --------------------------------------------------
// Compliance Page
// --------------------------------------------------

export default async function CompliancePage() {
  const [complianceData, pagesData] = await Promise.all([
    getComplianceData(),
    getPages(),
  ]);

  const bannerData = complianceData?.data.bannerData;

  return (
    <main className="overflow-x-clip bg-white">
      <Header />

      {bannerData && (
        <PageHero
          eyebrow="Compliance & Governance"
          title={bannerData.title || ""}
          accent={bannerData.highlight_title || ""}
          description={bannerData.description || ""}
          dividerFill="fill-[#F5F5F3]"
          imageSrc={bannerData.image || "/hero/compliance.jpg"}
          imageAlt="Compliance and Governance at Frosinia Global Group"
        />
      )}

      {pagesData && (
        <>
          <ComplianceDetailsSection data={pagesData.compliance} />

          <CtaBannerSection dividerFill="fill-brand" data={pagesData.company} />
        </>
      )}

      <Footer />
    </main>
  );
}
