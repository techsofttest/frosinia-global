"use client";

import Image from "next/image";
import { ShieldCheck } from "lucide-react";
import { Button } from "../ui/Button";
import { SectionDivider } from "../ui/SectionDivider";
import { Eyebrow } from "../ui/Eyebrow";
import { ScrollReveal } from "../ui/ScrollReveal";

export function ComplianceSection() {

  return (
    <section id="compliance" className="relative bg-[#F5F5F3] pt-24 sm:pt-32">
      {/* Top Left Header */}
      <div className="container-main mx-auto max-w-screen-2xl px-5 sm:px-8 xl:px-16">
        <ScrollReveal className="max-w-3xl">
          <Eyebrow>Responsible Conduct</Eyebrow>
          <h2 className="mt-4 font-heading text-3xl font-medium leading-[1.08] tracking-tight text-ink sm:text-4xl lg:text-5xl">
            Clarity. Responsibility.
            <br />
            <span className="text-brand-dark">Compliance.</span>
          </h2>
        </ScrollReveal>
      </div>

      {/* Full-Width Image Attached to Bottom */}
      <div className="relative mt-12 flex min-h-[520px] w-full flex-col justify-end overflow-hidden sm:min-h-[580px] lg:min-h-[640px]">
        <Image
          src="/banner/b3.png"
          alt="Corporate governance and compliance documentation"
          fill
          sizes="100vw"
          className="object-cover"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/45 to-transparent"
        />

        <div className="relative z-10 mx-auto flex w-full max-w-screen-2xl flex-col justify-between gap-10 px-5 pb-24 pt-12 sm:px-8 sm:pb-28 lg:flex-row lg:items-end xl:px-16">
          {/* Bottom Left */}
          <ScrollReveal className="max-w-xl">

            <h3 className="mt-6 font-heading text-2xl font-medium leading-tight text-white sm:text-3xl">
              Responsible Intermediary
            </h3>

            <p className="mt-4 text-base leading-relaxed text-white/90 sm:text-lg">
              Responsible commercial engagement is built on transparency,
              independent due diligence and respect for applicable
              requirements.
            </p>
          </ScrollReveal>

          {/* Bottom Right */}
          <ScrollReveal delay={0.1} className="max-w-xl">
            <Button
              variant="secondary"
              theme="dark"
              size="sm"
              className="!border-white"
            >
              View More
            </Button>
          </ScrollReveal>
        </div>
      </div>

      <SectionDivider fillClass="fill-ink" />
    </section>
  );
}
