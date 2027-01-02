"use client";

import { useState, type FormEvent } from "react";
import { Eyebrow } from "../ui/Eyebrow";
import { Button } from "../ui/Button";
import { SectionDivider } from "../ui/SectionDivider";
import { ScrollReveal } from "../ui/ScrollReveal";

// --------------------------------------------------
// Contact Enquiry Types
// --------------------------------------------------

interface ContactEnquiryData {
  name: string;
  company?: string;
  email: string;
  phone?: string;
  subject: string;
  message: string;
}

interface ContactEnquiryResponse {
  success: boolean;
  message: string;
  errors?: Record<string, string[]>;
}

// --------------------------------------------------
// Submit Contact Enquiry API
// --------------------------------------------------

async function submitContactEnquiry(
  data: ContactEnquiryData,
): Promise<ContactEnquiryResponse> {
  try {
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/contact-form`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(data),
      },
    );

    const result: ContactEnquiryResponse = await response.json();

    return result;
  } catch (error) {
    console.error("Failed to submit contact enquiry:", error);

    return {
      success: false,
      message: "Unable to submit your enquiry. Please try again later.",
    };
  }
}

// --------------------------------------------------
// Contact Form Component
// --------------------------------------------------

export function ContactFormSection() {
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");

  // Handle Form Submission
  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (isSubmitting) return;

    setIsSubmitting(true);
    setError("");

    const form = e.currentTarget;
    const formData = new FormData(form);

    const data: ContactEnquiryData = {
      name: String(formData.get("name") || "").trim(),
      company: String(formData.get("company") || "").trim(),
      email: String(formData.get("email") || "").trim(),
      phone: String(formData.get("phone") || "").trim(),
      subject: "Website Contact Enquiry",
      message: String(formData.get("message") || "").trim(),
    };

    try {
      const result = await submitContactEnquiry(data);

      if (result.success) {
        setSubmitted(true);
        form.reset();
      } else {
        setError(result.message);
      }
    } catch (error) {
      console.error("Contact form submission error:", error);
      setError("Unable to submit your enquiry. Please try again later.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="relative overflow-hidden bg-surface py-14 pb-20 sm:py-20 sm:pb-28 lg:py-28 lg:pb-36">
      <div className="container-main mx-auto max-w-screen-2xl px-5 sm:px-8 xl:px-16">
        <div className="grid items-start gap-8 sm:gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
          {/* Section Introduction */}
          <ScrollReveal className="lg:sticky lg:top-28">
            <Eyebrow>Send an Enquiry</Eyebrow>

            <h2 className="mt-4 font-heading text-2xl font-medium leading-tight tracking-tight text-ink sm:mt-5 sm:text-4xl sm:leading-[1.08] lg:text-5xl">
              Tell us about your{" "}
              <span className="text-brand-dark">commercial goals.</span>
            </h2>

            <p className="mt-4 max-w-md text-sm leading-7 text-muted sm:mt-6 sm:text-base sm:leading-relaxed lg:text-lg">
              Share your requirements and our team will respond to coordinate an
              initial discussion.
            </p>
          </ScrollReveal>

          {/* Contact Form */}
          <ScrollReveal
            delay={0.08}
            className="min-w-0 bg-white p-5 sm:p-8 lg:p-10"
          >
            {submitted ? (
              <div className="py-6 sm:py-8">
                <Eyebrow>Enquiry Received</Eyebrow>

                <h3 className="mt-4 font-heading text-xl font-medium leading-tight text-ink sm:text-3xl">
                  Thank you for reaching out.
                </h3>

                <p className="mt-4 text-sm leading-7 text-muted sm:text-base sm:leading-relaxed">
                  Your enquiry has been submitted successfully. Our team will
                  respond via email or telephone shortly.
                </p>

                <div className="mt-6 sm:mt-8">
                  <Button
                    type="button"
                    variant="secondary"
                    theme="light"
                    onClick={() => {
                      setSubmitted(false);
                      setError("");
                    }}
                  >
                    Send Another Enquiry
                  </Button>
                </div>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="grid min-w-0 grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6"
              >
                {/* Full Name */}
                <div className="min-w-0">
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
                    maxLength={255}
                    autoComplete="name"
                    placeholder="Your name"
                    className="mt-2 min-h-12 w-full min-w-0 border border-black/15 bg-surface px-4 py-3 text-base text-ink outline-none transition placeholder:text-muted/70 focus:border-brand-dark focus:ring-1 focus:ring-brand-dark"
                  />
                </div>

                {/* Company Name */}
                <div className="min-w-0">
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
                    maxLength={255}
                    autoComplete="organization"
                    placeholder="Company or organization"
                    className="mt-2 min-h-12 w-full min-w-0 border border-black/15 bg-surface px-4 py-3 text-base text-ink outline-none transition placeholder:text-muted/70 focus:border-brand-dark focus:ring-1 focus:ring-brand-dark"
                  />
                </div>

                {/* Email */}
                <div className="min-w-0">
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
                    maxLength={255}
                    autoComplete="email"
                    placeholder="you@company.com"
                    className="mt-2 min-h-12 w-full min-w-0 border border-black/15 bg-surface px-4 py-3 text-base text-ink outline-none transition placeholder:text-muted/70 focus:border-brand-dark focus:ring-1 focus:ring-brand-dark"
                  />
                </div>

                {/* Phone */}
                <div className="min-w-0">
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
                    maxLength={30}
                    autoComplete="tel"
                    placeholder="+971 ..."
                    className="mt-2 min-h-12 w-full min-w-0 border border-black/15 bg-surface px-4 py-3 text-base text-ink outline-none transition placeholder:text-muted/70 focus:border-brand-dark focus:ring-1 focus:ring-brand-dark"
                  />
                </div>

                {/* Message */}
                <div className="min-w-0 sm:col-span-2">
                  <label
                    htmlFor="message"
                    className="block text-xs font-bold uppercase tracking-wider text-muted"
                  >
                    Enquiry Details
                  </label>

                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    required
                    maxLength={5000}
                    placeholder="Briefly describe your commercial requirements or counterparty enquiry..."
                    className="mt-2 min-h-32 w-full min-w-0 resize-y border border-black/15 bg-surface px-4 py-3 text-base leading-relaxed text-ink outline-none transition placeholder:text-muted/70 focus:border-brand-dark focus:ring-1 focus:ring-brand-dark"
                  />
                </div>

                {/* Error Message */}
                {error && (
                  <div
                    role="alert"
                    className="border border-red-300 bg-red-50 px-4 py-3 text-sm leading-relaxed text-red-700 sm:col-span-2"
                  >
                    {error}
                  </div>
                )}

                {/* Submit Button */}
                <div className="sm:col-span-2">
                  <div className="w-full sm:w-auto">
                    <Button
                      type="submit"
                      variant="primary"
                      theme="light"
                      disabled={isSubmitting}
                    >
                      {isSubmitting ? "Submitting..." : "Submit Enquiry"}
                    </Button>
                  </div>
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
