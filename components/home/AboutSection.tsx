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
      className="relative overflow-hidden bg-[#ECEBE8] py-20 sm:py-28 lg:py-32"
    >
      <div className="container-main mx-auto max-w-screen-2xl px-5 sm:px-8 xl:px-16">
        <div className="grid items-start gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          {/* Left Column */}
          <ScrollReveal className="lg:pt-6">
            <Eyebrow>About Frosinia</Eyebrow>

            <h2 className="mt-5 font-heading text-3xl font-medium leading-[1.08] tracking-tight text-ink sm:text-4xl lg:text-5xl">
              <span className="whitespace-pre-line">{data.heading}</span>{" "}
              <span className="text-brand-dark whitespace-pre-line">
                {data.highlight_title}
              </span>
            </h2>

            <p className="mt-7 text-base leading-relaxed text-ink-soft sm:text-lg">
              {data.description}
            </p>

            <div className="mt-8">
              <Button href="#services" theme="light" variant="primary">
                Explore Our Services
              </Button>
            </div>
          </ScrollReveal>

          {/* Right Column: Image + Overlapping White Card */}
          <ScrollReveal delay={0.12} className="relative">
            <div className="relative aspect-[16/10] w-full overflow-hidden">
              <img
                src={data.image}
                alt="About Frosinia"
                className="h-full w-full object-cover"
              />
            </div>

            <div className="relative z-10 mx-4 -mt-16 bg-white p-7 sm:mx-8 sm:-mt-24 sm:p-9 lg:-ml-10 lg:mr-16 lg:-mt-28">
              <h3 className="font-heading text-2xl font-medium leading-snug text-ink sm:text-3xl">
                {data.sub_heading}
              </h3>

              <p className="mt-4 text-sm leading-relaxed text-muted sm:text-base">
                {data.sub_description}
              </p>

              <div className="mt-6 flex items-center gap-4 border-t border-black/10 pt-5">
                <div className="flex size-11 shrink-0 items-center justify-center text-ink">
                  <FileCheck2 size={30} />
                </div>

                <div>
                  <p className="font-heading text-base font-bold text-ink whitespace-pre-line">
                    {data.license_title}
                  </p>

                  <p className="text-xs text-muted sm:text-sm whitespace-pre-line">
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
