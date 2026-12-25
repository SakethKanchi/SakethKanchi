import { JobIndex } from "@/components/job-index";
import { Reveal, RevealText } from "@/components/reveal";
import { Section } from "@/components/section";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { experience } from "@/content";

export function Experience() {
  const jobs = experience.map((job) => ({
    id: `job-${job.company.toLowerCase().replaceAll(" ", "-")}`,
    ...job,
  }));

  return (
    <Section id="experience" aria-label="Experience" className="bg-muted">
      <div className="grid items-start gap-10 lg:grid-cols-[4fr_8fr]">
        <div className="lg:sticky lg:top-28">
          <h2 className="text-5xl md:text-7xl lg:text-6xl"><RevealText>Where I&rsquo;ve worked</RevealText></h2>
          <JobIndex jobs={jobs.map(({ id, company, role }) => ({ id, company, role }))} />
        </div>
        <ol className="grid gap-5 md:gap-7">
          {jobs.map((job) => (
            <li key={job.id} id={job.id}>
              <Reveal><Card>
                <CardHeader>
                  <CardTitle><h3>{job.company}</h3></CardTitle>
                  <p className="font-semibold">{job.role}</p>
                  <CardDescription>{job.dates}, {job.location}</CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="grid list-[square] gap-2.5 pl-5 marker:text-primary">
                    {job.bullets.map((bullet) => (
                      <li key={bullet} className="max-w-[64ch] pl-1">{bullet}</li>
                    ))}
                  </ul>
                </CardContent>
              </Card></Reveal>
            </li>
          ))}
        </ol>
      </div>
    </Section>
  );
}
