"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Mail, MapPin, Phone } from "lucide-react";
import { navigation } from "./navigation";
import { ScrollReveal } from "../ui/ScrollReveal";
import { getContactData } from "@/lib/contact";
import type { ContactDetails } from "@/lib/contact";
import { getServiceData } from "@/lib/service";
import type { ServiceItem } from "@/lib/service";

export function Footer() {
  const [year, setYear] = useState(2026);
  const [contact, setContact] = useState<ContactDetails | null>(null);
  const [services, setServices] = useState<ServiceItem[]>([]);

  useEffect(() => {
    setYear(new Date().getFullYear());

    const fetchData = async () => {
      try {
        const [contactResponse, serviceResponse] = await Promise.all([
          getContactData(),
          getServiceData(),
        ]);

        if (contactResponse?.status && contactResponse.data?.contact) {
          setContact(contactResponse.data.contact);
        }

        if (serviceResponse?.status && serviceResponse.data?.services) {
          setServices(serviceResponse.data.services);
        }
      } catch (error) {
        console.error("Failed to fetch footer data:", error);
      }
    };

    fetchData();
  }, []);

  return (
    <footer className="bg-ink text-white">
      <div className="container-main mx-auto max-w-screen-2xl px-5 py-16 sm:px-8 sm:py-20 xl:px-16">
        <ScrollReveal className="grid gap-12 lg:grid-cols-[1.1fr_0.7fr_1.1fr_1fr]">
          {/* Company Information */}
          <div>
            <Image
              src="/logo/logo-white.png"
              alt="Frosinia Global Group"
              width={220}
              height={80}
              className="h-16 w-auto object-contain"
            />

            <p className="mt-7 max-w-sm text-base leading-relaxed text-white/85">
              Connecting global markets through commercial brokerage,
              professional introductions and relationship-driven coordination.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="font-heading text-lg font-bold">Explore</h3>

            <div className="mt-6 grid gap-3.5">
              {navigation.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  className="w-fit text-sm text-white/85 transition hover:text-brand"
                >
                  {item.label}
                </a>
              ))}
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-heading text-lg font-bold">Our Services</h3>

            <div className="mt-6 grid gap-3.5">
              {services.map((service) => {
                const slug = service.title
                  .toLowerCase()
                  .replace(/[^a-z0-9]+/g, "-")
                  .replace(/^-|-$/g, "");

                return (
                  <a
                    key={service.id}
                    href={`/services#${slug}`}
                    className="w-fit text-sm text-white/85 transition hover:text-brand"
                  >
                    {service.title}
                  </a>
                );
              })}
            </div>
          </div>

          {/* Contact Information */}
          <div>
            <h3 className="font-heading text-lg font-bold">
              Contact Information
            </h3>

            <div className="mt-6 space-y-5">
              {/* Email */}
              {contact?.email && (
                <a
                  href={`mailto:${contact.email}`}
                  className="flex items-start gap-3 text-sm leading-relaxed text-white/85 transition hover:text-brand"
                >
                  <Mail size={19} className="shrink-0 text-white" />
                  {contact.email}
                </a>
              )}

              {/* Phone */}
              {contact?.phone && (
                <a
                  href={`tel:${contact.phone.replace(/[^+\d]/g, "")}`}
                  className="flex items-center gap-3 text-sm text-white/85 transition hover:text-brand"
                >
                  <Phone size={19} className="shrink-0 text-white" />
                  {contact.phone}
                </a>
              )}

              {/* Business Address */}
              {contact?.business_address && (
                <div className="flex items-start gap-3 text-sm leading-relaxed text-white/85">
                  <MapPin size={19} className="mt-0.5 shrink-0 text-white" />

                  <span>{contact.business_address}</span>
                </div>
              )}
            </div>
          </div>
        </ScrollReveal>

        {/* Footer Bottom */}
        <div className="mt-16 flex flex-col justify-between gap-5 border-t border-white/15 pt-8 sm:flex-row sm:items-center">
          <p className="text-sm text-white/80">
            © {year} Frosinia Global Group L.L.C-FZ. All rights reserved.
          </p>

          {/* Licensing */}
          {contact?.licensing && (
            <p className="text-sm text-white/80">{contact.licensing}</p>
          )}

          <a
            href="https://www.techsoftweb.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-normal text-white/80 transition-colors hover:text-brand hover:underline underline-offset-4"
          >
            Web Design Company Techsoft
          </a>
        </div>
      </div>
    </footer>
  );
}
