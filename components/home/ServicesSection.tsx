"use client";

import { ArrowUpRight } from "lucide-react";
import type { ServicesData } from "@/lib/page";
import type { ServiceApiResponse } from "@/lib/service";
import { SectionDivider } from "../ui/SectionDivider";
import { Eyebrow } from "../ui/Eyebrow";
import { ScrollReveal } from "../ui/ScrollReveal";

interface ServicesSectionProps {
  data: ServicesData;
  services: ServiceApiResponse["data"]["services"];
}

export function ServicesSection({ data, services }: ServicesSectionProps) {
  return (
    <section
      id="services"
      className="relative bg-surface py-24 pb-32 sm:py-32 sm:pb-40"
    >
      <div className="container-main mx-auto max-w-screen-2xl px-5 sm:px-8 xl:px-16">
        <ScrollReveal className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div>
            <Eyebrow>Our Services</Eyebrow>

            <h2 className="mt-7 max-w-3xl whitespace-pre-line font-heading text-3xl font-medium leading-[1.08] tracking-tight sm:text-4xl lg:text-5xl">
              {data.heading}
              {data.highlight_title && (
                <>
                  {" "}
                  <span className="text-brand-dark">
                    {data.highlight_title}
                  </span>
                </>
              )}
            </h2>
          </div>

          <p className="max-w-lg text-lg leading-relaxed text-muted sm:text-xl">
            {data.description}
          </p>
        </ScrollReveal>

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:gap-8 xl:grid-cols-4">
          {services.map((service, index) => (
            <ScrollReveal key={service.id} delay={(index % 4) * 0.06}>
              <article className="group flex flex-col">
                <div className="relative h-72 w-full overflow-hidden sm:h-80">
                  {service.image && (
                    <img
                      src={service.image}
                      alt={service.title}
                      className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                    />
                  )}
                </div>

                <div className="flex flex-1 flex-col pt-5">
                  <h3 className="font-heading text-xl font-semibold leading-snug sm:text-2xl">
                    {service.title}
                  </h3>

                  <div className="mt-auto flex justify-end pt-4">
                    <div className="service-arrow flex size-10 items-center justify-center rounded-full bg-white text-ink">
                      <ArrowUpRight size={20} />
                    </div>
                  </div>
                </div>
              </article>
            </ScrollReveal>
          ))}
        </div>
      </div>

      <SectionDivider fillClass="fill-ink" />
    </section>
  );
}
