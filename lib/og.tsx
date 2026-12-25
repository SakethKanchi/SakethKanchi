import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { SITE_URL } from "@/lib/site";

export const ogSize = { width: 1200, height: 630 };

const asset = (name: string) => readFile(join(process.cwd(), "assets/og", name));

/** Shared social card: big condensed title over the laundromat photo. */
export async function ogCard(title: string, subtitle: string) {
  const [heading, body, photo] = await Promise.all([
    asset("sofia-extra-condensed-800.ttf"),
    asset("sofia-500.ttf"),
    asset("saketh.jpg"),
  ]);

  return new ImageResponse(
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
}
