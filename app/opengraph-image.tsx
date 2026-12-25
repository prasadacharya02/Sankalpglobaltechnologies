import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { site } from "@/lib/site";

export const alt = `${site.name} — ${site.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const fontDirectory = path.join(
  process.cwd(),
  "node_modules/@fontsource/instrument-sans/files",
);

export default async function OpengraphImage() {
  const [medium, bold] = await Promise.all([
    readFile(path.join(fontDirectory, "instrument-sans-latin-500-normal.woff")),
    readFile(path.join(fontDirectory, "instrument-sans-latin-700-normal.woff")),
  ]);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#0a0806",
          padding: "64px 72px",
          position: "relative",
          fontFamily: "Instrument Sans",
        }}
      >
        {/* Glow */}
        <div
          style={{
            position: "absolute",
            top: -220,
            right: -160,
            width: 720,
            height: 720,
            borderRadius: 720,
            background: "radial-gradient(circle, rgba(226,205,171,0.26) 0%, rgba(226,205,171,0) 68%)",
            display: "flex",
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: -260,
            left: -120,
            width: 620,
            height: 620,
            borderRadius: 620,
            background: "radial-gradient(circle, rgba(226,205,171,0.10) 0%, rgba(226,205,171,0) 70%)",
            display: "flex",
          }}
        />

        {/* Header */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center" }}>
            <div
              style={{
                width: 46,
                height: 46,
                borderRadius: 12,
                border: "1px solid rgba(244,246,240,0.25)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "#f4efe6",
                fontSize: 26,
                fontWeight: 700,
                marginRight: 18,
              }}
            >
              S
            </div>
            <div style={{ display: "flex", flexDirection: "column" }}>
              <span style={{ color: "#f4efe6", fontSize: 22, letterSpacing: 3, fontWeight: 700 }}>
                SANKALP
              </span>
              <span style={{ color: "#b7ab99", fontSize: 12, letterSpacing: 5, marginTop: 4 }}>
                GLOBAL TECHNOLOGIES
              </span>
            </div>
          </div>
          <span style={{ color: "#e2cdab", fontSize: 14, letterSpacing: 4 }}>
            {site.instagramHandle.toUpperCase()}
          </span>
        </div>

        {/* Headline */}
        <div style={{ display: "flex", flexDirection: "column" }}>
          <span style={{ color: "#f4efe6", fontSize: 96, lineHeight: 0.92, letterSpacing: -4, fontWeight: 700 }}>
            FROM IDEA
          </span>
          <span style={{ color: "#e2cdab", fontSize: 96, lineHeight: 0.92, letterSpacing: -4, fontWeight: 700 }}>
            TO IMPACT.
          </span>
        </div>

        {/* Footer */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(244,246,240,0.14)",
            paddingTop: 22,
          }}
        >
          <span style={{ color: "#b7ab99", fontSize: 18, letterSpacing: 1 }}>
            Websites · Branding · Product · AI · Cloud
          </span>
          <span style={{ color: "#f4efe6", fontSize: 18 }}>{site.email}</span>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Instrument Sans", data: medium, weight: 500, style: "normal" },
        { name: "Instrument Sans", data: bold, weight: 700, style: "normal" },
      ],
    },
  );
}
