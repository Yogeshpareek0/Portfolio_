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
          background: "#0e0f12",
          color: "#eceef2",
        }}
      >
        <div style={{ fontSize: 28, color: "#6e9bff" }}>{site.tagline}</div>
        <div style={{ fontSize: 96, fontWeight: 800, marginTop: 16 }}>{site.name}</div>
        <div style={{ fontSize: 34, marginTop: 24, color: "#a0a6b2", maxWidth: 900 }}>
          ASP.NET Core · Angular · SQL Server · Live CRM for 600+ dealers
        </div>
      </div>
    ),
    size,
  );
}
