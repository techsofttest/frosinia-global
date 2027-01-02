"use client";

import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import type { ContactDetails } from "@/lib/contact";
import { SectionDivider } from "../ui/SectionDivider";
import { Eyebrow } from "../ui/Eyebrow";
import { Button } from "../ui/Button";
import { ScrollReveal } from "../ui/ScrollReveal";

interface ContactSectionProps {
  contact: ContactDetails | null;
}

export function ContactSection({ contact }: ContactSectionProps) {
  const phoneLink = contact?.phone?.replace(/[^\d+]/g, "");

  return (
    <section className="relative overflow-hidden bg-white py-14 pb-20 sm:py-20 sm:pb-28 lg:py-28 lg:pb-36">
      <div className="container-main mx-auto max-w-screen-2xl px-5 sm:px-8 xl:px-16">
        <div
          id="contact"
          className="grid min-w-0 gap-8 sm:gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-24"
        >
          {/* Left: Contact Introduction */}
          <ScrollReveal className="min-w-0">
            <Eyebrow>Contact Us</Eyebrow>

            <h2 className="mt-4 font-heading text-2xl font-medium leading-[1.12] tracking-tight text-ink sm:mt-6 sm:text-3xl sm:leading-[1.08] md:text-4xl lg:mt-7 lg:text-5xl">
              Let&apos;s discuss your
              <span className="text-brand-dark"> commercial goals.</span>
            </h2>

            <p className="mt-5 max-w-md text-sm leading-7 text-muted sm:mt-6 sm:text-base sm:leading-relaxed lg:mt-7 lg:text-lg">
              Whether you are exploring new commercial connections, seeking
              relevant counterparties or discussing a brokerage enquiry, we
              welcome your message.
            </p>

            <div className="mt-6 sm:mt-8">
              <Button href="/contact" variant="secondary" theme="light">
                Contact Page
              </Button>
            </div>
          </ScrollReveal>

          {/* Right: Dynamic Contact Information Cards */}
          <ScrollReveal
            delay={0.1}
            className="grid min-w-0 grid-cols-1 gap-3 bg-surface p-3 sm:grid-cols-2 sm:gap-4 sm:p-5 lg:gap-6 lg:p-8"
          >
            {/* Email */}
            {contact?.email && (
              <a
                href={`mailto:${contact.email}`}
                className="group flex min-w-0 flex-col bg-white p-5 transition-colors hover:bg-white/80 sm:p-6"
              >
                <Mail
                  size={26}
                  strokeWidth={1.5}
                  className="shrink-0 text-brand-dark sm:size-7"
                />

                <p className="mt-5 text-xs font-bold uppercase tracking-wider text-muted sm:mt-6 sm:text-sm">
                  Email Address
                </p>

                <p className="mt-2 whitespace-nowrap font-heading text-base font-bold leading-snug text-ink group-hover:text-brand-dark sm:text-lg lg:text-xl">
                  {contact.email}
                </p>

                <span className="mt-5 flex items-center gap-2 pt-2 text-sm font-bold text-ink sm:mt-auto sm:pt-6">
                  Send Email
                  <ArrowUpRight size={17} />
                </span>
              </a>
            )}

            {/* Telephone */}
            {contact?.phone && (
              <a
                href={`tel:${phoneLink}`}
                className="group flex min-w-0 flex-col bg-white p-5 transition-colors hover:bg-white/80 sm:p-6"
              >
                <Phone
                  size={26}
                  strokeWidth={1.5}
                  className="shrink-0 text-brand-dark sm:size-7"
                />

                <p className="mt-5 text-xs font-bold uppercase tracking-wider text-muted sm:mt-6 sm:text-sm">
                  Telephone
                </p>

                <p className="mt-2 break-words font-heading text-base font-bold leading-snug text-ink group-hover:text-brand-dark sm:text-lg lg:text-xl">
                  {contact.phone}
                </p>

                <span className="mt-5 flex items-center gap-2 pt-2 text-sm font-bold text-ink sm:mt-auto sm:pt-6">
                  Call our team
                  <ArrowUpRight size={17} />
                </span>
              </a>
            )}

            {/* Registered Business Address */}
            {contact?.business_address && (
              <div className="min-w-0 bg-white p-5 sm:col-span-2 sm:p-6">
                <MapPin
                  size={26}
                  strokeWidth={1.5}
                  className="text-brand-dark sm:size-7"
                />

                <p className="mt-5 text-xs font-bold uppercase tracking-wider text-muted sm:mt-6 sm:text-sm">
                  Registered Business Address
                </p>

                <p className="mt-3 max-w-lg whitespace-pre-line break-words font-heading text-base font-semibold leading-relaxed text-ink sm:text-lg lg:text-xl">
                  {contact.business_address}
                </p>
              </div>
            )}
          </ScrollReveal>
        </div>
      </div>

      <SectionDivider fillClass="fill-ink" />
    </section>
  );
}
