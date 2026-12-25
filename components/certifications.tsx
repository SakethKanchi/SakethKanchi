import Image, { type StaticImageData } from "next/image";
import aws from "@/assets/badges/aws.webp";
import microsoft from "@/assets/badges/microsoft.svg";
import oracleJava from "@/assets/badges/oracle-java.webp";
import oracleOci from "@/assets/badges/oracle-oci.webp";
import { Reveal } from "@/components/reveal";
import { Section } from "@/components/section";
import {
  Item,
  ItemContent,
  ItemDescription,
  ItemMedia,
  ItemTitle,
} from "@/components/ui/item";
import { about, type Cert } from "@/content";

const BADGES: Record<Cert["badge"], StaticImageData> = {
  aws,
  microsoft,
  "oracle-oci": oracleOci,
  "oracle-java": oracleJava,
};

export function Certifications() {
  return (
    <Section id="certifications" title="Certifications" className="bg-muted">
      <ul className="grid gap-4 md:grid-cols-2 md:gap-5">
        {about.certifications.map((cert, i) => (
          <li key={cert.name} className="grid">
            <Reveal delay={(i % 2) * 0.1} className="grid"><Item variant="outline" className="transition-transform duration-300 hover:-translate-y-1">
              <ItemMedia>
                <Image src={BADGES[cert.badge]} alt="" className="size-24 object-contain transition-transform duration-500 ease-out group-hover/item:scale-110 group-hover/item:-rotate-6 motion-reduce:transform-none sm:size-32" />
              </ItemMedia>
              <ItemContent>
                <ItemTitle>{cert.name}</ItemTitle>
                <ItemDescription>
                  {cert.issuer}
                  {cert.code && `, ${cert.code}`}
                </ItemDescription>
                <ItemDescription>{cert.date}</ItemDescription>
              </ItemContent>
            </Item></Reveal>
          </li>
        ))}
      </ul>
    </Section>
  );
}
