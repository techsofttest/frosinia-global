"use client";

import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { SectionDivider } from "../ui/SectionDivider";
import { Eyebrow } from "../ui/Eyebrow";
import { Button } from "../ui/Button";
import { ScrollReveal } from "../ui/ScrollReveal";

export function ContactSection() {
  return (
    <section className="relative bg-white py-20 pb-28 sm:py-28 sm:pb-36">
      <div className="container-main mx-auto max-w-screen-2xl px-5 sm:px-8 xl:px-16">
        <div
          id="contact"
          className="grid gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-24"
        >
          <ScrollReveal>
            <Eyebrow>Contact Us</Eyebrow>
            <h2 className="mt-7 font-heading text-3xl font-medium leading-[1.08] tracking-tight sm:text-4xl lg:text-5xl">
              Let&apos;s discuss your
              <span className="text-brand-dark"> commercial goals.</span>
            </h2>

            <p className="mt-7 max-w-md text-lg leading-relaxed text-muted">
              Whether you are exploring new commercial connections, seeking
              relevant counterparties or discussing a brokerage enquiry, we
              welcome your message.
            </p>

            <div className="mt-8">
              <Button href="/contact" variant="secondary" theme="light">
                Contact Page
              </Button>
            </div>
          </ScrollReveal>

          <ScrollReveal
            delay={0.1}
            className="grid gap-6 bg-surface p-6 sm:grid-cols-2 sm:p-8"
          >
            <a
              href="mailto:operations@frosiniaglobal.com"
              className="group flex flex-col bg-white p-6 transition hover:bg-white/80"
            >
              <Mail size={28} className="text-brand-dark" />
              <p className="mt-6 text-sm font-bold uppercase tracking-wider text-muted">
                Email Address
              </p>
              <p className="mt-2 break-all font-heading text-lg font-bold group-hover:text-brand-dark sm:text-xl">
                operations@frosiniaglobal.com
              </p>
              <span className="mt-auto flex items-center gap-2 pt-5 text-sm font-bold">
                Send Email <ArrowUpRight size={17} />
              </span>
            </a>

            <a
              href="tel:+971585601617"
              className="group flex flex-col bg-white p-6 transition hover:bg-white/80"
            >
              <Phone size={28} className="text-brand-dark" />
              <p className="mt-6 text-sm font-bold uppercase tracking-wider text-muted">
                Telephone
              </p>
              <p className="mt-2 font-heading text-lg font-bold group-hover:text-brand-dark sm:text-xl">
                +971 58 560 1617
              </p>
              <span className="mt-auto flex items-center gap-2 pt-5 text-sm font-bold">
                Call our team <ArrowUpRight size={17} />
              </span>
            </a>

            <div className="bg-white p-6 sm:col-span-2">
              <MapPin size={28} className="text-brand-dark" />
              <p className="mt-6 text-sm font-bold uppercase tracking-wider text-muted">
                Registered Business Address
              </p>
              <p className="mt-3 max-w-lg font-heading text-xl font-semibold leading-relaxed">
                Frosinia Global Group L.L.C-FZ
                <br />
                RESIDENCE 1072
                <br />
                Plot Number - 346-0 AL Muteena , Deira
                <br />
                DUBAI – United Arab Emirates
              </p>
            </div>
          </ScrollReveal>
        </div>
      </div>
      <SectionDivider fillClass="fill-ink" />
    </section>
  );
}
