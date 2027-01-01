"use client";

import { motion, useReducedMotion } from "motion/react";

export const settle = { type: "spring", duration: 0.5, bounce: 0.14 } as const;

/** Anything lying on the table that has to move over when a tray opens. */
export default function Item({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      layout="position"
      transition={{ layout: reduce ? { duration: 0 } : settle }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
