"use client";

import { motion, useReducedMotion, type Variants } from "motion/react";
import type { ReactNode } from "react";

const ease = [0.22, 1, 0.36, 1] as const;

const variants: Record<string, Variants> = {
  // Text and small blocks rise into place.
  up: {
    hidden: { opacity: 0, y: 36 },
    shown: { opacity: 1, y: 0, transition: { duration: 0.8, ease } },
  },
  // Media opens like a curtain from the bottom while settling from a slight zoom.
  curtain: {
    hidden: { clipPath: "inset(100% 0% 0% 0% round 28px)", scale: 1.08 },
    shown: { clipPath: "inset(0% 0% 0% 0% round 28px)", scale: 1, transition: { duration: 1.2, ease } },
  },
  // Media wipes in from the left or right.
  fromLeft: {
    hidden: { clipPath: "inset(0% 100% 0% 0% round 28px)" },
    shown: { clipPath: "inset(0% 0% 0% 0% round 28px)", transition: { duration: 1.2, ease } },
  },
  fromRight: {
    hidden: { clipPath: "inset(0% 0% 0% 100% round 28px)" },
    shown: { clipPath: "inset(0% 0% 0% 0% round 28px)", transition: { duration: 1.2, ease } },
  },
  // A line that draws itself.
  line: {
    hidden: { scaleX: 0 },
    shown: { scaleX: 1, transition: { duration: 1.4, ease } },
  },
};

type Props = {
  children?: ReactNode;
  variant?: keyof typeof variants;
  delay?: number;
  className?: string;
  /** Classes for the inner element that actually animates. */
  innerClassName?: string;
  as?: "div" | "li" | "figure" | "span";
};

/**
 * Plays its entrance animation once, the first time it scrolls into view.
 * The outer element only watches visibility; the inner one animates. This
 * matters for wipes: an element clipped to nothing never counts as "in view".
 */
export default function Reveal({ children, variant = "up", delay = 0, className = "", innerClassName = "h-full", as = "div" }: Props) {
  const reduce = useReducedMotion();
  const Tag = motion[as];
  if (reduce) {
    const Plain = as;
    return (
      <Plain className={className}>
        <div className={innerClassName}>{children}</div>
      </Plain>
    );
  }
  const v = variants[variant];
  const shown = v.shown as { transition?: object };
  return (
    <Tag className={className} initial="hidden" whileInView="shown" viewport={{ once: true, amount: 0.2 }}>
      <motion.div
        className={innerClassName}
        variants={{
          hidden: v.hidden,
          shown: { ...shown, transition: { ...(shown.transition ?? {}), delay } },
        }}
      >
        {children}
      </motion.div>
    </Tag>
  );
}
