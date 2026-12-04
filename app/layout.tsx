import type React from "react"
import type { Metadata, Viewport } from "next"
import { GeistSans } from "geist/font/sans"
import { GeistMono } from "geist/font/mono"
import { Analytics } from "@vercel/analytics/next"
import { SpeedInsights } from "@vercel/speed-insights/next"
import "./globals.css"

const siteUrl = "https://theali.app"

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Muhammad Ali Jamal — Full-Stack Engineer",
    template: "%s — Muhammad Ali Jamal",
  },
  description:
    "Full-stack engineer in Karachi building product interfaces and the APIs behind them. TypeScript, React, Next.js, Node and PostgreSQL.",
  applicationName: "Muhammad Ali Jamal — Portfolio",
  authors: [{ name: "Muhammad Ali Jamal", url: siteUrl }],
  creator: "Muhammad Ali Jamal",
  publisher: "Muhammad Ali Jamal",
  keywords: [
    "Muhammad Ali Jamal",
    "full-stack engineer",
    "Next.js developer",
    "React developer",
    "TypeScript",
    "Node.js",
    "PostgreSQL",
    "Karachi",
    "Pakistan",
    "freelance developer",
    "product engineer",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: "Muhammad Ali Jamal",
    title: "Muhammad Ali Jamal — Full-Stack Engineer",
    description:
      "Product interfaces and the APIs behind them. TypeScript, React, Next.js, Node and PostgreSQL.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Muhammad Ali Jamal — Full-Stack Engineer",
    description: "Product interfaces and the APIs behind them. TypeScript, React, Next.js, Node & PostgreSQL.",
    creator: "@_roarax",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  icons: {
    icon: [
      { url: "/icon.svg", type: "image/svg+xml" },
      { url: "/icon", sizes: "32x32", type: "image/png" },
    ],
    shortcut: "/icon.svg",
    apple: "/apple-icon",
  },
  category: "technology",
  formatDetection: { email: false, address: false, telephone: false },
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fafafa" },
    { media: "(prefers-color-scheme: dark)", color: "#111517" },
  ],
  colorScheme: "light",
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${GeistSans.variable} ${GeistMono.variable}`}>
      <body>
        <noscript>
          <style>{`[data-reveal]{opacity:1!important;transform:none!important}[data-reveal-line]{transform:none!important}`}</style>
        </noscript>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-[#27272a] focus:px-4 focus:py-3 focus:font-mono focus:text-xs focus:uppercase focus:tracking-widest focus:text-white"
        >
          Skip to content
        </a>
        {children}
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  )
}
