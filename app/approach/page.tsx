import type { Metadata } from "next";

import { Header } from "../../components/global/Header";
import { Footer } from "../../components/global/Footer";
import { PageHero } from "../../components/global/PageHero";
import { ApproachStepsSection } from "../../components/approach/ApproachStepsSection";
import { CtaBannerSection } from "../../components/home/CtaBannerSection";

import { getApproachData } from "@/lib/approach";
import { getPages } from "@/lib/page";

// --------------------------------------------------
// SEO Metadata
// --------------------------------------------------

export async function generateMetadata(): Promise<Metadata> {
  const approachData = await getApproachData();

  return {
    title:
      approachData?.data.seo.meta_title || "Frosinia Global Group L.L.C-FZ",

    description: approachData?.data.seo.meta_description || "",

    keywords: approachData?.data.seo.meta_keywords || "",

    alternates: {
      canonical: "https://frosinia-global.vercel.app/approach",
    },
  };
}

// --------------------------------------------------
// Approach Page
// --------------------------------------------------

export default async function ApproachPage() {
  const [approachData, pagesData] = await Promise.all([
    getApproachData(),
    getPages(),
  ]);

  const bannerData = approachData?.data.bannerData;

  return (
    <main className="overflow-x-clip bg-white">
      <Header />

      {bannerData && (
        <PageHero
          eyebrow="Our Approach"
          title={bannerData.title || ""}
          accent={bannerData.highlight_title || ""}
          description={bannerData.description || ""}
          dividerFill="fill-surface"
          imageSrc={bannerData.image || "/hero/approach.jpg"}
          imageAlt={bannerData.title || "Our Approach at Frosinia Global Group"}
        />
      )}

      {pagesData && (
        <>
          <ApproachStepsSection data={pagesData.our_approach} />
          <CtaBannerSection dividerFill="fill-brand" data={pagesData.company} />
        </>
      )}

      <Footer />
    </main>
  );
}
