import { Reveal, RevealText } from "@/components/reveal";
import { Section } from "@/components/section";
import { TechBadge } from "@/components/tech-badge";
import { about } from "@/content";

export function About() {
  return (
    <Section
      id="about"
      aria-label="About"
      className="bg-primary text-primary-foreground selection:bg-primary-foreground selection:text-primary"
    >
      <div className="grid gap-6 lg:grid-cols-[4fr_8fr] lg:gap-10">
        <h2 className="text-5xl md:text-7xl"><RevealText>About</RevealText></h2>
        <Reveal>
          <p className="max-w-[32ch] text-2xl leading-snug font-semibold md:text-4xl md:leading-tight">
            {about.lead}
          </p>
          <p className="mt-6 max-w-[62ch]">{about.body}</p>
        </Reveal>
      </div>
    </Section>
  );
}

export function Skills() {
  return (
    <Section id="skills" title="What I build with">
      <dl>
        {about.skills.map((group) => (
          <Reveal key={group.label} className="grid gap-3 border-t py-5 lg:grid-cols-[4fr_8fr] lg:gap-10">
            <dt className="font-semibold">{group.label}</dt>
            <dd className="flex flex-wrap gap-2">
              {group.items.map((item) => (
                <TechBadge key={item} name={item} />
              ))}
            </dd>
          </Reveal>
        ))}
      </dl>
    </Section>
  );
}
