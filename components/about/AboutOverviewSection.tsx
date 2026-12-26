import Image from "next/image";
import { FileCheck2, Globe2 } from "lucide-react";
import { Eyebrow } from "../ui/Eyebrow";
import { Button } from "../ui/Button";
import { SectionDivider } from "../ui/SectionDivider";
import { ScrollReveal } from "../ui/ScrollReveal";

export function AboutOverviewSection() {
  return (
    <section className="relative bg-[#ECEBE8] py-20 pb-28 sm:py-28 sm:pb-36">
      <div className="container-main mx-auto max-w-screen-2xl px-5 sm:px-8 xl:px-16">
        <div className="grid items-start gap-12 lg:grid-cols-2 lg:gap-16">
          <ScrollReveal className="space-y-6">
            <Eyebrow>Who We Are</Eyebrow>
            <h2 className="font-heading text-3xl font-medium leading-[1.08] tracking-tight text-ink sm:text-4xl lg:text-5xl">
              Facilitating mutually beneficial{" "}
              <span className="text-brand-dark">commercial relationships.</span>
            </h2>
            <p className="text-base leading-relaxed text-ink-soft sm:text-lg">
              Frosinia Global Group L.L.C-FZ is a Dubai-based commercial
              brokerage company, licensed in the Meydan Free Zone, focused on
              facilitating business connections and supporting the development
              of mutually beneficial commercial relationships. We work to bring
              together businesses seeking products, services, suppliers,
              buyers, distributors and strategic counterparties.
            </p>
            <p className="text-base leading-relaxed text-muted sm:text-lg">
              Our approach is built on market awareness, professional
              communication, careful coordination and a clear understanding of
              each party&apos;s commercial requirements. By helping parties
              identify relevant opportunities and engage with potential
              counterparties, we aim to make the initial stages of commercial
              engagement more structured and efficient.
            </p>

            <div className="pt-2">
              <Button href="/services" variant="primary" theme="light">
                Explore Our Services
              </Button>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.1} className="relative">
            <div className="relative aspect-[4/3] w-full overflow-hidden border-4 border-white shadow-sm">
              <Image
                src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1400&q=90"
                alt="Dubai international business district"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>

            <div className="relative z-10 mx-4 -mt-12 grid gap-6 bg-white p-7 shadow-lg sm:mx-8 sm:grid-cols-2 sm:p-8">
              <div className="flex items-start gap-4">
                <div className="flex size-11 shrink-0 items-center justify-center bg-brand-light text-brand-deep">
                  <FileCheck2 size={22} />
                </div>
                <div>
                  <p className="font-heading text-base font-bold text-ink">
                    Trade License No. 2652180.01
                  </p>
                  <p className="mt-1 text-sm text-muted">Meydan Free Zone</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="flex size-11 shrink-0 items-center justify-center bg-brand-light text-brand-deep">
                  <Globe2 size={22} />
                </div>
                <div>
                  <p className="font-heading text-base font-bold text-ink">
                    Dubai, UAE
                  </p>
                  <p className="mt-1 text-sm text-muted">
                    Commercial Brokerage
                  </p>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
      <SectionDivider fillClass="fill-ink" />
    </section>
  );
}
