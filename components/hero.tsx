import Image from "next/image";
import { ArrowRight } from "lucide-react";
import photo from "@/assets/saketh.webp";
import photoSmall from "@/assets/saketh-small.webp";
import { ButtonLink } from "@/components/button-link";
import { Parallax } from "@/components/parallax";
import { profile } from "@/content";

/** Always dark: the photo fades into the page color. */
export function Hero() {
  return (
    <section
      id="top"
      aria-label="Introduction"
      data-theme="dark"
      className="relative isolate flex flex-col justify-end overflow-hidden bg-background text-foreground md:min-h-[min(calc(100svh-4.25rem),64rem)]"
    >
      <div className="absolute inset-x-0 top-0 -z-10 h-[118vw] mask-b-from-50% md:inset-y-0 md:left-auto md:h-full md:w-[68%] md:mask-l-from-50% md:mask-b-from-65%">
        <Parallax from="-14%" to="14%">
          <picture>
            <source media="(max-width: 767px)" srcSet={photoSmall.src} />
            <Image
              src={photo}
              alt="Saketh in headphones, reading in a laundromat under a sign that says Don't forget your socks"
              loading="eager"
              fetchPriority="high"
              className="size-full scale-105 animate-tube object-cover object-[50%_18%] motion-reduce:animate-none"
            />
          </picture>
        </Parallax>
      </div>
      <div className="px-gutter pt-[72vw] pb-12 md:pt-10 md:pb-14">
        <h1 className="mb-7 text-[33vw] leading-[0.76] text-primary md:mb-10 md:text-[clamp(6rem,min(21vw,33svh),19rem)] md:leading-[0.76]">
          <span className="sr-only">{profile.name}</span>
          {profile.name.split(" ").map((word, w) => (
            <span key={word} aria-hidden className="block [clip-path:inset(-0.08em_-1em_-0.03em)]">
              {[...word].map((letter, i) => (
                <span
                  key={i}
                  style={{ animationDelay: `${0.35 + w * 0.12 + i * 0.05}s` }}
                  className="inline-block animate-rise motion-reduce:animate-none"
                >
                  {letter}
                </span>
              ))}
            </span>
          ))}
        </h1>
        <p className="max-w-[30ch] text-[1.4rem] leading-snug md:text-3xl md:leading-snug">
          <strong className="font-bold">{profile.role}.</strong> {profile.tagline}
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <ButtonLink href="/#work" size="lg">
            See the work
            <ArrowRight aria-hidden data-icon="inline-end" />
          </ButtonLink>
          <ButtonLink href={`mailto:${profile.email}`} size="lg" variant="outline">
            Email me
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
