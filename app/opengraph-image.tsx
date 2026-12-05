import { ImageResponse } from "next/og"
import { organization, siteStats, formatStat } from "@/lib/site-content"

// Social preview card (Facebook, WhatsApp, LinkedIn, X) used by every page unless a route adds its own.
export const alt = "Team555 Nepal: young people, working for a stronger Nepal"
export const size = { width: 1200, height: 630 }
export const contentType = "image/png"

// Brand colours from app/globals.css (oklch tokens converted to hex, since the OG renderer has no CSS variables).
const ink = "#13221a" // --foreground
const ivory = "#fbf9f4" // --background
const green = "#7fd38c" // --accent

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          background: ink,
          color: ivory,
          fontFamily: "Georgia, serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20, fontSize: 26, letterSpacing: 6, color: green, fontFamily: "sans-serif", fontWeight: 600 }}>
          <div style={{ width: 56, height: 2, background: green }} />
          TEAM555 NEPAL
        </div>
        <div style={{ display: "flex", flexDirection: "column", fontSize: 84, lineHeight: 1.05 }}>
          <span>Young people, working</span>
          <span>
            for a&nbsp;<span style={{ color: green, fontStyle: "" }}>stronger Nepal.</span>
          </span>
        </div>
        <div style={{ display: "flex", gap: 48, fontSize: 28, color: "rgba(251,249,244,0.75)", fontFamily: "sans-serif" }}>
          <span>Since {organization.founded}</span>
          <span>{formatStat(siteStats[0])} volunteers</span>
          <span>Bhaktapur</span>
        </div>
      </div>
    ),
    size,
  )
}
