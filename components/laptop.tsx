"use client";

import { useRef } from "react";
import Image, { type StaticImageData } from "next/image";
import { motion, useScroll, useTransform } from "motion/react";

const CLOSED = -84;

/** A laptop whose lid opens as it scrolls into view, or once on load. */
export function Laptop({
  src,
  alt,
  openOnLoad = false,
}: {
  src: StaticImageData;
  alt: string;
  openOnLoad?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "center center"] });
  const lid = useTransform(scrollYProgress, [0.1, 0.62], [CLOSED, 0]);
  const shade = useTransform(scrollYProgress, [0.3, 0.62], [0.85, 0]);
  const load = { duration: 1.3, delay: 0.25, ease: [0.16, 1, 0.3, 1] as const };

  return (
    <div ref={ref} className="perspective-[1800px]">
      <motion.div
        data-lid
        style={openOnLoad ? undefined : { rotateX: lid }}
        initial={openOnLoad ? { rotateX: CLOSED } : false}
        animate={openOnLoad ? { rotateX: 0 } : undefined}
        transition={load}
        className="relative origin-bottom rounded-t-[4%_6%] bg-[#15171a] p-[2.4%] pb-[2%] ring-1 ring-white/20 ring-inset motion-reduce:transform-none!"
      >
        <span aria-hidden className="absolute top-[1.4%] left-1/2 size-1 -translate-x-1/2 rounded-full bg-white/30" />
        <Image
          src={src}
          alt={alt}
          sizes="(min-width: 1024px) 560px, 90vw"
          loading={openOnLoad ? "eager" : "lazy"}
          className="aspect-16/10 h-auto w-full rounded-[1%] object-cover"
        />
        <motion.span
          aria-hidden
          style={openOnLoad ? undefined : { opacity: shade }}
          initial={openOnLoad ? { opacity: 0.85 } : false}
          animate={openOnLoad ? { opacity: 0 } : undefined}
          transition={load}
          className="absolute inset-0 rounded-[inherit] bg-black motion-reduce:hidden"
        />
      </motion.div>
      <div className="relative -mx-[8%] aspect-[52/1] rounded-t-[2px] rounded-b-[40%_100%] bg-linear-to-b from-[#d9dde0] via-[#a9afb4] to-[#6d7377]">
        <span aria-hidden className="absolute inset-x-[42%] top-0 h-2/5 rounded-b-full bg-[#868c91]" />
      </div>
      <div aria-hidden className="mx-[-4%] h-3 rounded-full bg-black/45 blur-md" />
    </div>
  );
}
