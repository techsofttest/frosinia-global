"use client";

import { useState } from "react";
import { ChevronRight } from "lucide-react";
import type { ApproachData } from "@/lib/page";
import { ViewMoreButton } from "../ui/ViewMoreButton";
import { Eyebrow } from "../ui/Eyebrow";
import { ScrollReveal } from "../ui/ScrollReveal";

interface ApproachSectionProps {
  data: ApproachData;
}

export function ApproachSection({ data }: ApproachSectionProps) {
  const [expanded, setExpanded] = useState(false);
  const [activeStep, setActiveStep] = useState(0);

  const steps = data.steps ?? [];

  return (
    <section id="approach" className="relative bg-surface pt-20 sm:pt-24">
      <div className="grid items-stretch lg:grid-cols-2">
        <ScrollReveal className="px-5 py-12 sm:px-8 sm:py-16 lg:px-16 lg:py-24 xl:px-20">
          <Eyebrow>Our Approach</Eyebrow>

          <h2 className="mt-7 font-heading text-3xl font-medium leading-[1.08] tracking-tight sm:text-4xl lg:text-5xl">
            {data.heading}
            <span className="text-brand-dark"> {data.highlight_title}</span>
          </h2>

          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted sm:text-xl">
            {data.description}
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
          className="relative min-h-[320px] overflow-hidden sm:min-h-[380px] lg:min-h-[460px]"
        >
          <img
            src={data.image || "/home-sec/h2.png"}
            alt="Structured commercial approach and discussion"
            className="absolute inset-0 h-full w-full object-cover"
          />
        </ScrollReveal>
      </div>

      <div className="container-main mx-auto max-w-screen-2xl px-5 sm:px-8 xl:px-16">
        {expanded && steps.length > 0 && (
          <>
            <div className="mt-16 grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
              <div className="flex flex-col gap-2">
                {steps.map((step, index) => (
                  <button
                    key={index}
                    type="button"
                    onClick={() => setActiveStep(index)}
                    className={`flex items-center justify-between border-l-4 p-6 text-left transition ${
                      activeStep === index
                        ? "border-brand bg-white shadow-sm"
                        : "border-transparent bg-white/55 hover:bg-white"
                    }`}
                  >
                    <div className="flex items-center gap-5">
                      <span
                        className={`font-heading text-base font-bold ${
                          activeStep === index
                            ? "text-brand-dark"
                            : "text-muted"
                        }`}
                      >
                        {String(index + 1).padStart(2, "0")}
                      </span>

                      <span className="font-heading text-lg font-semibold sm:text-xl">
                        {step.heading}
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
                    Step {String(activeStep + 1).padStart(2, "0")}
                  </span>

                  <h3 className="mt-7 font-heading text-3xl font-medium sm:text-4xl">
                    {steps[activeStep].heading}
                  </h3>

                  <p className="mt-6 text-lg leading-relaxed text-ink-soft sm:text-xl">
                    {steps[activeStep].description}
                  </p>

                  <p className="mt-5 text-base leading-relaxed text-muted">
                    {steps[activeStep].supporting_description}
                  </p>
                </div>

                <div className="mt-12 flex gap-2">
                  {steps.map((step, index) => (
                    <button
                      key={index}
                      type="button"
                      aria-label={`Select step ${String(index + 1).padStart(2, "0")}`}
                      onClick={() => setActiveStep(index)}
                      className={`h-1.5 flex-1 transition ${
                        activeStep === index ? "bg-brand" : "bg-black/10"
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>

            {/* Offshore Description */}
            {data.offshore_description && (
              <p className="mt-10 max-w-4xl text-sm leading-relaxed text-muted">
                {data.offshore_description}
              </p>
            )}
          </>
        )}
      </div>
    </section>
  );
}
