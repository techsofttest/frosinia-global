"use client";

import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { SectionDivider } from "../ui/SectionDivider";
import { Eyebrow } from "../ui/Eyebrow";
import { ScrollReveal } from "../ui/ScrollReveal";

const services = [
  {
    title: "Commercial Brokerage and Business Introductions",
    image: "/service-sec/Commercial Brokerage and Business Introductions.png",
  },
  {
    title: "Buyer and Seller Coordination",
    image: "/service-sec/Buyer and Seller Coordination.png",
  },
  {
    title: "Supplier and Distributor Identification",
    image: "/service-sec/Supplier and Distributor Identification.png",
  },
  {
    title: "Commercial Opportunity Sourcing",
    image: "/service-sec/Commercial Opportunity Sourcing.png",
  },
  {
    title: "Negotiation and Transaction Coordination Support",
    image: "/service-sec/Negotiation and Transaction Coordination Support.png",
  },
  {
    title: "Market and Counterparty Liaison",
    image: "/service-sec/Market and Counterparty Liaison.png",
  },
  {
    title: "Ongoing Relationship and Follow-up Support",
    image: "/service-sec/Ongoing Relationship and Follow-up Support.png",
  },
  {
    title: "Offshore Crude Oil Brokerage",
    image: "/service-sec/Offshore Crude Oil Brokerage.png",
  },
];

export function ServicesSection() {
  return (
    <section
      id="services"
      className="relative bg-surface py-24 pb-32 sm:py-32 sm:pb-40"
    >
      <div className="container-main mx-auto max-w-screen-2xl px-5 sm:px-8 xl:px-16">
        <ScrollReveal className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div>
            <Eyebrow>Our Services</Eyebrow>
            <h2 className="mt-7 max-w-3xl font-heading text-3xl font-medium leading-[1.08] tracking-tight sm:text-4xl lg:text-5xl">
              Connecting requirements
              <br />
              <span className="text-brand-dark">with opportunities.</span>
            </h2>
          </div>
          <p className="max-w-lg text-lg leading-relaxed text-muted sm:text-xl">
            A relationship-driven approach to commercial introductions,
            coordination and opportunity sourcing.
          </p>
        </ScrollReveal>

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:gap-8 xl:grid-cols-4">
          {services.map((service, index) => (
            <ScrollReveal key={service.title} delay={(index % 4) * 0.06}>
              <article className="group flex flex-col">
              <div className="relative h-72 w-full overflow-hidden sm:h-80">
                <Image
                  src={service.image}
                  alt={service.title}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 25vw"
                  className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                />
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
