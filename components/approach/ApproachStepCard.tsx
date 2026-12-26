import type { LucideIcon } from "lucide-react";
import { ScrollReveal } from "../ui/ScrollReveal";

interface ApproachStepCardProps {
  number: string;
  title: string;
  description: string;
  icon: LucideIcon;
  delay?: number;
}

export function ApproachStepCard({
  number,
  title,
  description,
  icon: Icon,
  delay = 0,
}: ApproachStepCardProps) {
  return (
    <ScrollReveal
      delay={delay}
      className="flex h-full flex-col bg-white p-7 sm:p-9"
    >
      <div className="flex items-center justify-between">
        <span className="font-heading text-2xl font-bold text-brand-dark sm:text-3xl">
          {number}
        </span>
        <Icon size={26} strokeWidth={1.6} className="text-ink" />
      </div>

      <h2 className="mt-6 font-heading text-2xl font-medium text-ink sm:text-3xl">
        {title}
      </h2>
      <p className="mt-3 text-base leading-relaxed text-muted sm:text-lg">
        {description}
      </p>
    </ScrollReveal>
  );
}
