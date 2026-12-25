import { readFile } from "node:fs/promises";
import { join } from "node:path";
import type { Metadata } from "next";
import { ImageResponse } from "next/og";
import sharp from "sharp";
import { SITE_URL } from "@/lib/site";

const ogSize = { width: 1200, height: 630 };

/** Open Graph and Twitter tags for one page. Next replaces these objects whole, so each page needs the full set. */
export function shareMeta({ title, description, path, card }: {
  title: string;
  description: string;
  path: string;
  card: string;
}): Pick<Metadata, "alternates" | "openGraph" | "twitter"> {
  const images = [{ url: `/og/${card}.jpg`, ...ogSize, type: "image/jpeg", alt: title }];
  return {
    alternates: { canonical: path },
    openGraph: { type: "website", url: path, siteName: "Saketh Kanchi", locale: "en_US", title, description, images },
    twitter: { card: "summary_large_image", title, description, images },
  };
}

const asset = (name: string) => readFile(join(process.cwd(), "assets/og", name));

/** Shared social card: big condensed title over the laundromat photo. */
export async function ogCard(title: string, subtitle: string) {
  const [heading, body, photo] = await Promise.all([
    asset("sofia-extra-condensed-800.ttf"),
    asset("sofia-500.ttf"),
    asset("saketh.jpg"),
  ]);

  const png = new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          backgroundColor: "#0d1f16",
          color: "#e9f3df",
          fontFamily: "Sofia",
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element -- rendered by Satori */}
        <img
          alt=""
          src={`data:image/jpeg;base64,${photo.toString("base64")}`}
          width={630}
          height={630}
          style={{ position: "absolute", right: 0, top: 0 }}
        />
        <div
          style={{
            position: "absolute",
            right: 0,
            top: 0,
            width: 630,
            height: 630,
            backgroundImage: "linear-gradient(90deg, #0d1f16 0%, rgba(13,31,22,0) 55%)",
          }}
        />
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "flex-end",
            width: 760,
            padding: 56,
          }}
        >
          <div
            style={{
              fontFamily: "Sofia Condensed",
              fontSize: title.length > 18 ? 140 : 210,
              lineHeight: 0.8,
              color: "#d8f5b8",
              textTransform: "uppercase",
            }}
          >
            {title}
          </div>
          <div style={{ marginTop: 36, fontSize: 36 }}>{subtitle}</div>
          <div style={{ marginTop: 10, fontSize: 28, color: "#b4c9b5" }}>
            {new URL(SITE_URL).host}
          </div>
        </div>
      </div>
    ),
    {
      ...ogSize,
      fonts: [
        { name: "Sofia Condensed", data: heading, weight: 800 },
        { name: "Sofia", data: body, weight: 500 },
      ],
    },
  );
  // Some previews skip large images. The PNG is about 800 KB, the JPEG under 100 KB.
  const jpeg = await sharp(await png.arrayBuffer()).jpeg({ quality: 84 }).toBuffer();
  return new Response(new Uint8Array(jpeg), { headers: { "Content-Type": "image/jpeg" } });
}
