"use client";

import { motion } from "framer-motion";
import type { HomeBanner } from "@/lib/home";
import { fadeUp } from "../ui/motion";
import { SectionDivider } from "../ui/SectionDivider";
import { Button } from "../ui/Button";

interface HeroSectionProps {
  data: HomeBanner;
}

export function HeroSection({ data }: HeroSectionProps) {
  return (
    <section
      id="home"
      className="relative flex min-h-[400px] items-center overflow-hidden bg-ink sm:min-h-[540px] lg:min-h-[580px]"
    >
      {/* Banner image: hidden on mobile */}
      {data.image && (
        <img
          src={data.image}
          alt="Global commercial markets skyline"
          className="absolute inset-0 hidden h-full w-full object-cover sm:block"
        />
      )}

      {/* Background overlay */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 hidden bg-gradient-to-r from-ink/75 via-ink/70 to-transparent sm:block"
      />

      <div className="container-main relative z-10 mx-auto w-full max-w-screen-2xl px-5 py-12 sm:px-8 sm:py-20 xl:px-16">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={{
            hidden: {},
            visible: {
              transition: { staggerChildren: 0.13 },
            },
          }}
          className="max-w-5xl"
        >
          <motion.h1
            variants={fadeUp}
            className="whitespace-pre-line font-heading text-balance text-4xl font-medium leading-[1.08] tracking-tight text-white sm:text-6xl lg:text-7xl"
          >
            {data.title}

            {data.highlight_title && (
              <>
                {" "}
                <span className="whitespace-pre-line text-brand">
                  {data.highlight_title}
                </span>
              </>
            )}
          </motion.h1>

          <motion.p
            variants={fadeUp}
            className="mt-5 max-w-2xl text-sm leading-relaxed text-white/80 sm:mt-6 sm:text-lg"
          >
            {data.description}
          </motion.p>

          <motion.div
            variants={fadeUp}
            className="mt-8 flex flex-col gap-3 sm:mt-11 sm:flex-row sm:gap-4"
          >
            <Button href="#services" theme="dark" variant="primary">
              Explore Our Services
            </Button>

            <Button href="#about" theme="dark" variant="secondary">
              Discover Frosinia
            </Button>
          </motion.div>
        </motion.div>
      </div>

      <SectionDivider fillClass="fill-[#ECEBE8]" />
    </section>
  );
}
