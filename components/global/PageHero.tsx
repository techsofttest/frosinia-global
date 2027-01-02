import { Eyebrow } from "../ui/Eyebrow";
import { SectionDivider } from "../ui/SectionDivider";
import { ScrollReveal } from "../ui/ScrollReveal";

interface PageHeroProps {
  eyebrow: string;
  title: string;
  accent?: string;
  description: string;
  dividerFill?: string;
  imageSrc?: string;
  imageAlt?: string;
}

export function PageHero({
  eyebrow,
  title,
  accent,
  description,
  dividerFill = "fill-white",
  imageSrc,
  imageAlt = "",
}: PageHeroProps) {
  return (
    <section className="relative overflow-hidden bg-ink py-14 pb-24 text-white sm:py-20 sm:pb-28 lg:py-24 lg:pb-32">
      {/* Banner image: hidden on mobile */}
      {imageSrc && (
        <>
          <img
            src={imageSrc}
            alt={imageAlt || eyebrow}
            className="absolute inset-0 hidden h-full w-full object-cover sm:block"
          />

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 hidden bg-gradient-to-r from-ink/95 via-ink/70 to-ink/20 sm:block"
          />
        </>
      )}

      <div className="container-main relative z-10 mx-auto max-w-screen-2xl px-5 sm:px-8 xl:px-16">
        <ScrollReveal className="max-w-3xl">
          <Eyebrow theme="dark">{eyebrow}</Eyebrow>

          <h1 className="mt-4 font-heading text-3xl font-medium leading-[1.12] tracking-tight text-white sm:mt-5 sm:text-5xl lg:text-6xl">
            {title}
            {accent && <span className="text-brand"> {accent}</span>}
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/85 sm:mt-6 sm:text-lg lg:text-xl">
            {description}
          </p>
        </ScrollReveal>
      </div>

      <SectionDivider fillClass={dividerFill} />
    </section>
  );
}
