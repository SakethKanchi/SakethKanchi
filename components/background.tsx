import { ArrowUpRight, Star } from "lucide-react";
import { Reveal, RevealText } from "@/components/reveal";
import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemTitle,
} from "@/components/ui/item";
import { education, oss } from "@/content";
import cachedStars from "@/data/oss.json";

const stars = new Map(cachedStars.map((entry) => [entry.repo, entry.stars]));

/** Open source and education, side by side. */
export function Background() {
  return (
    <div className="px-gutter py-20 md:py-28 lg:py-32">
      <div className="mx-auto grid max-w-6xl gap-20 lg:grid-cols-2 lg:gap-14">
        <section id="oss" aria-labelledby="oss-title">
          <h2 id="oss-title" className="mb-8 text-5xl md:text-6xl"><RevealText>Open source</RevealText></h2>
          <ul className="grid gap-3">
            {oss.map((entry) => (
              <li key={entry.repo}><Reveal>
                <Item
                  variant="outline"
                  render={<a href={entry.prUrl ?? entry.repoUrl} target="_blank" rel="noreferrer" />}
                >
                  <ItemContent>
                    <ItemTitle className="block">
                      {entry.repo.split("/")[0]}/<wbr />
                      {entry.repo.split("/")[1]}
                    </ItemTitle>
                    <ItemDescription>{entry.prContext}</ItemDescription>
                    <ItemDescription className="flex items-center gap-1.5">
                      <Star aria-hidden className="size-4" />
                      {(stars.get(entry.repo) ?? entry.starsFloor).toLocaleString("en-US")} stars
                    </ItemDescription>
                  </ItemContent>
                  <ItemActions><ArrowUpRight aria-hidden className="size-5" /></ItemActions>
                </Item>
              </Reveal></li>
            ))}
          </ul>
        </section>
        <section id="education" aria-labelledby="education-title">
          <h2 id="education-title" className="mb-8 text-5xl md:text-6xl"><RevealText>Education</RevealText></h2>
          <ul className="grid gap-3">
            {education.map((entry) => (
              <li key={entry.school}><Reveal>
                <Item variant="outline">
                  <ItemContent>
                    <ItemTitle>{entry.school}</ItemTitle>
                    <ItemDescription className="text-foreground">{entry.degree}</ItemDescription>
                    <ItemDescription>GPA {entry.gpa}. {entry.date}, {entry.location}</ItemDescription>
                  </ItemContent>
                </Item>
              </Reveal></li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}
