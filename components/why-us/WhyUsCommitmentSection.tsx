import { ShieldCheck } from "lucide-react";
import { Eyebrow } from "../ui/Eyebrow";
import { Button } from "../ui/Button";
import { SectionDivider } from "../ui/SectionDivider";
import { ScrollReveal } from "../ui/ScrollReveal";

export function WhyUsCommitmentSection() {
  return (
    <section className="relative bg-brand py-20 pb-28 sm:py-24 sm:pb-32">
      <div className="container-main mx-auto max-w-screen-2xl px-5 sm:px-8 xl:px-16">
        <div className="grid gap-12 lg:grid-cols-[1fr_0.85fr] lg:items-center">
          <ScrollReveal>
            <Eyebrow className="!text-ink">Our Commitment</Eyebrow>
            <h2 className="mt-6 font-heading text-3xl font-medium leading-[1.08] tracking-tight text-ink sm:text-4xl lg:text-5xl">
              Creating value through responsible commercial connections.
            </h2>
            <div className="mt-8">
              <Button href="/contact" variant="secondary" theme="light">
                Start a Conversation
              </Button>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.1}>
            <p className="text-lg leading-relaxed text-ink sm:text-xl">
              We aim to create value by helping businesses access relevant
              commercial connections and explore opportunities through a
              professional brokerage process. We place importance on clear
              communication, responsible conduct and respect for the independent
              commercial decisions of all parties.
            </p>
            <div className="mt-8 flex items-center gap-4 border-t border-ink/20 pt-6">
              <ShieldCheck size={28} />
              <span className="font-heading text-base font-bold text-ink sm:text-lg">
                Professional. Responsible. Relationship-driven.
              </span>
            </div>
          </ScrollReveal>
        </div>
      </div>
      <SectionDivider fillClass="fill-ink" />
    </section>
  );
}
