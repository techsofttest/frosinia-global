"use client";

import Image from "next/image";
import { Anchor, Check } from "lucide-react";
import { SectionDivider } from "../ui/SectionDivider";
import { Button } from "../ui/Button";
import { Eyebrow } from "../ui/Eyebrow";
import { ScrollReveal } from "../ui/ScrollReveal";

const offshorePoints = [
  "Preliminary introductions between buyers, sellers and suppliers",
  "Subject to applicable approvals, regulations and sanctions requirements",
  "All transaction terms agreed directly between contracting parties",
];

export function OffshoreSection() {
  return (
    <section className="relative bg-ink pt-24 text-white sm:pt-32">
      <div className="container-main mx-auto max-w-screen-2xl px-5 sm:px-8 xl:px-16">
        {/* Top Left Header */}
        <ScrollReveal className="max-w-3xl">
          <Eyebrow theme="dark">Specialist Brokerage</Eyebrow>
          <h3 className="mt-4 font-heading text-3xl font-medium leading-[1.08] tracking-tight text-white sm:text-4xl lg:text-5xl">
            Offshore crude oil brokerage.
          </h3>
        </ScrollReveal>
      </div>

      {/* Full-Width Image Attached to Bottom */}
      <div className="relative mt-12 flex min-h-[520px] w-full flex-col justify-end overflow-hidden sm:min-h-[580px] lg:min-h-[640px]">
        <Image
          src="/banner/b1.png"
          alt="Offshore crude oil brokerage"
          fill
          sizes="100vw"
          className="object-cover"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/75 via-ink/50 to-transparent"
        />

        <div className="relative z-10 mx-auto flex w-full max-w-screen-2xl flex-col justify-between gap-10 px-5 pb-24 pt-12 sm:px-8 sm:pb-28 lg:flex-row lg:items-end xl:px-16">
          {/* Bottom Left */}
          <ScrollReveal className="max-w-xl">

            <h4 className="mt-6 font-heading text-2xl font-medium leading-tight text-white sm:text-3xl">
              Connecting offshore crude oil counterparties.
            </h4>

            <p className="mt-4 text-base leading-relaxed text-white/90 sm:text-lg">
              As a complement to our core brokerage services, we facilitate
              commercial introductions and preliminary discussions between
              buyers, sellers and suppliers of crude oil in offshore
              transactions.
            </p>
          </ScrollReveal>

          {/* Bottom Right */}
          <ScrollReveal delay={0.1} className="max-w-lg lg:text-left">
            <div className="space-y-4 border-t border-white/20 pt-6">
              {offshorePoints.map((item) => (
                <div key={item} className="flex items-start gap-3">
                  <Check size={18} className="mt-1 shrink-0 text-white" />
                  <span className="text-sm text-white/90 sm:text-base">
                    {item}
                  </span>
                </div>
              ))}
            </div>

            <Button
              href="#contact"
              theme="dark"
              variant="primary"
              className="mt-8 w-fit"
            >
              Discuss an Enquiry
            </Button>
          </ScrollReveal>
        </div>
      </div>
      <SectionDivider fillClass="fill-surface" />
    </section>
  );
}
