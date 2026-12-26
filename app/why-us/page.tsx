import { Header } from "../../components/global/Header";
import { Footer } from "../../components/global/Footer";
import { PageHero } from "../../components/global/PageHero";
import { WhyUsListSection } from "../../components/why-us/WhyUsListSection";
import { WhyUsCommitmentSection } from "../../components/why-us/WhyUsCommitmentSection";
import { CtaBannerSection } from "../../components/home/CtaBannerSection";

export default function WhyUsPage() {
  return (
    <main className="overflow-x-clip bg-white">
      <Header />

      <PageHero
        eyebrow="Why Work With Us"
        title="Why work with"
        accent="Frosinia?"
        description="Commercial relationships need more than an introduction. They need clear communication, an understanding of requirements and thoughtful coordination."
        dividerFill="fill-surface"
        imageSrc="/hero/why-us.jpg"
        imageAlt="Why Work With Frosinia Global Group"
      />

      <WhyUsListSection />
      <WhyUsCommitmentSection />
      <CtaBannerSection dividerFill="fill-brand" />
      <Footer />
    </main>
  );
}
