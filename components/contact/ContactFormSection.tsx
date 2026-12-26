"use client";

import { useState, type FormEvent } from "react";
import { Eyebrow } from "../ui/Eyebrow";
import { Button } from "../ui/Button";
import { SectionDivider } from "../ui/SectionDivider";
import { ScrollReveal } from "../ui/ScrollReveal";

export function ContactFormSection() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section className="relative bg-surface py-20 pb-28 sm:py-28 sm:pb-36">
      <div className="container-main mx-auto max-w-screen-2xl px-5 sm:px-8 xl:px-16">
        <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
          <ScrollReveal>
            <Eyebrow>Send an Enquiry</Eyebrow>
            <h2 className="mt-5 font-heading text-3xl font-medium leading-[1.08] tracking-tight text-ink sm:text-4xl lg:text-5xl">
              Tell us about your{" "}
              <span className="text-brand-dark">commercial goals.</span>
            </h2>
            <p className="mt-6 max-w-md text-base leading-relaxed text-muted sm:text-lg">
              Share your requirements and our team will respond to coordinate an
              initial discussion.
            </p>
          </ScrollReveal>

          <ScrollReveal delay={0.08} className="bg-white p-7 sm:p-10">
            {submitted ? (
              <div className="py-8">
                <Eyebrow>Enquiry Received</Eyebrow>
                <h3 className="mt-4 font-heading text-2xl font-medium text-ink sm:text-3xl">
                  Thank you for reaching out.
                </h3>
                <p className="mt-4 text-base leading-relaxed text-muted">
                  We have received your message and will respond via email or
                  telephone shortly.
                </p>
                <div className="mt-8">
                  <Button
                    type="button"
                    variant="secondary"
                    theme="light"
                    onClick={() => setSubmitted(false)}
                  >
                    Send Another Enquiry
                  </Button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="grid gap-6 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="name"
                    className="block text-xs font-bold uppercase tracking-wider text-muted"
                  >
                    Full Name
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    placeholder="Your name"
                    className="mt-2 w-full border border-black/15 bg-surface px-4 py-3 text-sm text-ink outline-none transition focus:border-brand-dark"
                  />
                </div>

                <div>
                  <label
                    htmlFor="company"
                    className="block text-xs font-bold uppercase tracking-wider text-muted"
                  >
                    Company Name
                  </label>
                  <input
                    id="company"
                    name="company"
                    type="text"
                    placeholder="Company or organization"
                    className="mt-2 w-full border border-black/15 bg-surface px-4 py-3 text-sm text-ink outline-none transition focus:border-brand-dark"
                  />
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="block text-xs font-bold uppercase tracking-wider text-muted"
                  >
                    Email Address
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    placeholder="you@company.com"
                    className="mt-2 w-full border border-black/15 bg-surface px-4 py-3 text-sm text-ink outline-none transition focus:border-brand-dark"
                  />
                </div>

                <div>
                  <label
                    htmlFor="phone"
                    className="block text-xs font-bold uppercase tracking-wider text-muted"
                  >
                    Telephone
                  </label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    placeholder="+971 ..."
                    className="mt-2 w-full border border-black/15 bg-surface px-4 py-3 text-sm text-ink outline-none transition focus:border-brand-dark"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label
                    htmlFor="message"
                    className="block text-xs font-bold uppercase tracking-wider text-muted"
                  >
                    Enquiry Details
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    required
                    placeholder="Briefly describe your commercial requirements or counterparty enquiry..."
                    className="mt-2 w-full border border-black/15 bg-surface px-4 py-3 text-sm text-ink outline-none transition focus:border-brand-dark"
                  />
                </div>

                <div className="sm:col-span-2">
                  <Button type="submit" variant="primary" theme="light">
                    Submit Enquiry
                  </Button>
                </div>
              </form>
            )}
          </ScrollReveal>
        </div>
      </div>
      <SectionDivider fillClass="fill-white" />
    </section>
  );
}
