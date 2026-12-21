import { ImageResponse } from "next/og";
import { site } from "@/data/portfolio";

export const alt = `${site.name} — ${site.title}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: 80,
          background: "linear-gradient(135deg,#07090f 0%,#14182e 100%)",
          color: "#e8ecf5",
        }}
      >
        <div style={{ fontSize: 28, color: "#22d3ee" }}>{site.tagline}</div>
        <div style={{ fontSize: 96, fontWeight: 800, marginTop: 16 }}>{site.name}</div>
        <div style={{ fontSize: 34, marginTop: 24, color: "#949eb4", maxWidth: 900 }}>
          ASP.NET Core · Angular · SQL Server · Live CRM for 600+ dealers
        </div>
      </div>
    ),
    size,
  );
}
