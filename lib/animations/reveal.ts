"use client";

import type { Transition, Variants } from "motion/react";

export type RevealVariant =
  | "fade"
  | "fade-up"
  | "fade-down"
  | "slide-left"
  | "slide-right"
  | "scale";

const baseTransition: Transition = {
  duration: 0.6,
  ease: [0.22, 0.61, 0.36, 1],
};

export const revealViewport = {
  amount: 0.25,
  once: false,
};

export const getRevealVariants = (
  variant: RevealVariant,
  prefersReducedMotion: boolean,
): Variants => {
  if (prefersReducedMotion) {
    return {
      hidden: { opacity: 1 },
      visible: { opacity: 1 },
    };
  }

  switch (variant) {
    case "fade":
      return {
        hidden: { opacity: 0 },
        visible: { opacity: 1 },
      };
    case "fade-down":
      return {
        hidden: { opacity: 0, y: -24 },
        visible: { opacity: 1, y: 0 },
      };
    case "slide-left":
      return {
        hidden: { opacity: 0, x: 24 },
        visible: { opacity: 1, x: 0 },
      };
    case "slide-right":
      return {
        hidden: { opacity: 0, x: -24 },
        visible: { opacity: 1, x: 0 },
      };
    case "scale":
      return {
        hidden: { opacity: 0, y: 16, scale: 0.98 },
        visible: { opacity: 1, y: 0, scale: 1 },
      };
    case "fade-up":
    default:
      return {
        hidden: { opacity: 0, y: 24 },
        visible: { opacity: 1, y: 0 },
      };
  }
};

export const getRevealTransition = (
  prefersReducedMotion: boolean,
  delay = 0,
  duration = baseTransition.duration,
): Transition => {
  if (prefersReducedMotion) {
    return { duration: 0 };
  }

  return {
    ...baseTransition,
    duration,
    delay,
  };
};
