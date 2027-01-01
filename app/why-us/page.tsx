import type { Metadata } from "next";

import { Header } from "../../components/global/Header";
import { Footer } from "../../components/global/Footer";
import { PageHero } from "../../components/global/PageHero";
import { WhyUsListSection } from "../../components/why-us/WhyUsListSection";
import { WhyUsCommitmentSection } from "../../components/why-us/WhyUsCommitmentSection";
import { CtaBannerSection } from "../../components/home/CtaBannerSection";

import { getWhyUsData } from "@/lib/why-us";
import { getPages } from "@/lib/page";

// --------------------------------------------------
// SEO Metadata
// --------------------------------------------------

export async function generateMetadata(): Promise<Metadata> {
  const whyUsData = await getWhyUsData();

  return {
    title: whyUsData?.data.seo.meta_title || "Frosinia Global Group L.L.C-FZ",

    description: whyUsData?.data.seo.meta_description || "",

    keywords: whyUsData?.data.seo.meta_keywords || "",

    alternates: {
      canonical: "https://frosinia-global.vercel.app/why-us",
    },
  };
}

// --------------------------------------------------
// Why Us Page
// --------------------------------------------------

export default async function WhyUsPage() {
  const [whyUsData, pagesData] = await Promise.all([
    getWhyUsData(),
    getPages(),
  ]);

  const bannerData = whyUsData?.data.bannerData;

  return (
    <main className="overflow-x-clip bg-white">
      <Header />

      {bannerData && (
        <PageHero
          eyebrow="Why Work With Us"
          title={bannerData.title || ""}
          accent={bannerData.highlight_title || ""}
          description={bannerData.description || ""}
          dividerFill="fill-surface"
          imageSrc={bannerData.image || "/hero/why-us.jpg"}
          imageAlt="Why Work With Frosinia Global Group"
        />
      )}

      {pagesData && (
        <>
          <WhyUsListSection data={pagesData.why_work_with_us} />

          <WhyUsCommitmentSection data={pagesData.commitment} />

          <CtaBannerSection dividerFill="fill-brand" data={pagesData.company} />
        </>
      )}

      <Footer />
    </main>
  );
}
