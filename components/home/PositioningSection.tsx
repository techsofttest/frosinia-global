"use client";

import { Globe2, Handshake, Network } from "lucide-react";
import { SectionDivider } from "../ui/SectionDivider";
import { Eyebrow } from "../ui/Eyebrow";
import { ScrollReveal } from "../ui/ScrollReveal";

const pillars = [
  {
    icon: Network,
    title: "Business Connections",
    desc: "Facilitating relevant relationships between independent businesses.",
  },
  {
    icon: Globe2,
    title: "Market Awareness",
    desc: "Understanding commercial requirements and potential counterparties.",
  },
  {
    icon: Handshake,
    title: "Professional Coordination",
    desc: "Supporting communication and preliminary commercial discussions.",
  },
];

export function PositioningSection() {
  return (
    <section className="relative bg-ink py-20 pb-28 text-white sm:py-28 sm:pb-36">
      <div className="container-main mx-auto max-w-screen-2xl px-5 sm:px-8 xl:px-16">
        <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
          <ScrollReveal>
            <Eyebrow theme="dark">Our Business Philosophy</Eyebrow>
            <h2 className="mt-7 max-w-3xl font-heading text-3xl font-medium leading-[1.08] tracking-tight sm:text-4xl lg:text-5xl">
              Our business.
              <br />
              Our connections.
              <br />
              <span className="text-brand">Your opportunities.</span>
            </h2>
          </ScrollReveal>
          <ScrollReveal delay={0.1}>
            <p className="max-w-xl text-lg leading-relaxed text-white/90 sm:text-xl">
              We understand each party&apos;s commercial objectives, identify
              potential counterparties, and facilitate clear business discussions
              while each party retains full responsibility for its own
              commercial, legal, and financial decisions.
            </p>
          </ScrollReveal>
        </div>

        <div className="mt-16 grid border-t border-white/15 sm:grid-cols-3">
          {pillars.map((item, index) => {
            const Icon = item.icon;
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
                  {item.desc}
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
