import { ImageResponse } from "next/og";
import { site } from "@/lib/site";

export const alt = `${site.name}, ${site.jobTitle}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center",
          padding: 90, background: "#f6f3ec", color: "#2b1b17",
        }}
      >
        <div style={{ fontSize: 40, opacity: 0.7 }}>Hi, I’m</div>
        <div style={{ fontSize: 150, fontWeight: 900, letterSpacing: -4, lineHeight: 1 }}>{site.name}</div>
        <div style={{ fontSize: 44, marginTop: 28, opacity: 0.8 }}>{`${site.jobTitle} · I design it, then I build it`}</div>
      </div>
    ),
    size,
  );
}
