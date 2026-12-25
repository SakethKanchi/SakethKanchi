"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";

/** Fills its parent and drifts slower than the page while the parent scrolls past. */
export function Parallax({
  from,
  to,
  children,
}: {
  from: string;
  to: string;
  children: React.ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [from, to]);

  return (
    <div ref={ref} className="size-full">
      <motion.div style={{ y }} className="size-full motion-reduce:transform-none!">
        {children}
      </motion.div>
    </div>
  );
}
