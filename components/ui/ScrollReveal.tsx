"use client";

import { useRef, type ReactNode } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";

interface ScrollRevealProps {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}

export function ScrollReveal({
  children,
  y = 28,
  className = "",
}: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "center 72%"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 24,
    mass: 0.5,
  });

  const translateY = useTransform(smoothProgress, [0, 1], [y, 0]);
  const scale = useTransform(smoothProgress, [0, 1], [0.97, 1]);

  return (
    <motion.div
      ref={ref}
      style={{ y: translateY, scale }}
      className={`will-change-transform ${className}`}
    >
      {children}
    </motion.div>
  );
}
