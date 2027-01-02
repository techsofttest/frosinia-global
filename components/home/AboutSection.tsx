"use client";

import { FileCheck2 } from "lucide-react";
import type { AboutData } from "@/lib/page";
import { SectionDivider } from "../ui/SectionDivider";
import { Button } from "../ui/Button";
import { Eyebrow } from "../ui/Eyebrow";
import { ScrollReveal } from "../ui/ScrollReveal";

interface AboutSectionProps {
  data: AboutData;
}

export function AboutSection({ data }: AboutSectionProps) {
  return (
    <section
      id="about"
      className="relative overflow-hidden bg-[#ECEBE8] py-14 sm:py-20 lg:py-28"
    >
      <div className="container-main mx-auto max-w-screen-2xl px-5 sm:px-8 xl:px-16">
        <div className="grid items-start gap-9 sm:gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          {/* Left Column */}
          <ScrollReveal className="min-w-0 lg:pt-6">
            <Eyebrow>About Frosinia</Eyebrow>

            <h2 className="mt-4 font-heading text-2xl font-medium leading-[1.12] tracking-tight text-ink sm:mt-5 sm:text-3xl sm:leading-[1.08] md:text-4xl lg:text-5xl">
              <span className="whitespace-pre-line">{data.heading}</span>{" "}
              <span className="whitespace-pre-line text-brand-dark">
                {data.highlight_title}
              </span>
            </h2>

            <p className="mt-5 text-sm leading-7 text-ink-soft sm:mt-7 sm:text-base sm:leading-relaxed lg:text-lg">
              {data.description}
            </p>

            <div className="mt-6 sm:mt-8">
              <Button href="#services" theme="light" variant="primary">
                Explore Our Services
              </Button>
            </div>
          </ScrollReveal>

          {/* Right Column: Image + Overlapping White Card */}
          <ScrollReveal delay={0.12} className="relative min-w-0">
            <div className="relative aspect-[4/3] w-full overflow-hidden sm:aspect-[16/10]">
              <img
                src={data.image}
                alt="About Frosinia"
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </div>

            {/* Overlapping White Card */}
            <div className="relative z-10 mx-3 -mt-10 bg-white p-5 sm:mx-6 sm:-mt-16 sm:p-7 md:p-9 lg:-ml-10 lg:mr-16 lg:-mt-28">
              <h3 className="font-heading text-xl font-medium leading-snug text-ink sm:text-2xl md:text-3xl">
                {data.sub_heading}
              </h3>

              <p className="mt-3 text-sm leading-7 text-muted sm:mt-4 sm:text-base sm:leading-relaxed">
                {data.sub_description}
              </p>

              <div className="mt-5 flex items-start gap-3 border-t border-black/10 pt-4 sm:mt-6 sm:gap-4 sm:pt-5">
                <div className="flex size-10 shrink-0 items-center justify-center text-ink sm:size-11">
                  <FileCheck2 size={28} />
                </div>

                <div className="min-w-0">
                  <p className="whitespace-pre-line font-heading text-sm font-bold leading-snug text-ink sm:text-base">
                    {data.license_title}
                  </p>

                  <p className="mt-1 whitespace-pre-line text-xs leading-relaxed text-muted sm:text-sm">
                    {data.license_description}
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
