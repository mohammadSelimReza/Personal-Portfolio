import { ImageResponse } from "next/og";

export const size = { width: 32, height: 32 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#080c19",
          color: "#f4c77b",
          fontSize: 16,
          fontWeight: 700,
          letterSpacing: 1,
          borderRadius: 6,
        }}
      >
        SR
      </div>
    ),
    size,
  );
}
