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
                  Your enquiry has been submitted successfully. Our team will
                  respond via email or telephone shortly.
                </p>

                <div className="mt-8">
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
                className="grid gap-6 sm:grid-cols-2"
              >
                {/* Full Name */}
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
                    maxLength={255}
                    placeholder="Your name"
                    className="mt-2 w-full border border-black/15 bg-surface px-4 py-3 text-sm text-ink outline-none transition focus:border-brand-dark"
                  />
                </div>

                {/* Company Name */}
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
                    maxLength={255}
                    placeholder="Company or organization"
                    className="mt-2 w-full border border-black/15 bg-surface px-4 py-3 text-sm text-ink outline-none transition focus:border-brand-dark"
                  />
                </div>

                {/* Email */}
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
                    maxLength={255}
                    placeholder="you@company.com"
                    className="mt-2 w-full border border-black/15 bg-surface px-4 py-3 text-sm text-ink outline-none transition focus:border-brand-dark"
                  />
                </div>

                {/* Phone */}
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
                    maxLength={30}
                    placeholder="+971 ..."
                    className="mt-2 w-full border border-black/15 bg-surface px-4 py-3 text-sm text-ink outline-none transition focus:border-brand-dark"
                  />
                </div>

                {/* Message */}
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
                    maxLength={5000}
                    placeholder="Briefly describe your commercial requirements or counterparty enquiry..."
                    className="mt-2 w-full border border-black/15 bg-surface px-4 py-3 text-sm text-ink outline-none transition focus:border-brand-dark"
                  />
                </div>

                {/* Error Message */}
                {error && (
                  <div
                    role="alert"
                    className="sm:col-span-2 border border-red-300 bg-red-50 px-4 py-3 text-sm text-red-700"
                  >
                    {error}
                  </div>
                )}

                {/* Submit Button */}
                <div className="sm:col-span-2">
                  <Button
                    type="submit"
                    variant="primary"
                    theme="light"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? "Submitting..." : "Submit Enquiry"}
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
