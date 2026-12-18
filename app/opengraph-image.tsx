import { ImageResponse } from "next/og";

export const alt = "Selim Reza, backend and AI engineer for small health-tech and AI teams";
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
          padding: "80px",
          background: "#080c19",
          color: "#efe9dc",
        }}
      >
        <div style={{ fontSize: 26, letterSpacing: 6, color: "#f4c77b" }}>SELIM REZA · BACKEND &amp; AI ENGINEER</div>
        <div style={{ marginTop: 28, fontSize: 64, fontWeight: 700, lineHeight: 1.1 }}>
          Backend and AI help for small health-tech and AI teams.
        </div>
        <div style={{ marginTop: 32, fontSize: 28, color: "#b9bfcf" }}>
          Django · FastAPI · PostgreSQL · AWS · LLM features · Contract work
        </div>
        <div style={{ marginTop: 40, fontSize: 24, color: "#9ff0e4" }}>portfolio.selimreza.cloud</div>
      </div>
    ),
    size,
  );
}
