import type { Metadata } from "next";

import { Header } from "../../components/global/Header";
import { Footer } from "../../components/global/Footer";
import { PageHero } from "../../components/global/PageHero";
import { AboutOverviewSection } from "../../components/about/AboutOverviewSection";
import { CtaBannerSection } from "../../components/home/CtaBannerSection";

import { getAboutData } from "@/lib/about";
import { getPages } from "@/lib/page";

// --------------------------------------------------
// SEO Metadata
// --------------------------------------------------

export async function generateMetadata(): Promise<Metadata> {
  const aboutData = await getAboutData();

  return {
    title: aboutData?.data.seo.meta_title || "Frosinia Global Group L.L.C-FZ",
    description: aboutData?.data.seo.meta_description || "",
    keywords: aboutData?.data.seo.meta_keywords || "",
    alternates: {
      canonical: "https://frosinia-global.vercel.app/",
    },
  };
}

export default async function AboutPage() {
  const [aboutData, pagesData] = await Promise.all([
    getAboutData(),
    getPages(),
  ]);

  const bannerData = aboutData?.data.bannerData;

  return (
    <main className="overflow-x-clip bg-white">
      <Header />

      {bannerData && (
        <PageHero
          eyebrow="About Us"
          title={bannerData?.title || ""}
          accent={bannerData?.highlight_title || ""}
          description={bannerData?.description || ""}
          dividerFill="fill-[#ECEBE8]"
          imageSrc={bannerData?.image || "/hero/about.jpg"}
          imageAlt={bannerData?.title || "About Frosinia Global Group"}
        />
      )}
      {pagesData && (
        <>
          <AboutOverviewSection data={pagesData.who_we_are} />
          <CtaBannerSection dividerFill="fill-brand" data={pagesData.company} />
        </>
      )}

      <Footer />
    </main>
  );
}
