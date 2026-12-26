import { SectionDivider } from "../ui/SectionDivider";
import { ScrollReveal } from "../ui/ScrollReveal";

const reasons = [
  {
    number: "01",
    text: "Relationship-focused brokerage built around connecting relevant commercial parties.",
  },
  {
    number: "02",
    text: "A practical approach to understanding business requirements and identifying potential counterparties.",
  },
  {
    number: "03",
    text: "Professional coordination of introductions, enquiries and preliminary discussions.",
  },
  {
    number: "04",
    text: "A focus on clear communication and commercially relevant connections.",
  },
  {
    number: "05",
    text: "Flexible support throughout the initial stages of business engagement.",
  },
];

export function WhyUsListSection() {
  return (
    <section className="relative bg-surface py-20 pb-28 sm:py-28 sm:pb-36">
      <div className="container-main mx-auto max-w-screen-2xl px-5 sm:px-8 xl:px-16">
        <div className="border-t border-black/10">
          {reasons.map((item, index) => (
            <ScrollReveal
              key={item.number}
              delay={index * 0.05}
              className="grid gap-5 border-b border-black/10 py-8 sm:grid-cols-[90px_1fr] sm:py-10"
            >
              <span className="font-heading text-lg font-bold text-brand-dark">
                {item.number}
              </span>
              <p className="font-heading text-xl font-medium leading-snug text-ink sm:text-2xl">
                {item.text}
              </p>
            </ScrollReveal>
          ))}
        </div>
      </div>
      <SectionDivider fillClass="fill-brand" />
    </section>
  );
}
