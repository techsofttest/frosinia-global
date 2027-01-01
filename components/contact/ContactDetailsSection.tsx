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
    <section className="relative bg-white py-20 pb-28 sm:py-28 sm:pb-36">
      <div className="container-main mx-auto max-w-screen-2xl px-5 sm:px-8 xl:px-16">
        <div className="grid items-stretch gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-12">
          {/* Office Image */}
          <ScrollReveal className="relative aspect-square w-full overflow-hidden">
            <img
              src="/contact/office.jpg"
              alt="Frosinia Global Group Dubai office"
              className="absolute inset-0 h-full w-full object-cover"
            />
          </ScrollReveal>

          {/* Contact Information */}
          <ScrollReveal
            delay={0.08}
            className="grid gap-4 bg-surface p-5 sm:grid-cols-2 sm:p-6"
          >
            {/* Email */}
            <a
              href={contact?.email ? `mailto:${contact.email}` : undefined}
              className="group flex flex-col bg-white p-5 transition hover:bg-white/80"
            >
              <Mail size={22} className="text-brand-dark" />

              <p className="mt-4 text-xs font-bold uppercase tracking-wider text-muted">
                Email Address
              </p>

              <p className="mt-1.5 break-all font-heading text-base font-bold group-hover:text-brand-dark sm:text-lg">
                {isLoading ? "Loading..." : contact?.email || "Not available"}
              </p>

              <span className="mt-auto flex items-center gap-2 pt-4 text-xs font-bold sm:text-sm">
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
              className="group flex flex-col bg-white p-5 transition hover:bg-white/80"
            >
              <Phone size={22} className="text-brand-dark" />

              <p className="mt-4 text-xs font-bold uppercase tracking-wider text-muted">
                Telephone
              </p>

              <p className="mt-1.5 font-heading text-base font-bold group-hover:text-brand-dark sm:text-lg">
                {isLoading ? "Loading..." : contact?.phone || "Not available"}
              </p>

              <span className="mt-auto flex items-center gap-2 pt-4 text-xs font-bold sm:text-sm">
                Call our team <ArrowUpRight size={15} />
              </span>
            </a>

            {/* Business Address */}
            <div className="bg-white p-5">
              <MapPin size={22} className="text-brand-dark" />

              <p className="mt-4 text-xs font-bold uppercase tracking-wider text-muted">
                Registered Business Address
              </p>

              <p className="mt-2 whitespace-pre-line font-heading text-sm font-semibold leading-relaxed sm:text-base">
                {isLoading
                  ? "Loading..."
                  : contact?.business_address || "Not available"}
              </p>
            </div>

            {/* Licensing */}
            <div className="bg-white p-5">
              <FileCheck2 size={22} className="text-brand-dark" />

              <p className="mt-4 text-xs font-bold uppercase tracking-wider text-muted">
                Licensing
              </p>

              <p className="mt-2 font-heading text-sm font-semibold leading-relaxed sm:text-base">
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
