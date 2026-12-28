import { ImageResponse } from "next/og";
import { profile } from "@/content/profile";

export function GET() {
  return new ImageResponse(
    <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", width: "100%", height: "100%", padding: 92, background: "#09090b", color: "#fafafa" }}>
      <div style={{ display: "flex", fontSize: 118, letterSpacing: -6 }}>{profile.name}<span style={{ color: "#34d399" }}>.</span></div>
      <div style={{ fontSize: 56, color: "#a1a1aa" }}>{profile.title}</div>
      <div style={{ fontSize: 30, marginTop: 80, color: "#34d399" }}>{profile.location}</div>
    </div>,
    { width: 1200, height: 630 },
  );
}
