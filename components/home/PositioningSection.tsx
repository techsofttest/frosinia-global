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
    <section className="relative bg-ink py-20 pb-28 text-white sm:py-28 sm:pb-36">
      <div className="container-main mx-auto max-w-screen-2xl px-5 sm:px-8 xl:px-16">
        <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
          <ScrollReveal>
            <Eyebrow theme="dark">Our Business Philosophy</Eyebrow>
            <h2 className="mt-7 max-w-3xl whitespace-pre-line font-heading text-3xl font-medium leading-[1.08] tracking-tight sm:text-4xl lg:text-5xl">
              {data.heading}
              {data.highlight_title && (
                <>
                  {" "}
                  <span className="text-brand whitespace-pre-line">
                    {data.highlight_title}
                  </span>
                </>
              )}
            </h2>
          </ScrollReveal>

          <ScrollReveal delay={0.1}>
            <p className="max-w-xl text-lg leading-relaxed text-white/90 sm:text-xl">
              {data.description}
            </p>
          </ScrollReveal>
        </div>

        <div className="mt-16 grid border-t border-white/15 sm:grid-cols-3">
          {data.principles.map((item, index) => {
            const Icon = icons[index % icons.length];

            return (
              <ScrollReveal
                key={item.title}
                delay={index * 0.08}
                className="border-b border-white/15 py-9 sm:border-b-0 sm:border-r sm:px-8 sm:first:pl-0 sm:last:border-r-0"
              >
                <Icon className="text-brand" size={32} strokeWidth={1.5} />

                <h3 className="mt-6 font-heading text-xl font-semibold">
                  {item.title}
                </h3>

                <p className="mt-3 max-w-sm leading-relaxed text-white/85">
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
