import { ImageResponse } from "next/og"

export const alt = "Muhammad Ali Jamal — Full-Stack Engineer"
export const size = { width: 1200, height: 630 }
export const contentType = "image/png"

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#fafafa",
          color: "#27272a",
          padding: "56px 64px",
          border: "1px solid #969696",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div style={{ display: "flex", fontSize: 22, letterSpacing: "0.18em", color: "#52525b" }}>
            PORTFOLIO — 2026
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <div style={{ width: 10, height: 10, background: "#ff5a00" }} />
            <div style={{ display: "flex", fontSize: 20, letterSpacing: "0.16em", color: "#52525b" }}>
              OPEN TO WORK
            </div>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontSize: 132, fontWeight: 700, letterSpacing: "-0.05em", lineHeight: 1 }}>
            Muhammad Ali
            <span style={{ color: "#ff5a00" }}>.</span>
          </div>
          <div style={{ display: "flex", marginTop: 24, fontSize: 30, color: "#52525b" }}>
            Full-stack engineer — product interfaces and the APIs behind them.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            borderTop: "1px solid #d4d4d8",
            paddingTop: 24,
            fontSize: 20,
            letterSpacing: "0.14em",
            color: "#71717a",
          }}
        >
          <span>KARACHI, PAKISTAN</span>
          <span>THEALI.APP</span>
          <span>TYPESCRIPT · NEXT.JS · NODE</span>
        </div>
      </div>
    ),
    size,
  )
}
