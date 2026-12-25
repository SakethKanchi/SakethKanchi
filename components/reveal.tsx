"use client";

import { motion } from "motion/react";
import { cn } from "@/lib/utils";

const EASE = [0.16, 1, 0.3, 1] as const;

/** Content rises into place once, when it scrolls into view. */
export function Reveal({
  delay = 0,
  className,
  children,
}: {
  delay?: number;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 36 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -8% 0px" }}
      transition={{ duration: 0.8, delay, ease: EASE }}
      className={cn("motion-reduce:transform-none! motion-reduce:opacity-100!", className)}
    >
      {children}
    </motion.div>
  );
}

/** Heading text slides up from behind its own baseline. */
export function RevealText({ children }: { children: React.ReactNode }) {
  return (
    // The outer span is observed: the inner one starts clipped, so it never counts as visible.
    <motion.span
      initial="hidden"
      whileInView="shown"
      viewport={{ once: true, amount: 0.5 }}
      className="block overflow-hidden pt-[0.06em]"
    >
      <motion.span
        variants={{ hidden: { y: "105%" }, shown: { y: 0 } }}
        transition={{ duration: 0.9, ease: EASE }}
        className="block motion-reduce:transform-none!"
      >
        {children}
      </motion.span>
    </motion.span>
  );
}
