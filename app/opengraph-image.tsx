import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { profile } from "@/data/profile";

export const alt =
  "Raj Aryan, software developer and engineering student at SLIET";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  const computer = await readFile(
    join(process.cwd(), "public/work/studio.png"),
  );
  return new ImageResponse(
    <div
      style={{
        display: "flex",
        background: "#f8f7f3",
        color: "#1c1d1b",
        width: "100%",
        height: "100%",
        alignItems: "center",
        paddingLeft: 70,
      }}
    >
      <div style={{ display: "flex", flexDirection: "column", width: 510 }}>
        <div style={{ display: "flex", fontSize: 26, color: "#585951" }}>
          rajaryandev.vercel.app
        </div>
        <div
          style={{
            display: "flex",
            fontSize: 104,
            fontWeight: 700,
            letterSpacing: -7,
            marginTop: 24,
          }}
        >
          {profile.displayName}
          <span style={{ color: "#fa5820" }}>.</span>
        </div>
        <div style={{ display: "flex", fontSize: 39, letterSpacing: -1 }}>
          Software Developer<span style={{ color: "#fa5820" }}>_</span>
        </div>
        <div style={{ display: "flex", fontSize: 25, marginTop: 42 }}>
          AI · Full-stack development · 3D
        </div>
      </div>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        width={615}
        height={480}
        src={"data:image/png;base64," + computer.toString("base64")}
        alt="Raj’s animated coding studio"
      />
    </div>,
    size,
  );
}
