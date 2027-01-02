"use client";

import { Globe2, Handshake, Network } from "lucide-react";
import type { PhilosophyData } from "@/lib/page";
import { SectionDivider } from "../ui/SectionDivider";
import { Eyebrow } from "../ui/Eyebrow";
import { ScrollReveal } from "../ui/ScrollReveal";

const icons = [Network, Globe2, Handshake];

interface PositioningSectionProps {
  data: PhilosophyData;
}

export function PositioningSection({ data }: PositioningSectionProps) {
  return (
    <section className="relative overflow-hidden bg-ink py-14 pb-20 text-white sm:py-20 sm:pb-28 lg:py-28 lg:pb-36">
      <div className="container-main mx-auto max-w-screen-2xl px-5 sm:px-8 xl:px-16">
        <div className="grid min-w-0 gap-7 sm:gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-end lg:gap-12">
          <ScrollReveal className="min-w-0">
            <Eyebrow theme="dark">Our Business Philosophy</Eyebrow>

            <h2 className="mt-4 max-w-3xl whitespace-pre-line font-heading text-2xl font-medium leading-[1.12] tracking-tight sm:mt-6 sm:text-3xl sm:leading-[1.08] md:text-4xl lg:mt-7 lg:text-5xl">
              {data.heading}
              {data.highlight_title && (
                <>
                  {" "}
                  <span className="whitespace-pre-line text-brand">
                    {data.highlight_title}
                  </span>
                </>
              )}
            </h2>
          </ScrollReveal>

          <ScrollReveal delay={0.1} className="min-w-0">
            <p className="max-w-xl text-sm leading-7 text-white/90 sm:text-base sm:leading-relaxed lg:text-lg xl:text-xl">
              {data.description}
            </p>
          </ScrollReveal>
        </div>

        <div className="mt-10 grid grid-cols-1 border-t border-white/15 sm:mt-12 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3">
          {data.principles.map((item, index) => {
            const Icon = icons[index % icons.length];

            return (
              <ScrollReveal
                key={item.title}
                delay={index * 0.08}
                className="min-w-0 border-b border-white/15 py-7 sm:px-5 sm:py-8 lg:border-b-0 lg:border-r lg:px-8 lg:py-9 lg:first:pl-0 lg:last:border-r-0"
              >
                <Icon className="text-brand" size={28} strokeWidth={1.5} />

                <h3 className="mt-4 font-heading text-lg font-semibold leading-snug sm:mt-5 sm:text-xl">
                  {item.title}
                </h3>

                <p className="mt-2 max-w-sm text-sm leading-7 text-white/85 sm:mt-3 sm:text-base sm:leading-relaxed">
                  {item.description}
                </p>
              </ScrollReveal>
            );
          })}
        </div>
      </div>

      <SectionDivider fillClass="fill-surface" />
    </section>
  );
}
