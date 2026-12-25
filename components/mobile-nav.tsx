"use client";

import { useState } from "react";
import { Menu } from "lucide-react";
import { ButtonLink } from "@/components/button-link";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { profile } from "@/content";
import { NAV_LINKS } from "@/lib/site";

export function MobileNav() {
  const [open, setOpen] = useState(false);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger
        render={<Button variant="ghost" size="icon" aria-label="Open menu" className="-mr-2 lg:hidden" />}
      >
        <Menu aria-hidden />
      </SheetTrigger>
      <SheetContent data-lenis-prevent className="overflow-y-auto">
        <SheetHeader>
          <SheetTitle>Menu</SheetTitle>
        </SheetHeader>
        <nav aria-label="Menu" className="flex flex-col px-4">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="border-b py-3 font-heading text-4xl leading-none font-extrabold uppercase hover:text-primary focus-visible:text-primary"
            >
              {link.label}
            </a>
          ))}
        </nav>
        <SheetFooter className="flex-row flex-wrap">
          <ButtonLink href={profile.github} variant="outline">GitHub</ButtonLink>
          <ButtonLink href={profile.linkedin} variant="outline">LinkedIn</ButtonLink>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
}
