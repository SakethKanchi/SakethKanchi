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
    default: `${profile.name} — ${profile.role}`,
    template: "%s — Saketh Kanchi",
  },
  applicationName: "Saketh Kanchi",
  authors: [{ name: "Saketh Kanchi", url: SITE_URL }],
  creator: "Saketh Kanchi",
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180" }],
  },
  robots: {
    index: true,
    follow: true,
  },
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
        {/* The script only exists on Vercel; on GitHub Pages it is a 404. */}
        {process.env.VERCEL && <Analytics />}
      </body>
    </html>
  );
}
