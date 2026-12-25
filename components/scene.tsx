"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "motion/react";
import type { ProjectArt } from "@/lib/project-art";

/** A photo that starts close on its monitor and pulls back as it scrolls into view. */
export function Scene({ src, small, alt, eager = false }: ProjectArt & { eager?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "center center"] });
  const scale = useTransform(scrollYProgress, [0, 1], [1.45, 1]);

  return (
    <div ref={ref} className="overflow-hidden rounded-2xl">
      <motion.div data-scene style={{ scale }} className="origin-[50%_38%] motion-reduce:transform-none!">
        <picture>
          <source
            srcSet={`${small.src} ${small.width}w, ${src.src} ${src.width}w`}
            sizes={eager ? "(min-width: 1152px) 1100px, 100vw" : "(min-width: 1024px) 700px, 100vw"}
          />
          <Image
            src={src}
            alt={alt}
            loading={eager ? "eager" : "lazy"}
            fetchPriority={eager ? "high" : undefined}
            className="h-auto w-full"
          />
        </picture>
      </motion.div>
    </div>
  );
}
