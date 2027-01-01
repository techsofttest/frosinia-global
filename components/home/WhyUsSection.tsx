"use client";

import { useState } from "react";
import type { FrosiniaAdvantageData } from "@/lib/page";
import { ViewMoreButton } from "../ui/ViewMoreButton";
import { SectionDivider } from "../ui/SectionDivider";
import { Button } from "../ui/Button";
import { Eyebrow } from "../ui/Eyebrow";
import { ScrollReveal } from "../ui/ScrollReveal";

interface WhyUsSectionProps {
  data: FrosiniaAdvantageData;
}

export function WhyUsSection({ data }: WhyUsSectionProps) {
  const [expanded, setExpanded] = useState(false);

  return (
    <section id="why-us" className="relative bg-surface pb-20 sm:pb-24">
      <div className="grid items-stretch lg:grid-cols-2">
        <ScrollReveal className="relative min-h-[320px] overflow-hidden sm:min-h-[380px] lg:min-h-[460px]">
          <img
            src={data.image || "/home-sec/h3.png"}
            alt="Collaborative commercial partnership"
            className="absolute inset-0 h-full w-full object-cover"
          />
        </ScrollReveal>

        <ScrollReveal
          delay={0.1}
          className="px-5 py-14 sm:px-8 sm:py-20 lg:px-16 lg:py-24 xl:px-20"
        >
          <Eyebrow>The Frosinia Advantage</Eyebrow>

          <h2 className="mt-7 font-heading text-3xl font-medium leading-[1.08] tracking-tight sm:text-4xl lg:text-5xl">
            {data.heading}
            <br />
            <span className="text-brand-dark">{data.highlight_title}</span>
          </h2>

          <p className="mt-8 max-w-xl text-lg leading-relaxed text-muted sm:text-xl">
            {data.description}
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <Button href="#contact" theme="light" variant="primary">
              Start a Conversation
            </Button>

            <ViewMoreButton
              expanded={expanded}
              onClick={() => setExpanded((prev) => !prev)}
              variant="surface"
              size="md"
            />
          </div>
        </ScrollReveal>

        {expanded && (
          <div className="container-main mx-auto mt-16 max-w-screen-2xl border-t border-black/10 px-5 sm:px-8 lg:col-span-2 xl:px-16">
            {data.points.map((item, index) => (
              <div
                key={index}
                className="grid gap-5 border-b border-black/10 py-8 sm:grid-cols-[70px_1fr] sm:py-10"
              >
                <span className="font-heading text-base font-bold text-brand-dark">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <div>
                  <h3 className="font-heading text-2xl font-semibold sm:text-3xl">
                    {item.title}
                  </h3>

                  <p className="mt-3 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <SectionDivider fillClass="fill-brand" />
    </section>
  );
}
