import { Header } from "../../components/global/Header";
import { Footer } from "../../components/global/Footer";
import { PageHero } from "../../components/global/PageHero";
import { ContactFormSection } from "../../components/contact/ContactFormSection";
import { ContactDetailsSection } from "../../components/contact/ContactDetailsSection";

export default function ContactPage() {
  return (
    <main className="overflow-x-clip bg-white">
      <Header />

      <PageHero
        eyebrow="Contact Us"
        title="Let's Connect and Explore"
        accent="Commercial Opportunities"
        description="Whether you are seeking a buyer, seller, supplier, distributor or a potential business partner, Frosinia Global Group L.L.C-FZ welcomes the opportunity to understand your requirements and facilitate relevant commercial introductions."
        dividerFill="fill-surface"
        imageSrc="/hero/contact.jpg"
        imageAlt="Contact Frosinia Global Group"
      />

      <ContactFormSection />
      <ContactDetailsSection />
      <Footer />
    </main>
  );
}
