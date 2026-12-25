import Link from "next/link";
import { ButtonLink } from "@/components/button-link";
import { MobileNav } from "@/components/mobile-nav";
import { ThemeToggle } from "@/components/theme-toggle";
import { NAV_LINKS, RESUME_URL } from "@/lib/site";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 flex h-17 items-center gap-2 border-b bg-background px-gutter">
      <Link
        href="/#top"
        aria-label="SK, Saketh Kanchi home"
        className="mr-auto grid size-11 place-items-center rounded-md bg-primary font-heading text-3xl font-extrabold text-primary-foreground focus-visible:ring-3 focus-visible:ring-ring/50"
      >
        SK
      </Link>
      <nav aria-label="Sections" className="hidden lg:flex">
        {NAV_LINKS.map((link) => (
          <ButtonLink key={link.href} href={link.href} variant="ghost" className="px-3">
            {link.label}
          </ButtonLink>
        ))}
      </nav>
      <ThemeToggle />
      <ButtonLink href={RESUME_URL} variant="outline">
        Resume
      </ButtonLink>
      <MobileNav />
    </header>
  );
}
