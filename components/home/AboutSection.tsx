"use client";

import Image from "next/image";
import { FileCheck2 } from "lucide-react";
import { SectionDivider } from "../ui/SectionDivider";
import { Button } from "../ui/Button";
import { Eyebrow } from "../ui/Eyebrow";
import { ScrollReveal } from "../ui/ScrollReveal";

export function AboutSection() {
  return (
    <section
      id="about"
      className="relative overflow-hiddaen bg-[#ECEBE8] py-20 sm:py-28 lg:py-32"
    >
      <div className="container-main mx-auto max-w-screen-2xl px-5 sm:px-8 xl:px-16">
        <div className="grid items-start gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          {/* Left Column */}
          <ScrollReveal className="lg:pt-6">
            <Eyebrow>About Frosinia</Eyebrow>

            <h2 className="mt-5 font-heading text-3xl font-medium leading-[1.08] tracking-tight text-ink sm:text-4xl lg:text-5xl">
              Business begins
              <br />
              with the right
              <span className="text-brand-dark"> connection.</span>
            </h2>

            <p className="mt-7 text-base leading-relaxed text-ink-soft sm:text-lg">
              Frosinia Global Group L.L.C-FZ facilitates business relationships
              and commercial opportunities by connecting buyers, sellers,
              suppliers, distributors and other business partners. Through a
              relationship-driven and professional brokerage approach, we
              support commercial introductions, opportunity development and
              transaction coordination across relevant markets.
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
              <Image
                src="/home-sec/h4.png"
                alt="Modern international business district"
                fill
                sizes="(max-width: 1024px) 100vw, 55vw"
                className="object-cover"
              />
            </div>

            <div className="relative z-10 mx-4 -mt-16 bg-white p-7 sm:mx-8 sm:-mt-24 sm:p-9 lg:-ml-10 lg:mr-16 lg:-mt-28">
              <h3 className="font-heading text-2xl font-medium leading-snug text-ink sm:text-3xl">
                Independent commercial brokerage
              </h3>

              <p className="mt-4 text-sm leading-relaxed text-muted sm:text-base">
                We focus on understanding the commercial objectives of the
                parties involved, identifying potential counterparties and
                helping create a clear path for business discussions. Our role
                is to facilitate connections and support communication between
                independent parties, while the parties retain responsibility for
                their own commercial, legal and financial decisions.
              </p>

              <div className="mt-6 flex items-center gap-4 border-t border-black/10 pt-5">
                <div className="flex size-11 shrink-0 items-center justify-center text-ink">
                  <FileCheck2 size={30} />
                </div>
                <div>
                  <p className="font-heading text-base font-bold text-ink">
                    Licensed in Meydan Free Zone
                  </p>
                  <p className="text-xs text-muted sm:text-sm">
                    Trade License No. 2652180.01 · Dubai, UAE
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
