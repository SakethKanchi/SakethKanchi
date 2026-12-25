import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { VariantProps } from "class-variance-authority";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

/** A link styled as a shadcn button. It stays an <a>, so it keeps link semantics. */
export function ButtonLink({
  href,
  variant,
  size,
  className,
  children,
  ...props
}: React.ComponentProps<"a"> & { href: string } & VariantProps<typeof buttonVariants>) {
  const classes = cn(buttonVariants({ variant, size }), className);

  if (/^https?:|\.pdf$/.test(href)) {
    return (
      <a href={href} target="_blank" rel="noreferrer" className={classes} {...props}>
        {children}
        <ArrowUpRight aria-hidden data-icon="inline-end" />
      </a>
    );
  }
  // Section links stay plain anchors, so Lenis can scroll to them.
  if (href.startsWith("/") && !href.includes("#")) {
    return (
      <Link href={href} className={classes} {...props}>
        {children}
      </Link>
    );
  }
  return (
    <a href={href} className={classes} {...props}>
      {children}
    </a>
  );
}
