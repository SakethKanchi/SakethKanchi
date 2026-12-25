import type { Metadata, Viewport } from "next";
import { Sofia_Sans, Sofia_Sans_Extra_Condensed } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { ReactLenis } from "lenis/react";
import "lenis/dist/lenis.css";
import "./globals.css";
import { SiteHeader } from "@/components/site-header";
import { profile } from "@/content";
import { SITE_URL } from "@/lib/site";
import { THEME_BOOTSTRAP } from "@/lib/theme";
import { cn } from "@/lib/utils";

const sofiaSans = Sofia_Sans({
  subsets: ["latin"],
  variable: "--font-sofia-sans",
});

const sofiaCondensed = Sofia_Sans_Extra_Condensed({
  subsets: ["latin"],
  weight: "800",
  variable: "--font-sofia-condensed",
});

export const viewport: Viewport = { themeColor: "#0d1f16" };

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Saketh Kanchi — Full-Stack AI Engineer",
    template: "%s — Saketh Kanchi",
  },
  description:
    "Saketh Kanchi is a Full-Stack AI Engineer who builds voice agents, RAG systems, and the production software around them in Python, TypeScript, and React.",
  applicationName: "Saketh Kanchi",
  authors: [{ name: "Saketh Kanchi", url: SITE_URL }],
  creator: "Saketh Kanchi",
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180" }],
  },
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: "Saketh Kanchi",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Saketh Kanchi — Full-Stack AI Engineer",
    description:
      "Full-Stack AI Engineer building voice agents, RAG systems, and the production software around them.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  email: `mailto:${profile.email}`,
  url: SITE_URL,
  jobTitle: profile.role,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Plainsboro",
    addressRegion: "NJ",
    addressCountry: "US",
  },
  sameAs: [profile.github, profile.linkedin],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      data-theme="dark"
      className={cn(sofiaSans.variable, sofiaCondensed.variable)}
      suppressHydrationWarning
    >
      <body>
        <script dangerouslySetInnerHTML={{ __html: THEME_BOOTSTRAP }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <a
          href="#main"
          className="sr-only z-50 rounded-md bg-primary px-4 py-2 font-semibold text-primary-foreground focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
        >
          Skip to content
        </a>
        <ReactLenis root options={{ anchors: true }} />
        <SiteHeader />
        <main id="main">{children}</main>
        <footer className="px-gutter py-6 text-base text-muted-foreground">
          © 2026 {profile.name}
        </footer>
        <Analytics />
      </body>
    </html>
  );
}
