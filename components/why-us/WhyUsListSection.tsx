import type { WhyWorkWithUsData } from "@/lib/page";

import { SectionDivider } from "../ui/SectionDivider";
import { ScrollReveal } from "../ui/ScrollReveal";

interface WhyUsListSectionProps {
  data: WhyWorkWithUsData;
}

export function WhyUsListSection({ data }: WhyUsListSectionProps) {
  return (
    <section className="relative bg-surface py-20 pb-28 sm:py-28 sm:pb-36">
      <div className="container-main mx-auto max-w-screen-2xl px-5 sm:px-8 xl:px-16">
        <div className="border-t border-black/10">
          {data.points.map((point, index) => (
            <ScrollReveal
              key={`${index}-${point}`}
              delay={index * 0.05}
              className="grid gap-5 border-b border-black/10 py-8 sm:grid-cols-[90px_1fr] sm:py-10"
            >
              <span className="font-heading text-lg font-bold text-brand-dark">
                {String(index + 1).padStart(2, "0")}
              </span>

              <p className="font-heading text-xl font-medium leading-snug text-ink sm:text-2xl">
                {point}
              </p>
            </ScrollReveal>
          ))}
        </div>
      </div>

      <SectionDivider fillClass="fill-brand" />
    </section>
  );
}
