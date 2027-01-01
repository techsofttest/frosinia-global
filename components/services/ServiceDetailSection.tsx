import Image from "next/image";
import { Eyebrow } from "../ui/Eyebrow";
import { Button } from "../ui/Button";
import { SectionDivider } from "../ui/SectionDivider";
import { ScrollReveal } from "../ui/ScrollReveal";

interface ServiceDetailSectionProps {
  id: string;
  index: number;
  title: string;
  image: string;
  description: string;
  isLast?: boolean;
}

export function ServiceDetailSection({
  id,
  index,
  title,
  image,
  description,
  isLast = false,
}: ServiceDetailSectionProps) {
  const isEven = index % 2 === 0;
  const bgClass = isEven ? "bg-surface" : "bg-white";
  const dividerFill = isLast
    ? "fill-ink"
    : isEven
      ? "fill-white"
      : "fill-surface";

  return (
    <section
      id={id}
      className={`relative scroll-mt-28 py-20 pb-28 sm:py-24 sm:pb-32 ${bgClass}`}
    >
      <div className="container-main mx-auto max-w-screen-2xl px-5 sm:px-8 xl:px-16">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <ScrollReveal className={isEven ? "" : "lg:order-2"}>
            <div className="relative h-80 w-full overflow-hidden sm:h-96 lg:h-[440px]">
              <img
                src={image}
                alt={title}
                className="h-full w-full object-cover"
              />
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.08} className={isEven ? "" : "lg:order-1"}>
            <Eyebrow>{`0${index + 1}`}</Eyebrow>
            <h2 className="mt-4 font-heading text-3xl font-medium leading-[1.08] tracking-tight text-ink sm:text-4xl lg:text-5xl">
              {title}
            </h2>
            <p className="mt-6 text-base leading-relaxed text-muted sm:text-lg">
              {description}
            </p>
            <div className="mt-8">
              <Button
                href="/contact"
                variant="secondary"
                theme="light"
                size="md"
              >
                Discuss This Service
              </Button>
            </div>
          </ScrollReveal>
        </div>
      </div>
      <SectionDivider fillClass={dividerFill} />
    </section>
  );
}
