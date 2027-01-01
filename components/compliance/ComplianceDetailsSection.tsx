import type { ComplianceData } from "@/lib/page";

import { Eyebrow } from "../ui/Eyebrow";
import { Button } from "../ui/Button";
import { SectionDivider } from "../ui/SectionDivider";
import { ScrollReveal } from "../ui/ScrollReveal";

interface ComplianceDetailsSectionProps {
  data: ComplianceData;
}

export function ComplianceDetailsSection({
  data,
}: ComplianceDetailsSectionProps) {
  return (
    <section className="relative bg-[#F5F5F3] py-20 pb-32 sm:py-28 sm:pb-40">
      <div className="container-main mx-auto max-w-screen-2xl px-5 sm:px-8 xl:px-16">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <ScrollReveal>
              <div className="relative aspect-square w-full overflow-hidden">
                <img
                  src={data.image || "/compliance/governance.jpg"}
                  alt="Compliance and governance at Frosinia Global Group"
                  className="h-full w-full object-cover"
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
                {data.first_heading}
              </h2>

              <p className="mt-4 whitespace-pre-line text-base leading-relaxed text-muted sm:text-lg">
                {data.first_description}
              </p>
            </div>

            <div className="bg-white p-8">
              <Eyebrow>Regulatory &amp; KYC</Eyebrow>

              <h2 className="mt-3 font-heading text-2xl font-medium text-ink sm:text-3xl">
                {data.second_heading}
              </h2>

              <p className="mt-4 whitespace-pre-line text-base leading-relaxed text-muted sm:text-lg">
                {data.second_description}
              </p>
            </div>
          </ScrollReveal>
        </div>
      </div>

      <SectionDivider fillClass="fill-ink" />
    </section>
  );
}
