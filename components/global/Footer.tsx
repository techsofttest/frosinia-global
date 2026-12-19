"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Mail, MapPin, Phone } from "lucide-react";
import { navigation } from "./navigation";
import { ScrollReveal } from "../ui/ScrollReveal";

const serviceNames = [
  "Commercial Brokerage and Business Introductions",
  "Buyer and Seller Coordination",
  "Supplier and Distributor Identification",
  "Commercial Opportunity Sourcing",
  "Negotiation and Transaction Coordination Support",
  "Market and Counterparty Liaison",
  "Ongoing Relationship and Follow-up Support",
  "Offshore Crude Oil Brokerage",
];

export function Footer() {
  const [year, setYear] = useState(2026);

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  return (
    <footer className="bg-ink text-white">
      <div className="container-main mx-auto max-w-screen-2xl px-5 py-16 sm:px-8 sm:py-20 xl:px-16">
        <ScrollReveal className="grid gap-12 lg:grid-cols-[1.1fr_0.7fr_1.1fr_1fr]">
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

          <div>
            <h3 className="font-heading text-lg font-bold">Our Services</h3>
            <div className="mt-6 grid gap-3.5">
              {serviceNames.map((name) => (
                <a
                  key={name}
                  href="#services"
                  className="w-fit text-sm text-white/85 transition hover:text-brand"
                >
                  {name}
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-heading text-lg font-bold">
              Contact Information
            </h3>

            <div className="mt-6 space-y-5">
              <a
                href="mailto:operations@frosiniaglobal.com"
                className="flex items-start gap-3 text-sm leading-relaxed text-white/85 transition hover:text-brand"
              >
                <Mail size={19} className="shrink-0 text-white" />
                operations@frosiniaglobal.com
              </a>
              <a
                href="tel:+971585601617"
                className="flex items-center gap-3 text-sm text-white/85 transition hover:text-brand"
              >
                <Phone size={19} className="text-white" />
                +971 58 560 1617
              </a>
              <div className="flex items-start gap-3 text-sm leading-relaxed text-white/85">
                <MapPin size={19} className="mt-0.5 shrink-0 text-white" />
                <span>
                  Frosinia Global Group L.L.C-FZ
                  <br />
                  RESIDENCE 1072
                  <br />
                  Plot Number - 346-0 AL Muteena , Deira
                  <br />
                  DUBAI – United Arab Emirates
                </span>
              </div>
            </div>
          </div>
        </ScrollReveal>

        <div className="mt-16 flex flex-col justify-between gap-5 border-t border-white/15 pt-8 sm:flex-row sm:items-center">
          <p className="text-sm text-white/80">
            © {year} Frosinia Global Group L.L.C-FZ. All
            rights reserved.
          </p>
          <p className="text-sm text-white/80">
            Trade License No. 2652180.01 | Meydan Free Zone
          </p>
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
