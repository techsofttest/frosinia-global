import type { Metadata } from "next";

import { Header } from "../../components/global/Header";
import { Footer } from "../../components/global/Footer";
import { PageHero } from "../../components/global/PageHero";
import { CtaBannerSection } from "../../components/home/CtaBannerSection";
import { ServiceDetailSection } from "../../components/services/ServiceDetailSection";

import { getServiceData } from "@/lib/service";
import { getPages } from "@/lib/page";

// --------------------------------------------------
// SEO Metadata
// --------------------------------------------------

export async function generateMetadata(): Promise<Metadata> {
  const response = await getServiceData();
  const seo = response?.data?.seo;

  return {
    title: seo?.meta_title || "Services | Frosinia Global Group",
    description:
      seo?.meta_description ||
      "Explore the commercial brokerage and business introduction services of Frosinia Global Group.",
    keywords: seo?.meta_keywords || "",
  };
}

// --------------------------------------------------
// Services Page
// --------------------------------------------------

export default async function ServicesPage() {
  const [response, pagesData] = await Promise.all([
    getServiceData(),
    getPages(),
  ]);

  const bannerData = response?.data?.bannerData;
  const services = response?.data?.services ?? [];

  return (
    <main className="overflow-x-clip bg-white">
      <Header />

      <PageHero
        eyebrow="Our Services"
        title={bannerData?.title ?? "Connecting requirements with"}
        accent={bannerData?.highlight_title ?? "opportunities."}
        description={
          bannerData?.description ??
          "A relationship-driven approach to commercial introductions, coordination and opportunity sourcing."
        }
        dividerFill="fill-surface"
        imageSrc={bannerData?.image ?? "/hero/services.jpg"}
        imageAlt="Our Services at Frosinia Global Group"
      />

      {services.map((service, index) => (
        <ServiceDetailSection
          key={service.id}
          id={service.title
            .toLowerCase()
            .replace(/[^a-z0-9]+/g, "-")
            .replace(/^-|-$/g, "")}
          index={index}
          title={service.title}
          image={service.image ?? ""}
          description={service.description}
          isLast={index === services.length - 1}
        />
      ))}

      {pagesData?.company && (
        <CtaBannerSection dividerFill="fill-brand" data={pagesData.company} />
      )}

      <Footer />
    </main>
  );
}
