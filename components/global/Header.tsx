"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { ArrowUpRight, Menu, Plus, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { navigation } from "./navigation";
import { getContactData } from "@/lib/contact";
import { getServiceData } from "@/lib/service";
import type { ServiceItem } from "@/lib/service";

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [services, setServices] = useState<ServiceItem[]>([]);

  // Contact Information
  const [contactInfo, setContactInfo] = useState({
    business_address: "",
    phone: "",
    email: "",
  });

  // Fetch Contact and Service Information
  useEffect(() => {
    const fetchHeaderData = async () => {
      try {
        const [contactResponse, serviceResponse] = await Promise.all([
          getContactData(),
          getServiceData(),
        ]);

        if (contactResponse?.status && contactResponse.data?.contact) {
          setContactInfo({
            business_address:
              contactResponse.data.contact.business_address || "",
            phone: contactResponse.data.contact.phone || "",
            email: contactResponse.data.contact.email || "",
          });
        }

        if (serviceResponse?.status && serviceResponse.data?.services) {
          setServices(serviceResponse.data.services);
        }
      } catch (error) {
        console.error("Failed to fetch header data:", error);
      }
    };

    fetchHeaderData();
  }, []);

  // Generate Service Section ID
  const getServiceSlug = (title: string) =>
    title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "");

  return (
    <header className="sticky top-0 z-50 bg-white shadow-sm">
      {/* Top Contact Bar */}
      <div className="border-b border-white/10 bg-ink text-white/90">
        <div className="mx-auto flex max-w-screen-2xl items-center justify-between px-5 py-3 text-sm sm:px-8 xl:px-16">
          {/* Business Address */}
          <p className="hidden sm:block">
            {contactInfo.business_address.split("\n").filter(Boolean).pop()}
          </p>

          {/* Email and Phone */}
          <div className="ml-auto flex items-center gap-5">
            {contactInfo.email && (
              <a
                href={`mailto:${contactInfo.email}`}
                className="transition hover:text-brand"
              >
                {contactInfo.email}
              </a>
            )}

            {contactInfo.phone && (
              <>
                <span className="hidden text-white/25 sm:block">|</span>

                <a
                  href={`tel:${contactInfo.phone.replace(/[^+\d]/g, "")}`}
                  className="hidden transition hover:text-brand sm:block"
                >
                  {contactInfo.phone}
                </a>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Main Header */}
      <div className="mx-auto flex max-w-screen-2xl items-center justify-between px-5 py-4 sm:px-8 xl:px-16">
        {/* Logo */}
        <a
          href="/"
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

        {/* Desktop Navigation */}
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
                      {services.map((service) => (
                        <a
                          key={service.id}
                          href={`/services#${getServiceSlug(service.title)}`}
                          onClick={() => setServicesOpen(false)}
                          className="block px-4 py-2.5 text-sm font-medium text-ink-soft transition hover:bg-surface hover:text-brand-dark"
                        >
                          {service.title}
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
            ),
          )}
        </nav>

        {/* Mobile Menu Button */}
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

      {/* Mobile Navigation */}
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

              {/* Mobile Services */}
              <div className="border-b border-black/5">
                <button
                  type="button"
                  onClick={() => setServicesOpen((prev) => !prev)}
                  className="flex w-full items-center justify-between py-4 text-base font-semibold text-ink"
                >
                  Our Services
                  <Plus
                    size={19}
                    className={`transition-transform duration-200 ${
                      servicesOpen ? "rotate-45" : ""
                    }`}
                  />
                </button>

                <AnimatePresence>
                  {servicesOpen && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      className="overflow-hidden"
                    >
                      <div className="grid gap-3 pb-4 pl-4">
                        {services.map((service) => (
                          <a
                            key={service.id}
                            href={`/services#${getServiceSlug(service.title)}`}
                            onClick={() => {
                              setMobileOpen(false);
                              setServicesOpen(false);
                            }}
                            className="text-sm font-medium text-ink-soft transition hover:text-brand-dark"
                          >
                            {service.title}
                          </a>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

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
