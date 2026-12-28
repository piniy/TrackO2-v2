"use client";

// Adapted from https://magicui.design/r/animated-circular-progress-bar.json (MIT).
// A continuous track and a slot for the lesson icon instead of a rounded percentage.
import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";

export function AnimatedCircularProgressBar({
  value,
  max,
  label,
  children,
}: {
  value: number;
  max: number;
  label: string;
  children: ReactNode;
}) {
  const reduceMotion = useReducedMotion();
  return (
    <div
      className="relative grid size-9 shrink-0 place-items-center text-primary"
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={max}
      aria-valuenow={value}
    >
      <svg viewBox="0 0 100 100" fill="none" strokeWidth="10" className="absolute inset-0 -rotate-90" aria-hidden>
        <circle cx="50" cy="50" r="45" stroke="currentColor" opacity="0.15" />
        <motion.circle
          cx="50"
          cy="50"
          r="45"
          stroke="var(--series-a)"
          strokeLinecap={value ? "round" : "butt"}
          initial={false}
          animate={{ pathLength: value / max }}
          transition={{ duration: reduceMotion ? 0 : 0.45, ease: "easeOut" }}
        />
      </svg>
      {children}
    </div>
  );
}
