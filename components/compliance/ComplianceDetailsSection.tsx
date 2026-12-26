import Image from "next/image";
import { Eyebrow } from "../ui/Eyebrow";
import { Button } from "../ui/Button";
import { SectionDivider } from "../ui/SectionDivider";
import { ScrollReveal } from "../ui/ScrollReveal";

export function ComplianceDetailsSection() {
  return (
    <section className="relative bg-[#F5F5F3] py-20 pb-32 sm:py-28 sm:pb-40">
      <div className="container-main mx-auto max-w-screen-2xl px-5 sm:px-8 xl:px-16">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <ScrollReveal>
              <div className="relative aspect-square w-full overflow-hidden">
                <Image
                  src="/compliance/governance.jpg"
                  alt="Compliance and governance at Frosinia Global Group"
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                />
              </div>

              <div className="mt-8">
                <Button href="/contact" variant="primary" theme="light">
                  Contact Compliance
                </Button>
              </div>
            </ScrollReveal>
          </div>

          <ScrollReveal delay={0.1} className="space-y-8">
            <div className="bg-white p-8">
              <Eyebrow>Intermediary Role</Eyebrow>
              <h2 className="mt-3 font-heading text-2xl font-medium text-ink sm:text-3xl">
                Role &amp; Independent Due Diligence
              </h2>
              <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">
                Frosinia Global Group L.L.C-FZ acts as an intermediary only. We
                do not provide legal, financial or tax advice, and we do not
                guarantee that any introduction or discussion will result in a
                transaction. All parties are responsible for conducting their
                own due diligence and for obtaining any approvals required for
                their activities.
              </p>
            </div>

            <div className="bg-white p-8">
              <Eyebrow>Regulatory &amp; KYC</Eyebrow>
              <h2 className="mt-3 font-heading text-2xl font-medium text-ink sm:text-3xl">
                Sanctions, KYC &amp; Website Disclaimer
              </h2>
              <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">
                We are committed to compliance with applicable UAE laws and
                international sanctions regimes. We reserve the right to request
                counterparty identification (KYC) information and to decline any
                enquiry that does not meet our compliance requirements.
                Information on this website is for general purposes only and
                does not constitute an offer or a binding commitment.
              </p>
            </div>
          </ScrollReveal>
        </div>
      </div>
      <SectionDivider fillClass="fill-ink" />
    </section>
  );
}
