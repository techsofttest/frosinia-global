"use client";

import { useState } from "react";
import Image from "next/image";
import { ChevronRight } from "lucide-react";
import { ViewMoreButton } from "../ui/ViewMoreButton";
import { Eyebrow } from "../ui/Eyebrow";
import { ScrollReveal } from "../ui/ScrollReveal";

const approach = [
  {
    number: "01",
    title: "Understand the Requirement",
    description:
      "We begin by understanding the commercial objective, the type of counterparty sought and the key requirements communicated by the business.",
    detail:
      "Every engagement starts with listening. We seek to understand the nature of the requirement, the intended market and the type of commercial relationship being explored.",
  },
  {
    number: "02",
    title: "Identify Relevant Connections",
    description:
      "We consider potential buyers, sellers, suppliers, distributors or other counterparties whose stated business activities may align with the requirement.",
    detail:
      "We consider the available business information and commercial criteria to identify potentially relevant market participants for independent evaluation.",
  },
  {
    number: "03",
    title: "Facilitate Introductions",
    description:
      "With appropriate agreement, we connect the relevant parties and support the initial exchange of business information.",
    detail:
      "Once the relevant parties agree, we help establish direct communication and facilitate an initial exchange of relevant business information.",
  },
  {
    number: "04",
    title: "Coordinate Discussions",
    description:
      "We may assist with meeting coordination, follow-ups and communication during preliminary discussions.",
    detail:
      "We help maintain a structured communication process, coordinate meetings and support the exchange of preliminary commercial information.",
  },
  {
    number: "05",
    title: "Support the Next Steps",
    description:
      "Interested parties proceed with their own due diligence, negotiations, contracting and transaction decisions.",
    detail:
      "The parties retain full responsibility for evaluating opportunities, conducting due diligence, agreeing contractual terms and making transaction decisions.",
  },
];

export function ApproachSection() {
  const [expanded, setExpanded] = useState(false);
  const [activeStep, setActiveStep] = useState(0);

  return (
    <section id="approach" className="relative bg-surface pt-20 sm:pt-24">
      <div className="grid items-stretch lg:grid-cols-2">
        <ScrollReveal className="px-5 py-12 sm:px-8 sm:py-16 lg:px-16 lg:py-24 xl:px-20">
          <Eyebrow>Our Approach</Eyebrow>
          <h2 className="mt-7 font-heading text-3xl font-medium leading-[1.08] tracking-tight sm:text-4xl lg:text-5xl">
            From understanding
            <br />
            to meaningful
            <span className="text-brand-dark"> connections.</span>
          </h2>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted sm:text-xl">
            A clear, structured process designed to support commercial
            introductions and preliminary discussions.
          </p>
          <div className="mt-6">
            <ViewMoreButton
              expanded={expanded}
              onClick={() => setExpanded((prev) => !prev)}
            />
          </div>
        </ScrollReveal>

        <ScrollReveal
          delay={0.1}
          className="relative min-h-[320px] sm:min-h-[380px] lg:min-h-[460px]"
        >
          <Image
            src="/home-sec/h2.png"
            alt="Structured commercial approach and discussion"
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover"
          />
        </ScrollReveal>
      </div>

      <div className="container-main mx-auto max-w-screen-2xl px-5 sm:px-8 xl:px-16">

        {expanded && (
          <>
            <div className="mt-16 grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
              <div className="flex flex-col gap-2">
                {approach.map((step, index) => (
                  <button
                    key={step.number}
                    type="button"
                    onClick={() => setActiveStep(index)}
                    className={`flex items-center justify-between border-l-4 p-6 text-left transition ${activeStep === index
                      ? "border-brand bg-white shadow-sm"
                      : "border-transparent bg-white/55 hover:bg-white"
                      }`}
                  >
                    <div className="flex items-center gap-5">
                      <span
                        className={`font-heading text-base font-bold ${activeStep === index ? "text-brand-dark" : "text-muted"
                          }`}
                      >
                        {step.number}
                      </span>
                      <span className="font-heading text-lg font-semibold sm:text-xl">
                        {step.title}
                      </span>
                    </div>
                    <ChevronRight
                      size={20}
                      className={
                        activeStep === index ? "text-brand-dark" : "text-muted"
                      }
                    />
                  </button>
                ))}
              </div>

              <div className="flex flex-col justify-between bg-white p-8 sm:p-12 lg:p-14">
                <div>
                  <span className="inline-block bg-brand px-4 py-1.5 font-heading text-sm font-bold text-ink">
                    Step {approach[activeStep].number}
                  </span>
                  <h3 className="mt-7 font-heading text-3xl font-medium sm:text-4xl">
                    {approach[activeStep].title}
                  </h3>
                  <p className="mt-6 text-lg leading-relaxed text-ink-soft sm:text-xl">
                    {approach[activeStep].description}
                  </p>
                  <p className="mt-5 text-base leading-relaxed text-muted">
                    {approach[activeStep].detail}
                  </p>
                </div>

                <div className="mt-12 flex gap-2">
                  {approach.map((step, index) => (
                    <button
                      key={step.number}
                      type="button"
                      aria-label={`Select step ${step.number}`}
                      onClick={() => setActiveStep(index)}
                      className={`h-1.5 flex-1 transition ${activeStep === index ? "bg-brand" : "bg-black/10"
                        }`}
                    />
                  ))}
                </div>
              </div>
            </div>

            <p className="mt-10 max-w-4xl text-sm leading-relaxed text-muted">
              For offshore crude oil enquiries, the same process applies with
              additional counterparty and compliance checks before an
              introduction is made.
            </p>
          </>
        )}
      </div>
    </section>
  );
}
