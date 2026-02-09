"use client";

import { motion } from "motion/react";
import type { CSSProperties, ReactNode } from "react";
import { usePrefersReducedMotion } from "@/lib/hooks/usePrefersReducedMotion";
import {
  getRevealTransition,
  getRevealVariants,
  revealViewport,
  type RevealVariant,
} from "@/lib/animations/reveal";
import { cn } from "@/lib/utils";

type RevealProps = {
  children: ReactNode;
  className?: string;
  variant?: RevealVariant;
  delay?: number;
  duration?: number;
  style?: CSSProperties;
};

const Reveal = ({
  children,
  className,
  variant = "fade-up",
  delay = 0,
  duration,
  style,
}: RevealProps) => {
  const prefersReducedMotion = usePrefersReducedMotion();

  return (
    <motion.div
      className={cn(className)}
      style={style}
      initial="hidden"
      whileInView="visible"
      viewport={revealViewport}
      variants={getRevealVariants(variant, prefersReducedMotion)}
      transition={getRevealTransition(prefersReducedMotion, delay, duration)}
    >
      {children}
    </motion.div>
  );
};

export default Reveal;
