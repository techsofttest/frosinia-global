import { Header } from "../../components/global/Header";
import { Footer } from "../../components/global/Footer";
import { PageHero } from "../../components/global/PageHero";
import { ApproachStepsSection } from "../../components/approach/ApproachStepsSection";
import { CtaBannerSection } from "../../components/home/CtaBannerSection";

export default function ApproachPage() {
  return (
    <main className="overflow-x-clip bg-white">
      <Header />

      <PageHero
        eyebrow="Our Approach"
        title="From understanding to meaningful"
        accent="connections."
        description="A clear, structured five-step process designed to support commercial introductions and preliminary discussions."
        dividerFill="fill-surface"
        imageSrc="/hero/approach.jpg"
        imageAlt="Our Approach at Frosinia Global Group"
      />

      <ApproachStepsSection />
      <CtaBannerSection dividerFill="fill-brand" />
      <Footer />
    </main>
  );
}
