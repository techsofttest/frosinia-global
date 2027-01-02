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
      className={`relative scroll-mt-24 overflow-hidden py-14 pb-20 sm:scroll-mt-28 sm:py-20 sm:pb-28 lg:py-24 lg:pb-32 ${bgClass}`}
    >
      <div className="container-main mx-auto max-w-screen-2xl px-5 sm:px-8 xl:px-16">
        <div className="grid items-center gap-8 sm:gap-10 lg:grid-cols-2 lg:gap-16">
          {/* Service Image */}
          <ScrollReveal className={isEven ? "" : "lg:order-2"}>
            <div className="relative aspect-[4/3] w-full overflow-hidden sm:aspect-[5/4] lg:aspect-auto lg:h-[440px]">
              <img
                src={image}
                alt={title}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
              />
            </div>
          </ScrollReveal>

          {/* Service Content */}
          <ScrollReveal delay={0.08} className={isEven ? "" : "lg:order-1"}>
            <Eyebrow>{`0${index + 1}`}</Eyebrow>

            <h2 className="mt-3 font-heading text-2xl font-medium leading-tight tracking-tight text-ink sm:mt-4 sm:text-3xl sm:leading-[1.08] lg:text-5xl">
              {title}
            </h2>

            <p className="mt-4 text-sm leading-7 text-muted sm:mt-6 sm:text-base sm:leading-relaxed lg:text-lg">
              {description}
            </p>

            <div className="mt-6 sm:mt-8">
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
