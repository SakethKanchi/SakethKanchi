"use client";

import { useRef } from "react";
import Image, { type StaticImageData } from "next/image";
import { motion, useScroll, useTransform } from "motion/react";

/** A photo that starts close on its monitor and pulls back as it scrolls into view. */
export function Scene({ src, alt, eager = false }: { src: StaticImageData; alt: string; eager?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "center center"] });
  const scale = useTransform(scrollYProgress, [0, 1], [1.45, 1]);

  return (
    <div ref={ref} className="overflow-hidden rounded-2xl">
      <motion.div data-scene style={{ scale }} className="origin-[50%_38%] motion-reduce:transform-none!">
        <Image
          src={src}
          alt={alt}
          sizes="(min-width: 1024px) 700px, 100vw"
          loading={eager ? "eager" : "lazy"}
          className="h-auto w-full"
        />
      </motion.div>
    </div>
  );
}
