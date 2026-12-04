import { ImageResponse } from "next/og"

export const size = { width: 180, height: 180 }
export const contentType = "image/png"

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#111517",
          color: "#fafafa",
          fontFamily: "sans-serif",
          fontSize: 78,
          fontWeight: 700,
          letterSpacing: "-0.06em",
          border: "4px solid #27272a",
        }}
      >
        <span>MA</span>
        <span style={{ color: "#ff5a00" }}>.</span>
      </div>
    ),
    size,
  )
}
