import { FileCheck2, Globe2 } from "lucide-react";

import type { WhoWeAreData } from "@/lib/page";

import { Eyebrow } from "../ui/Eyebrow";
import { Button } from "../ui/Button";
import { SectionDivider } from "../ui/SectionDivider";
import { ScrollReveal } from "../ui/ScrollReveal";

interface AboutOverviewSectionProps {
  data: WhoWeAreData;
}

export function AboutOverviewSection({ data }: AboutOverviewSectionProps) {
  return (
    <section className="relative bg-[#ECEBE8] py-20 pb-28 sm:py-28 sm:pb-36">
      <div className="container-main mx-auto max-w-screen-2xl px-5 sm:px-8 xl:px-16">
        <div className="grid items-start gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Left Content */}
          <ScrollReveal className="space-y-6">
            <Eyebrow>Who We Are</Eyebrow>

            <h2 className="font-heading text-3xl font-medium leading-[1.08] tracking-tight text-ink sm:text-4xl lg:text-5xl whitespace-pre-line">
              {data.heading}{" "}
              <span className="text-brand-dark">{data.highlight_title}</span>
            </h2>

            <p className="text-base leading-relaxed text-ink-soft sm:text-lg">
              {data.description}
            </p>

            <p className="text-base leading-relaxed text-muted sm:text-lg">
              {data.second_description}
            </p>

            <div className="pt-2">
              <Button href="/services" variant="primary" theme="light">
                Explore Our Services
              </Button>
            </div>
          </ScrollReveal>

          {/* Right Content */}
          <ScrollReveal delay={0.1} className="relative">
            <div className="relative aspect-[4/3] w-full overflow-hidden border-4 border-white shadow-sm">
              <img
                src={data.image || "/about/overview.jpg"}
                alt={data.heading || "Dubai international business district"}
                className="h-full w-full object-cover"
              />
            </div>

            {/* License and Location Details */}
            <div className="relative z-10 mx-4 -mt-12 grid gap-6 bg-white p-7 shadow-lg sm:mx-8 sm:grid-cols-2 sm:p-8">
              {/* Trade License */}
              <div className="flex items-start gap-4">
                <div className="flex size-11 shrink-0 items-center justify-center bg-brand-light text-brand-deep">
                  <FileCheck2 size={22} />
                </div>

                <div>
                  <p className="whitespace-pre-line font-heading text-base font-bold text-ink">
                    {data.license_title}
                  </p>

                  <p className="mt-1 text-sm text-muted">
                    {data.license_description}
                  </p>
                </div>
              </div>

              {/* Location */}
              <div className="flex items-start gap-4">
                <div className="flex size-11 shrink-0 items-center justify-center bg-brand-light text-brand-deep">
                  <Globe2 size={22} />
                </div>

                <div>
                  <p className="font-heading text-base font-bold text-ink">
                    {data.location_title}
                  </p>

                  <p className="mt-1 text-sm text-muted">
                    {data.location_description}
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
