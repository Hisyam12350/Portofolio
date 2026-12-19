import { ImageResponse } from "next/og";
import { portfolioData } from "@/data/portfolio";

export const alt = `${portfolioData.profile.name} — ${portfolioData.profile.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  const { profile } = portfolioData;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#faf6f0",
          padding: 72,
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div
            style={{
              width: 18,
              height: 18,
              borderRadius: 9,
              background: "#4a7c59",
              display: "flex",
            }}
          />
          <span
            style={{
              fontSize: 24,
              letterSpacing: 2,
              color: "#705c30",
            }}
          >
            PORTFOLIO · {profile.role.toUpperCase()}
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div
            style={{
              fontSize: 86,
              fontWeight: 800,
              color: "#2e3230",
              lineHeight: 1.05,
              letterSpacing: -2,
            }}
          >
            {profile.name}
          </div>
          <div style={{ fontSize: 32, color: "#4a7c59" }}>
            Web & mobile applications, built with care.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontSize: 22,
            color: "#6b6358",
          }}
        >
          <span>{profile.location}, Indonesia</span>
          <span>{profile.githubUrl.replace("https://", "")}</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
