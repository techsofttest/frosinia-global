import { Eyebrow } from "../ui/Eyebrow";
import { Button } from "../ui/Button";
import { ScrollReveal } from "../ui/ScrollReveal";

export function ApproachOffshoreNote() {
  return (
    <div className="mt-12 w-full bg-white py-8 sm:py-10">
      <ScrollReveal className="container-main mx-auto flex max-w-screen-2xl flex-col justify-between gap-6 px-5 sm:px-8 lg:flex-row lg:items-center xl:px-16">
        <div>
          <Eyebrow>Offshore Crude Oil Enquiries</Eyebrow>
          <p className="mt-3 max-w-3xl text-base leading-relaxed text-ink-soft sm:text-lg">
            For offshore crude oil enquiries, we apply the same approach, with
            additional counterparty and compliance checks before any
            introduction is made.
          </p>
        </div>
        <div className="shrink-0">
          <Button href="/contact" variant="primary" theme="light">
            Discuss an Enquiry
          </Button>
        </div>
      </ScrollReveal>
    </div>
  );
}
