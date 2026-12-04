import type { MetadataRoute } from "next"

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Muhammad Ali Jamal — Full-Stack Engineer",
    short_name: "Muhammad Ali",
    description:
      "Portfolio of Muhammad Ali Jamal, full-stack engineer specialising in TypeScript, React, Next.js and Node.",
    start_url: "/",
    display: "standalone",
    background_color: "#fafafa",
    theme_color: "#fafafa",
    orientation: "portrait-primary",
    icons: [
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
        purpose: "any",
      },
      {
        src: "/apple-icon",
        sizes: "180x180",
        type: "image/png",
        purpose: "any",
      },
    ],
    categories: ["business", "productivity", "technology"],
    lang: "en",
    dir: "ltr",
  }
}
