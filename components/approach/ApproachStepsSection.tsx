import {
  ArrowUpRight,
  Compass,
  Handshake,
  MessagesSquare,
  Search,
} from "lucide-react";

import type { OurApproachData } from "@/lib/page";

import { SectionDivider } from "../ui/SectionDivider";
import { ApproachStepCard } from "./ApproachStepCard";
import { ApproachOffshoreNote } from "./ApproachOffshoreNote";

interface ApproachStepsSectionProps {
  data: OurApproachData;
}

const stepIcons = [Compass, Search, Handshake, MessagesSquare, ArrowUpRight];

export function ApproachStepsSection({ data }: ApproachStepsSectionProps) {
  return (
    <section className="relative bg-surface py-20 pb-32 sm:py-28 sm:pb-40">
      <div className="container-main mx-auto max-w-screen-2xl px-5 sm:px-8 xl:px-16">
        <div className="grid gap-6 md:grid-cols-2 lg:gap-8">
          {data.steps.map((step, index) => {
            const Icon = stepIcons[index] || ArrowUpRight;

            return (
              <ApproachStepCard
                key={`${step.heading}-${index}`}
                number={String(index + 1).padStart(2, "0")}
                title={step.heading}
                description={step.description}
                icon={Icon}
                delay={(index % 2) * 0.06}
              />
            );
          })}
        </div>
      </div>

      <ApproachOffshoreNote description={data.offshore_description} />

      <SectionDivider fillClass="fill-ink" />
    </section>
  );
}
