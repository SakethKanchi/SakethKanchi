import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ButtonLink } from "@/components/button-link";
import { Laptop } from "@/components/laptop";
import { Reveal } from "@/components/reveal";
import { Section } from "@/components/section";
import { TechBadge } from "@/components/tech-badge";
import { selectedWork, type Project } from "@/content";
import { projectArt } from "@/lib/project-art";
import { cn } from "@/lib/utils";

function Stage({ project }: { project: Project }) {
  const art = projectArt[project.slug];
  return (
    // Duplicate of the "Read the build" link, so it stays out of the tab order.
    <Link
      href={`/projects/${project.slug}`}
      tabIndex={-1}
      style={{ backgroundColor: art.color }}
      className="group/stage block overflow-hidden rounded-2xl px-[8.5%] pt-[6.5%] pb-[4.5%]"
    >
      <div className="transition-transform duration-500 ease-out group-hover/stage:-translate-y-2 motion-reduce:transform-none">
        <Laptop src={art.src} alt={art.alt} />
      </div>
    </Link>
  );
}

function Details({ project }: { project: Project }) {
  return (
    <Reveal>
      <h3 className="text-5xl md:text-6xl">{project.title}</h3>
      <p className="mt-4 max-w-[56ch]">{project.oneLine}</p>
      {project.metric && <p className="mt-3 font-semibold text-primary">{project.metric}</p>}
      <ul className="mt-5 flex flex-wrap gap-2">
        {project.stack.map((item) => (
          <li key={item}><TechBadge name={item} /></li>
        ))}
      </ul>
      <div className="mt-6 flex flex-wrap gap-2">
        <ButtonLink href={`/projects/${project.slug}`} aria-label={`Read the build: ${project.title}`}>
          Read the build
          <ArrowRight aria-hidden data-icon="inline-end" />
        </ButtonLink>
        {project.links.map((link) => (
          <ButtonLink key={link.href} href={link.href} variant="ghost" aria-label={`${project.title} on ${link.label}`}>
            {link.label}
          </ButtonLink>
        ))}
      </div>
    </Reveal>
  );
}

export function Work() {
  const featured = selectedWork.slice(0, 3);
  const rest = selectedWork.slice(3);

  return (
    <Section id="work" title="Selected work">
      <div className="grid gap-20 lg:gap-28">
        {featured.map((project, i) => (
          <article
            key={project.slug}
            className={cn(
              "grid items-center gap-7 lg:gap-14",
              i % 2 ? "lg:grid-cols-[5fr_8fr]" : "lg:grid-cols-[8fr_5fr]",
            )}
          >
            <div className={cn(i % 2 && "lg:order-2")}><Stage project={project} /></div>
            <Details project={project} />
          </article>
        ))}
        <div className="grid gap-20 lg:grid-cols-2 lg:gap-14">
          {rest.map((project) => (
            <article key={project.slug} className="grid content-start gap-7">
              <Stage project={project} />
              <Details project={project} />
            </article>
          ))}
        </div>
      </div>
    </Section>
  );
}
