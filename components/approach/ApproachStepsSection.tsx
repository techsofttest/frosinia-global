import {
  ArrowUpRight,
  Compass,
  Handshake,
  MessagesSquare,
  Search,
} from "lucide-react";
import { SectionDivider } from "../ui/SectionDivider";
import { ApproachStepCard } from "./ApproachStepCard";
import { ApproachOffshoreNote } from "./ApproachOffshoreNote";

const steps = [
  {
    number: "01",
    title: "Understand the Requirement",
    description:
      "We begin by understanding the commercial objective, the type of counterparty sought and the key requirements communicated by the business.",
    icon: Compass,
  },
  {
    number: "02",
    title: "Identify Relevant Connections",
    description:
      "We consider potential buyers, sellers, suppliers, distributors or other counterparties whose stated business activities may align with the requirement.",
    icon: Search,
  },
  {
    number: "03",
    title: "Facilitate Introductions",
    description:
      "With appropriate agreement, we connect the relevant parties and support the initial exchange of business information.",
    icon: Handshake,
  },
  {
    number: "04",
    title: "Coordinate Discussions",
    description:
      "We may assist with meeting coordination, follow-ups and communication during preliminary discussions.",
    icon: MessagesSquare,
  },
  {
    number: "05",
    title: "Support the Next Steps",
    description:
      "Interested parties proceed with their own due diligence, negotiations, contracting and transaction decisions.",
    icon: ArrowUpRight,
  },
];

export function ApproachStepsSection() {
  return (
    <section className="relative bg-surface py-20 pb-32 sm:py-28 sm:pb-40">
      <div className="container-main mx-auto max-w-screen-2xl px-5 sm:px-8 xl:px-16">
        <div className="grid gap-6 md:grid-cols-2 lg:gap-8">
          {steps.map((step, index) => (
            <ApproachStepCard
              key={step.number}
              number={step.number}
              title={step.title}
              description={step.description}
              icon={step.icon}
              delay={(index % 2) * 0.06}
            />
          ))}
        </div>
      </div>

      <ApproachOffshoreNote />
      <SectionDivider fillClass="fill-ink" />
    </section>
  );
}
