"use client";

import type { CompanyData } from "@/lib/page";
import { SectionDivider } from "../ui/SectionDivider";
import { Button } from "../ui/Button";
import { Eyebrow } from "../ui/Eyebrow";
import { ScrollReveal } from "../ui/ScrollReveal";

interface CtaBannerSectionProps {
  data: CompanyData;
  dividerFill?: string;
}

export function CtaBannerSection({
  data,
  dividerFill = "fill-white",
}: CtaBannerSectionProps) {
  return (
    <section className="relative flex min-h-[420px] items-center overflow-hidden bg-ink sm:min-h-[500px]">
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 120"
        preserveAspectRatio="none"
        className="pointer-events-none absolute left-0 right-0 top-1/2 h-24 w-full -translate-y-1/2"
      >
        <polyline
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          className="text-white/15"
          points="0,85 600,85 640,35 1440,35"
        />
      </svg>

      <div className="container-main relative z-10 mx-auto max-w-screen-2xl px-5 py-20 text-center sm:px-8 xl:px-16">
        <ScrollReveal>
          <Eyebrow theme="dark">Frosinia Global Group L.L.C-FZ</Eyebrow>

          <h2 className="mx-auto mt-6 max-w-4xl font-heading text-3xl font-medium leading-[1.08] tracking-tight text-white sm:text-4xl lg:text-5xl">
            {data.heading}
          </h2>

          <Button
            href="#contact"
            theme="dark"
            variant="primary"
            className="mt-10"
          >
            Contact Frosinia Today
          </Button>
        </ScrollReveal>
      </div>

      <SectionDivider fillClass={dividerFill} />
    </section>
  );
}
