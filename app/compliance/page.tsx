import { Header } from "../../components/global/Header";
import { Footer } from "../../components/global/Footer";
import { PageHero } from "../../components/global/PageHero";
import { ComplianceDetailsSection } from "../../components/compliance/ComplianceDetailsSection";
import { CtaBannerSection } from "../../components/home/CtaBannerSection";

export default function CompliancePage() {
  return (
    <main className="overflow-x-clip bg-white">
      <Header />

      <PageHero
        eyebrow="Compliance & Governance"
        title="Clarity. Responsibility."
        accent="Compliance."
        description="Responsible commercial engagement is built on transparency, independent due diligence and respect for applicable requirements."
        dividerFill="fill-[#F5F5F3]"
        imageSrc="/hero/compliance.jpg"
        imageAlt="Compliance and Governance at Frosinia Global Group"
      />

      <ComplianceDetailsSection />
      <CtaBannerSection dividerFill="fill-brand" />
      <Footer />
    </main>
  );
}
