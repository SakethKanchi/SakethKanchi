import photo from "@/assets/saketh.webp";
import { about, education, experience, profile, type ProjectDetail } from "@/content";
import { SITE_URL } from "@/lib/site";

const PERSON = { "@id": `${SITE_URL}/#person` };

export function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", ...data }) }}
    />
  );
}

export const profileJsonLd = {
  "@graph": [
    { "@type": "WebSite", "@id": `${SITE_URL}/#website`, url: `${SITE_URL}/`, name: profile.name, publisher: PERSON },
    { "@type": "ProfilePage", url: `${SITE_URL}/`, name: `${profile.name}, ${profile.role}`, mainEntity: PERSON },
    {
      "@type": "Person",
      ...PERSON,
      name: profile.name,
      url: `${SITE_URL}/`,
      image: `${SITE_URL}${photo.src}`,
      jobTitle: profile.role,
      description: profile.tagline,
      email: `mailto:${profile.email}`,
      address: {
        "@type": "PostalAddress",
        addressLocality: "Plainsboro",
        addressRegion: "NJ",
        addressCountry: "US",
      },
      worksFor: { "@type": "Organization", name: experience[0].company },
      alumniOf: education.map((d) => ({ "@type": "CollegeOrUniversity", name: d.school })),
      hasCredential: about.certifications.map((c) => ({
        "@type": "EducationalOccupationalCredential",
        name: c.name,
        credentialCategory: "certification",
        recognizedBy: { "@type": "Organization", name: c.issuer },
      })),
      knowsAbout: about.skills.slice(0, 2).flatMap((group) => group.items),
      sameAs: [profile.github, profile.linkedin],
    },
  ],
};

export function projectJsonLd(project: ProjectDetail, image: string) {
  const url = `${SITE_URL}/projects/${project.slug}/`;
  return {
    "@graph": [
      {
        "@type": "SoftwareSourceCode",
        name: project.title,
        description: project.summary,
        url,
        image: `${SITE_URL}${image}`,
        codeRepository: project.links.find((l) => l.label === "GitHub")?.href,
        author: { "@type": "Person", ...PERSON, name: profile.name, url: `${SITE_URL}/` },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: profile.name, item: `${SITE_URL}/` },
          { "@type": "ListItem", position: 2, name: project.title, item: url },
        ],
      },
    ],
  };
}
