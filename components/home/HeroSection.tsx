"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { fadeUp } from "../ui/motion";
import { SectionDivider } from "../ui/SectionDivider";
import { Button } from "../ui/Button";

export function HeroSection() {
  return (
    <section
      id="home"
      className="relative flex min-h-[480px] items-center overflow-hidden bg-ink sm:min-h-[540px] lg:min-h-[580px]"
    >
      <Image
        src="/hero/h1.png"
        alt="Global commercial markets skyline"
        fill
        priority
        sizes="100vw"
        className="object-cover"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-ink/75 via-ink/70 to-transparent"
      />
      <div className="container-main relative z-10 mx-auto w-full max-w-screen-2xl px-5 py-16 sm:px-8 sm:py-20 xl:px-16">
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
            className="font-heading text-balance text-5xl font-medium leading-[1.04] tracking-tight text-white sm:text-6xl lg:text-7xl"
          >
            Connecting
            <br />
            global markets
            <br />
            <span className="text-brand">through brokerage.</span>
          </motion.h1>

          <motion.div
            variants={fadeUp}
            className="mt-11 flex flex-col gap-4 sm:flex-row"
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
