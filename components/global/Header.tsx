"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowUpRight, Menu, Plus, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { navigation } from "./navigation";

const serviceNames = [
  {
    name: "Commercial Brokerage and Business Introductions",
    id: "commercial-brokerage-and-business-introductions",
  },
  {
    name: "Buyer and Seller Coordination",
    id: "buyer-and-seller-coordination",
  },
  {
    name: "Supplier and Distributor Identification",
    id: "supplier-and-distributor-identification",
  },
  {
    name: "Commercial Opportunity Sourcing",
    id: "commercial-opportunity-sourcing",
  },
  {
    name: "Negotiation and Transaction Coordination Support",
    id: "negotiation-and-transaction-coordination-support",
  },
  {
    name: "Market and Counterparty Liaison",
    id: "market-and-counterparty-liaison",
  },
  {
    name: "Ongoing Relationship and Follow-up Support",
    id: "ongoing-relationship-and-follow-up-support",
  },
  {
    name: "Offshore Crude Oil Brokerage",
    id: "offshore-crude-oil-brokerage",
  },
];

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white shadow-sm">
      <div className="border-b border-white/10 bg-ink text-white/90">
        <div className="mx-auto flex max-w-screen-2xl items-center justify-between px-5 py-3 text-sm sm:px-8 xl:px-16">
          <p className="hidden sm:block">Dubai, United Arab Emirates</p>
          <div className="ml-auto flex items-center gap-5">
            <a
              href="mailto:operations@frosiniaglobal.com"
              className="transition hover:text-brand"
            >
              operations@frosiniaglobal.com
            </a>
            <span className="hidden text-white/25 sm:block">|</span>
            <a
              href="tel:+971585601617"
              className="hidden transition hover:text-brand sm:block"
            >
              +971 58 560 1617
            </a>
          </div>
        </div>
      </div>

      <div className="mx-auto flex max-w-screen-2xl items-center justify-between px-5 py-4 sm:px-8 xl:px-16">
        <a
          href="#home"
          aria-label="Frosinia Global Group home"
          className="relative flex items-center"
        >
          <Image
            src="/logo/logo.png"
            alt="Frosinia Global Group"
            width={210}
            height={75}
            priority
            className="h-14 w-auto object-contain sm:h-12"
          />
        </a>

        <nav className="ml-auto hidden items-center gap-4 lg:flex xl:gap-6">
          {navigation.map((item) =>
            item.label === "Our Services" ? (
              <div
                key={item.label}
                className="relative"
                onMouseEnter={() => setServicesOpen(true)}
                onMouseLeave={() => setServicesOpen(false)}
              >
                <a
                  href="/services"
                  onClick={(e) => {
                    e.preventDefault();
                    setServicesOpen((prev) => !prev);
                  }}
                  className="nav-link inline-flex items-center gap-1.5 whitespace-nowrap text-xs font-semibold text-ink-soft xl:text-sm"
                >
                  <span>{item.label}</span>
                  <Plus
                    size={15}
                    className={`transition-transform duration-200 ${
                      servicesOpen ? "rotate-45" : ""
                    }`}
                  />
                </a>

                {servicesOpen && (
                  <div className="absolute left-0 top-full z-50 w-80 pt-3">
                    <div className="border border-black/10 bg-white py-2 shadow-xl">
                      {serviceNames.map((service) => (
                        <a
                          key={service.id}
                          href={`/services#${service.id}`}
                          onClick={() => setServicesOpen(false)}
                          className="block px-4 py-2.5 text-sm font-medium text-ink-soft transition hover:bg-surface hover:text-brand-dark"
                        >
                          {service.name}
                        </a>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <a
                key={item.label}
                href={item.href}
                className="nav-link inline-flex items-center gap-1.5 whitespace-nowrap text-xs font-semibold text-ink-soft xl:text-sm"
              >
                <span>{item.label}</span>
                {item.href === "#contact" && <ArrowUpRight size={18} />}
              </a>
            )
          )}
        </nav>

        <button
          type="button"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
          className="flex size-11 items-center justify-center bg-surface text-ink lg:hidden"
        >
          {mobileOpen ? <X size={23} /> : <Menu size={23} />}
        </button>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="absolute left-0 right-0 top-full overflow-hidden border-t border-black/5 bg-white shadow-xl lg:hidden"
          >
            <nav className="mobile-menu flex flex-col px-6 py-5">
              {navigation.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center justify-between border-b border-black/5 py-4 text-base font-semibold text-ink"
                >
                  <span>{item.label}</span>
                  <ArrowUpRight size={19} className="text-ink" />
                </a>
              ))}
              <a
                href="#contact"
                onClick={() => setMobileOpen(false)}
                className="mt-5 flex items-center justify-between bg-brand px-5 py-4 font-bold text-ink"
              >
                Discuss an Opportunity
                <ArrowUpRight size={18} />
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
