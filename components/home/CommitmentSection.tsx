"use client";

import { ShieldCheck } from "lucide-react";
import { SectionDivider } from "../ui/SectionDivider";
import { Eyebrow } from "../ui/Eyebrow";
import { ScrollReveal } from "../ui/ScrollReveal";
import { Button } from "../ui/Button";

export function CommitmentSection() {
  return (
    <section
      id="commitment"
      className="relative overflow-hidden bg-brand py-24 sm:py-32"
    >
      <div className="pointer-events-none absolute -right-32 -top-32 size-[500px] rounded-full border-[80px] border-black/5" />
      <div className="pointer-events-none absolute -bottom-60 -left-32 size-[500px] rounded-full border-[80px] border-black/5" />

      <div className="container-main relative z-10 mx-auto max-w-screen-2xl px-5 sm:px-8 xl:px-16">
        <div className="grid gap-12 lg:grid-cols-[1fr_0.75fr]">
          <ScrollReveal className="lg:self-start">
            <Eyebrow className="!text-ink">Our Commitment</Eyebrow>

            <h2 className="mt-8 max-w-4xl font-heading text-3xl font-medium leading-[1.08] tracking-tight text-ink sm:text-4xl lg:text-5xl">
              Creating value through responsible commercial
              <span className="">
                {" "}
                connections.
              </span>
            </h2>

            <div className="mt-8">
              <Button href="#compliance" variant="secondary" theme="light">
                Know More
              </Button>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.1} className="lg:self-end lg:pl-8 lg:pt-24">
            <p className="text-xl leading-relaxed text-ink sm:text-2xl">
              We aim to build long-term trust with our clients and counterparties
              by conducting our brokerage activities with integrity, clarity and
              respect for commercial confidentiality.
            </p>
            <div className="mt-8 flex items-center gap-4 border-t border-ink/20 pt-7">
              <ShieldCheck size={32} />
              <span className="font-heading text-lg font-bold">
                Professional. Responsible. Relationship-driven.
              </span>
            </div>
          </ScrollReveal>
        </div>
      </div>
      <SectionDivider fillClass="fill-[#F5F5F3]" />
    </section>
  );
}
