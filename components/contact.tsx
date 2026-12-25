import Image from "next/image";
import socks from "@/assets/socks.webp";
import { ButtonLink } from "@/components/button-link";
import { Parallax } from "@/components/parallax";
import { Reveal, RevealText } from "@/components/reveal";
import { profile } from "@/content";
import { RESUME_URL } from "@/lib/site";

/** Bookend to the hero: the bottom of the same photo. */
export function Contact() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      data-theme="dark"
      className="relative isolate overflow-hidden border-t bg-background px-gutter pt-20 pb-[82vw] text-foreground md:py-28"
    >
      <div className="absolute inset-x-0 bottom-0 -z-10 h-[88vw] overflow-hidden mask-t-from-55% md:inset-y-0 md:left-auto md:h-full md:w-[60%] md:mask-t-from-100% md:mask-l-from-45%">
        <Parallax from="-10%" to="10%">
          <Image
            src={socks}
            alt="Saketh's sneakers on the laundromat floor, one sock showing"
            className="size-full scale-110 object-cover object-[50%_85%]"
          />
        </Parallax>
      </div>
      <div className="mx-auto max-w-6xl">
        <h2
          id="contact-title"
          className="max-w-[12ch] text-[clamp(4.25rem,14vw,12.5rem)] leading-[0.8] text-primary md:leading-[0.8]"
        >
          <RevealText>Let&rsquo;s build something that ships.</RevealText>
        </h2>
        <Reveal>
          <p className="mt-8 max-w-[34ch]">
            Open to AI and full-stack roles, and founding-engineer conversations.
          </p>
          <a
            href={`mailto:${profile.email}`}
            className="mt-4 inline-block py-2 text-[clamp(1.35rem,5.6vw,2.5rem)] font-semibold underline decoration-primary decoration-3 underline-offset-8 hover:text-primary"
          >
            {profile.email}
          </a>
          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink href={profile.github} variant="outline">GitHub</ButtonLink>
            <ButtonLink href={profile.linkedin} variant="outline">LinkedIn</ButtonLink>
            <ButtonLink href={RESUME_URL} variant="outline">Resume</ButtonLink>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
