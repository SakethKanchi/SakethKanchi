export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://saketh.is-a.dev";

export const RESUME_URL = `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/resume.pdf`;

// Root-relative, so the same links work from the project pages.
export const NAV_LINKS = [
  { href: "/#about", label: "About" },
  { href: "/#skills", label: "Skills" },
  { href: "/#experience", label: "Experience" },
  { href: "/#work", label: "Work" },
  { href: "/#certifications", label: "Certifications" },
  { href: "/#contact", label: "Contact" },
] as const;
