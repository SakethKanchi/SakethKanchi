import type { Metadata } from "next";
import { About, Skills } from "@/components/about";
import { Background } from "@/components/background";
import { Certifications } from "@/components/certifications";
import { Contact } from "@/components/contact";
import { Experience } from "@/components/experience";
import { Hero } from "@/components/hero";
import { Work } from "@/components/work";
import { profile } from "@/content";
import { JsonLd, profileJsonLd } from "@/lib/json-ld";
import { shareMeta } from "@/lib/og";

const title = `${profile.name} — ${profile.role}`;
const description =
  "Saketh Kanchi is a Full-Stack AI Engineer who builds products from the database to the interface, with AI where it helps, in Python, TypeScript, and React.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  ...shareMeta({ title, description, path: "/", card: "home" }),
};

export default function Home() {
  return (
    <>
      <JsonLd data={profileJsonLd} />
      <Hero />
      <About />
      <Skills />
      <Experience />
      <Work />
      <Certifications />
      <Background />
      <Contact />
    </>
  );
}
