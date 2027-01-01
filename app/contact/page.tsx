import type { Metadata } from "next";
import { Header } from "../../components/global/Header";
import { Footer } from "../../components/global/Footer";
import { PageHero } from "../../components/global/PageHero";
import { ContactFormSection } from "../../components/contact/ContactFormSection";
import { ContactDetailsSection } from "../../components/contact/ContactDetailsSection";
import { getContactData } from "@/lib/contact";

// Allow request-time rendering
export const instant = false;

// Dynamic SEO Metadata
export async function generateMetadata(): Promise<Metadata> {
  const response = await getContactData();

  const seo = response?.data?.seo;

  return {
    title: seo?.meta_title || "Contact Us | Frosinia Global Group",

    description:
      seo?.meta_description ||
      "Contact Frosinia Global Group for global commercial brokerage and business opportunities.",

    keywords: seo?.meta_keywords || "",
  };
}

export default async function ContactPage() {
  // Fetch Contact API Data
  const response = await getContactData();

  const bannerData = response?.data?.bannerData;

  return (
    <main className="overflow-x-clip bg-white">
      <Header />

      <PageHero
        eyebrow="Contact Us"
        title={bannerData?.title ?? ""}
        accent={bannerData?.highlight_title ?? ""}
        description={bannerData?.description ?? ""}
        dividerFill="fill-surface"
        imageSrc={bannerData?.image ?? "/hero/contact.jpg"}
        imageAlt="Contact Frosinia Global Group"
      />

      <ContactFormSection />

      <ContactDetailsSection />

      <Footer />
    </main>
  );
}
