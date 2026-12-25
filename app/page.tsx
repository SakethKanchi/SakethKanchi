import { About, Skills } from "@/components/about";
import { Background } from "@/components/background";
import { Certifications } from "@/components/certifications";
import { Contact } from "@/components/contact";
import { Experience } from "@/components/experience";
import { Hero } from "@/components/hero";
import { Work } from "@/components/work";

export default function Home() {
  return (
    <>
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
