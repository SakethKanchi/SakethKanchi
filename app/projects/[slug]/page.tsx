import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { ButtonLink } from "@/components/button-link";
import { Scene } from "@/components/scene";
import { Alert, AlertDescription } from "@/components/ui/alert";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { getProjectDetail, projectDetails } from "@/content";
import { JsonLd, projectJsonLd } from "@/lib/json-ld";
import { shareMeta } from "@/lib/og";
import { projectArt } from "@/lib/project-art";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projectDetails.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const d = getProjectDetail(slug);
  if (!d) return {};
  return {
    title: d.seoTitle,
    description: d.summary,
    ...shareMeta({ title: d.seoTitle, description: d.summary, path: `/projects/${d.slug}/`, card: d.slug }),
  };
}

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section aria-label={title} className="grid gap-5 border-t py-10 lg:grid-cols-[4fr_8fr] lg:gap-10 lg:py-14">
      <h2 className="text-4xl md:text-5xl">{title}</h2>
      <div className="min-w-0">{children}</div>
    </section>
  );
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const d = getProjectDetail(slug);
  if (!d) notFound();
  const art = projectArt[slug];

  return (
    <div className="mx-auto max-w-6xl px-gutter pt-6 pb-20 md:pt-10">
      <JsonLd data={projectJsonLd(d, art.src.src)} />
      <ButtonLink href="/#work" variant="ghost" className="-ml-3.5">
        <ArrowLeft aria-hidden data-icon="inline-start" />
        All projects
      </ButtonLink>

      <header className="mt-8 mb-12 md:mb-16">
        <h1 className="text-6xl leading-[0.85] text-primary md:text-8xl md:leading-[0.85] lg:text-9xl lg:leading-[0.85]">
          {d.title}
        </h1>
        <p className="mt-6 max-w-[48ch] text-xl leading-snug md:text-2xl md:leading-snug">{d.summary}</p>
        <div className="mt-7 flex flex-wrap gap-3">
          {d.links.map((link, i) => (
            <ButtonLink key={link.href} href={link.href} variant={i ? "outline" : "default"}>
              {link.label}
            </ButtonLink>
          ))}
        </div>
      </header>

      <div className="mb-12 md:mb-16">
        <Scene {...art} eager />
      </div>

      <Block title="What it is">
        <p className="max-w-[65ch]">{d.whatItIs}</p>
      </Block>

      <Block title="Why it exists">
        <p className="max-w-[65ch]">{d.whyItExists}</p>
      </Block>

      {d.highlights && (
        <Block title="Engineering notes">
          <div className="grid gap-9">
            {d.highlights.map((h) => (
              <article key={h.title}>
                <h3 className="text-3xl">{h.title}</h3>
                <p className="mt-3 max-w-[65ch]">{h.body}</p>
              </article>
            ))}
          </div>
        </Block>
      )}

      {d.surfaces && (
        <Block title="How you use it">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Surface</TableHead>
                <TableHead>What it does</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {d.surfaces.map((s) => (
                <TableRow key={s.route}>
                  <TableCell>
                    <span className="font-semibold">{s.route}</span>
                    <span className="block text-base text-muted-foreground">{s.name}</span>
                  </TableCell>
                  <TableCell>{s.role}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Block>
      )}

      <Block title="Stack">
        <dl className="grid gap-x-10 gap-y-5 sm:grid-cols-2">
          {d.stack.map((c) => (
            <div key={c.label}>
              <dt className="font-semibold">{c.label}</dt>
              {c.note && <dd className="text-base text-muted-foreground">{c.note}</dd>}
            </div>
          ))}
        </dl>
      </Block>

      <Block title="Status">
        <Alert role="note">
          <AlertDescription>{d.statusCallout}</AlertDescription>
        </Alert>
      </Block>
    </div>
  );
}
