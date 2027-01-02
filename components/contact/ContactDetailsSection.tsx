"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, FileCheck2, Mail, MapPin, Phone } from "lucide-react";
import { SectionDivider } from "../ui/SectionDivider";
import { ScrollReveal } from "../ui/ScrollReveal";
import { getContactData } from "@/lib/contact";
import type { ContactDetails } from "@/lib/contact";

export function ContactDetailsSection() {
  const [contact, setContact] = useState<ContactDetails | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchContact = async () => {
      try {
        const response = await getContactData();

        if (response?.status && response.data?.contact) {
          setContact(response.data.contact);
        }
      } catch (error) {
        console.error("Failed to fetch contact details:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchContact();
  }, []);

  return (
    <section className="relative overflow-hidden bg-white py-14 pb-20 sm:py-20 sm:pb-28 lg:py-28 lg:pb-36">
      <div className="container-main mx-auto max-w-screen-2xl px-5 sm:px-8 xl:px-16">
        <div className="grid items-stretch gap-6 sm:gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-12">
          {/* Office Image */}
          <ScrollReveal className="relative aspect-[4/3] w-full overflow-hidden sm:aspect-[5/4] lg:aspect-auto lg:min-h-full">
            <img
              src="/contact/office.jpg"
              alt="Frosinia Global Group Dubai office"
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover"
            />
          </ScrollReveal>

          {/* Contact Information */}
          <ScrollReveal
            delay={0.08}
            className="grid grid-cols-1 gap-3 bg-surface p-3 sm:grid-cols-2 sm:gap-4 sm:p-5 lg:p-6"
          >
            {/* Email */}
            <a
              href={contact?.email ? `mailto:${contact.email}` : undefined}
              aria-label={
                contact?.email ? `Email ${contact.email}` : "Email unavailable"
              }
              className="group flex min-h-[180px] flex-col bg-white p-5 transition hover:bg-white/80 sm:min-h-[200px] sm:p-6"
            >
              <Mail size={22} className="shrink-0 text-brand-dark" />

              <p className="mt-4 text-xs font-bold uppercase tracking-wider text-muted">
                Email Address
              </p>

              <p className="mt-1.5 break-all font-heading text-base font-bold text-ink transition group-hover:text-brand-dark sm:text-lg">
                {isLoading ? "Loading..." : contact?.email || "Not available"}
              </p>

              <span className="mt-auto flex items-center gap-2 pt-5 text-xs font-bold text-ink sm:text-sm">
                Send Email <ArrowUpRight size={15} />
              </span>
            </a>

            {/* Telephone */}
            <a
              href={
                contact?.phone
                  ? `tel:${contact.phone.replace(/[^+\d]/g, "")}`
                  : undefined
              }
              aria-label={
                contact?.phone
                  ? `Call ${contact.phone}`
                  : "Telephone unavailable"
              }
              className="group flex min-h-[180px] flex-col bg-white p-5 transition hover:bg-white/80 sm:min-h-[200px] sm:p-6"
            >
              <Phone size={22} className="shrink-0 text-brand-dark" />

              <p className="mt-4 text-xs font-bold uppercase tracking-wider text-muted">
                Telephone
              </p>

              <p className="mt-1.5 break-words font-heading text-base font-bold text-ink transition group-hover:text-brand-dark sm:text-lg">
                {isLoading ? "Loading..." : contact?.phone || "Not available"}
              </p>

              <span className="mt-auto flex items-center gap-2 pt-5 text-xs font-bold text-ink sm:text-sm">
                Call our team <ArrowUpRight size={15} />
              </span>
            </a>

            {/* Business Address */}
            <div className="min-h-[180px] bg-white p-5 sm:min-h-[200px] sm:p-6">
              <MapPin size={22} className="shrink-0 text-brand-dark" />

              <p className="mt-4 text-xs font-bold uppercase tracking-wider text-muted">
                Registered Business Address
              </p>

              <p className="mt-2 whitespace-pre-line break-words font-heading text-sm font-semibold leading-relaxed text-ink sm:text-base">
                {isLoading
                  ? "Loading..."
                  : contact?.business_address || "Not available"}
              </p>
            </div>

            {/* Licensing */}
            <div className="min-h-[180px] bg-white p-5 sm:min-h-[200px] sm:p-6">
              <FileCheck2 size={22} className="shrink-0 text-brand-dark" />

              <p className="mt-4 text-xs font-bold uppercase tracking-wider text-muted">
                Licensing
              </p>

              <p className="mt-2 whitespace-pre-line break-words font-heading text-sm font-semibold leading-relaxed text-ink sm:text-base">
                {isLoading
                  ? "Loading..."
                  : contact?.licensing || "Not available"}
              </p>
            </div>
          </ScrollReveal>
        </div>
      </div>

      <SectionDivider fillClass="fill-ink" />
    </section>
  );
}
