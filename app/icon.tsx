import { ImageResponse } from "next/og"

export const size = { width: 32, height: 32 }
export const contentType = "image/png"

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
          background: "#111517",
          color: "#fafafa",
          fontFamily: "sans-serif",
          fontSize: 14,
          fontWeight: 700,
          letterSpacing: "-0.06em",
        }}
      >
        <span>MA</span>
        <span style={{ color: "#ff5a00" }}>.</span>
      </div>
    ),
    size,
  )
}
