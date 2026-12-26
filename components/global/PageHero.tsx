import Image from "next/image";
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
    <section className="relative overflow-hidden bg-ink py-20 pb-28 text-white sm:py-24 sm:pb-32">
      {imageSrc && (
        <>
          <Image
            src={imageSrc}
            alt={imageAlt || eyebrow}
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-r from-ink/95 via-ink/70 to-ink/20"
          />
        </>
      )}
      <div className="container-main relative z-10 mx-auto max-w-screen-2xl px-5 sm:px-8 xl:px-16">
        <ScrollReveal className="max-w-3xl">
          <Eyebrow theme="dark">{eyebrow}</Eyebrow>
          <h1 className="mt-5 font-heading text-4xl font-medium leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-6xl">
            {title}
            {accent && <span className="text-brand"> {accent}</span>}
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/85 sm:text-xl">
            {description}
          </p>
        </ScrollReveal>
      </div>
      <SectionDivider fillClass={dividerFill} />
    </section>
  );
}
