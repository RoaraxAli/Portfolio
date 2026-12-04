export const profile = {
  displayName: "Muhammad Ali",
  legalName: "Muhammad Ali Jamal",
  role: "Full-stack engineer",
  tagline: "Building web systems that hold up under load.",
  blurb:
    "I design and build product interfaces and the APIs behind them — TypeScript, React and Node, shipped to real users on real infrastructure.",
  location: "Karachi, Pakistan",
  timezone: "Asia/Karachi",
  coordinates: "24.8607° N, 67.0011° E",
  availability: "Available for projects",
  email: "roaraxyt@gmail.com",
  emailAlt: "ali@theali.app",
  phone: "+92 337 2491329",
  whatsapp: "https://wa.me/923372491329",
  github: "https://github.com/RoaraxAli",
  linkedin: "https://www.linkedin.com/in/roarax",
  instagram: "https://www.instagram.com/_roarax/",
  domain: "https://theali.app",
} as const

export type Project = {
  id: string
  index: string
  title: string
  category: string
  summary: string
  image: string
  tags: string[]
  stack: string
  status: "Live" | "Source"
  section?: "opensource" | "other"
  url?: string
  github?: string
  featured?: boolean
  createdAt?: string
}

export const fallbackProjects: Project[] = [
  {
    id: "mockrithm",
    index: "01",
    title: "Mockrithm",
    category: "Interview platform",
    summary:
      "A technical-interview workspace with code-execution playgrounds and structured review. The flagship build: product surface, API, database and deployment.",
    image: "/work/mockrithm.webp",
    tags: ["Next.js", "TypeScript", "PostgreSQL", "Full-stack"],
    stack: "Next.js 14 · TypeScript · PostgreSQL",
    status: "Live",
    url: "https://mockrithm.me",
    featured: true,
  },
  {
    id: "babyshop",
    index: "02",
    title: "BabyShop",
    category: "Commerce + AI",
    summary:
      "An e-commerce storefront for baby essentials with a custom AI assistant handling product questions around the clock.",
    image: "/work/babyshop.webp",
    tags: ["Next.js", "AI assistant", "Tailwind"],
    stack: "Next.js · React · Tailwind CSS",
    status: "Live",
    url: "https://web.babyshop.theali.app",
    github: "https://github.com/RoaraxAli/BabyShop",
  },
  {
    id: "tradehub",
    index: "03",
    title: "TradeHub",
    category: "Financial systems",
    summary:
      "Market-data tracking with live quotes, candlestick charts and trade analytics. Built around a streaming data model rather than a dashboard mock.",
    image: "/work/tradehub.webp",
    tags: ["React", "Node.js", "Financial APIs"],
    stack: "React · Node.js · Chart.js",
    status: "Source",
    github: "https://github.com/RoaraxAli/TradeHub",
  },
  {
    id: "aura",
    index: "04",
    title: "Aura Living",
    category: "Editorial commerce",
    summary:
      "A minimalist furniture catalog exploring architectural interiors, motion-led art direction and slow, deliberate browsing.",
    image: "/work/aura.webp",
    tags: ["Next.js", "Framer Motion", "Art direction"],
    stack: "Next.js · Framer Motion",
    status: "Live",
    url: "https://aura-pi-beryl.vercel.app",
    github: "https://github.com/RoaraxAli/Aura",
  },
  {
    id: "decorvista",
    index: "05",
    title: "DecorVista",
    category: "Interior showcase",
    summary:
      "An interior-visualisation portal where clients compare finishes and room styles, then request custom styling in place.",
    image: "/work/decorvista.webp",
    tags: ["React", "Tailwind", "E-commerce"],
    stack: "React · Tailwind CSS",
    status: "Source",
    github: "https://github.com/RoaraxAli/DecorVista",
  },
  {
    id: "furshield",
    index: "06",
    title: "FurShield",
    category: "Pet health",
    summary:
      "Wellness tracking, vaccination scheduling and an emergency vet helpline in one mobile-first application.",
    image: "/work/furshield.webp",
    tags: ["Full-stack", "React", "MongoDB"],
    stack: "React · Node.js · MongoDB",
    status: "Source",
    github: "https://github.com/RoaraxAli/Fur_shield",
  },
  {
    id: "ebooks",
    index: "07",
    title: "E-Books",
    category: "Digital library",
    summary:
      "A reading platform for browsing, purchasing and consuming digital books — catalog, reader and account flows end to end.",
    image: "/work/ebooks.webp",
    tags: ["React", "Node.js", "E-commerce"],
    stack: "React · Node.js · MongoDB",
    status: "Source",
    github: "https://github.com/RoaraxAli/Ebooks",
  },
  {
    id: "eyeonic",
    index: "08",
    title: "Eyeonic",
    category: "Eyewear commerce",
    summary:
      "An eyewear storefront with product discovery, try-on friendly imagery and a streamlined checkout.",
    image: "/work/eyeonic.webp",
    tags: ["React", "Tailwind", "E-commerce"],
    stack: "React · Tailwind CSS",
    status: "Source",
    github: "https://github.com/RoaraxAli/Eyeonic",
  },
  {
    id: "greenleafs",
    index: "09",
    title: "GreenLeafs",
    category: "Nursery & plants",
    summary:
      "A plant and nursery catalog with care guides, cart and order management for a growing retail business.",
    image: "/work/greenleafs.webp",
    tags: ["React", "Node.js", "MongoDB"],
    stack: "React · Node.js · MongoDB",
    status: "Source",
    github: "https://github.com/RoaraxAli/GreenLeaf",
  },
  {
    id: "artgallery",
    index: "10",
    title: "ArtGallery",
    category: "Gallery showcase",
    summary:
      "A gallery-style showcase for browsing and presenting artwork — layout and presentation focused.",
    image: "/work/artgallery.webp",
    tags: ["HTML", "CSS", "JavaScript"],
    stack: "HTML · CSS · JavaScript",
    status: "Source",
    github: "https://github.com/RoaraxAli/ArtGallery",
  },
  {
    id: "karachisafar",
    index: "11",
    title: "KarachiSafar",
    category: "City guide",
    summary:
      "A Karachi-focused travel and city guide — routes, spots and local recommendations (work in progress).",
    image: "/work/karachisafar.webp",
    tags: ["TypeScript", "React"],
    stack: "TypeScript · React",
    status: "Source",
    github: "https://github.com/RoaraxAli/KarachiSafar",
  },
  {
    id: "indeedairplane",
    index: "12",
    title: "IndeedAirplane",
    category: "Flight booking",
    summary:
      "A flight search and booking interface exploring airline data and reservation flows.",
    image: "/work/indeedairplane.webp",
    tags: ["JavaScript", "React"],
    stack: "JavaScript · React",
    status: "Source",
    github: "https://github.com/RoaraxAli/IndeedAirplane",
  },
  {
    id: "hypixel2dview",
    index: "13",
    title: "Hypixel 2D View",
    category: "Game tooling",
    summary:
      "A 2D viewer for Hypixel game data and stats — a focused utility for players.",
    image: "/work/hypixel2dview.webp",
    tags: ["JavaScript"],
    stack: "JavaScript",
    status: "Source",
    github: "https://github.com/RoaraxAli/Hypixel-2d-view",
  },
  {
    id: "pathseeker",
    index: "14",
    title: "Pathseeker",
    category: "Pathfinding tool",
    summary:
      "A pathfinding visualiser and routing utility built with TypeScript.",
    image: "/work/pathseeker.webp",
    tags: ["TypeScript"],
    stack: "TypeScript",
    status: "Source",
    github: "https://github.com/RoaraxAli/Pathseeker",
  },
]

export const capabilities = [
  {
    index: "A",
    title: "Frontend engineering",
    body:
      "Component systems, design tokens and animation that survive contact with real content. Server rendering where it matters, client state only where it earns its place.",
    tags: ["TypeScript", "React", "Next.js", "Tailwind", "Framer Motion"],
  },
  {
    index: "B",
    title: "Backend & data",
    body:
      "REST services, authentication, schemas and the boring reliability work. I model data before I write the endpoint.",
    tags: ["Node.js", "Express", "PHP", "PostgreSQL", "MongoDB"],
  },
  {
    index: "C",
    title: "Cloud & delivery",
    body:
      "Containerised deployments, Linux servers, DNS and release pipelines. I own the path from local build to production URL.",
    tags: ["Docker", "Oracle OCI", "Linux", "Vercel", "CI/CD"],
  },
  {
    index: "D",
    title: "Interface craft",
    body:
      "Typography, spacing and motion used as structure rather than decoration. Accessible by default, fast on the devices people actually hold.",
    tags: ["Design systems", "Motion", "Accessibility", "Performance"],
  },
]

export const principles = [
  {
    index: "01",
    title: "Ship the whole thing",
    body:
      "A feature is not done at the demo. Auth, error states, empty states, deployment and the second visit are part of the brief.",
  },
  {
    index: "02",
    title: "Interfaces are engineering",
    body:
      "Spacing ratios, type scales and motion curves are decisions with constraints — treated with the same rigour as an API contract.",
  },
  {
    index: "03",
    title: "Performance is a feature",
    body:
      "The fastest interaction is the one that does not need to happen. I cut weight before I add polish.",
  },
]

export const experience = [
  {
    period: "2024 — 2025",
    role: "Junior Web Developer",
    company: "Blaxx Design",
    detail:
      "Built client web applications in React, Node.js and PHP; owned requirements, delivery and handover.",
  },
  {
    period: "2023 — 2024",
    role: "Graphics Designer",
    company: "Icon Studio 18",
    detail:
      "Produced brand identities and visual systems while managing client relationships and project roadmaps.",
  },
]

export const education = [
  {
    period: "2025 — now",
    degree: "BS Computer Science",
    institution: "Sindh Madressatul Islam University",
    detail: "Algorithms, data structures and computational theory.",
    status: "In progress",
  },
  {
    period: "2024 — now",
    degree: "ACCP",
    institution: "Aptech Computer Education",
    detail: "Certified computer professional programme — software engineering track.",
    status: "In progress",
  },
  {
    period: "2022 — 2024",
    degree: "HSC, Pre-Engineering",
    institution: "Govt. College for Men",
    detail: "Pre-engineering discipline.",
    status: "Completed",
  },
]

export const stack = [
  "TypeScript",
  "React",
  "Next.js",
  "Node.js",
  "Express",
  "PHP",
  "PostgreSQL",
  "MongoDB",
  "Tailwind CSS",
  "Framer Motion",
  "Docker",
  "Oracle Cloud",
  "Linux",
  "Vercel",
  "Git",
]

export const sections = [
  { id: "work", label: "Work", number: "01" },
  { id: "approach", label: "Approach", number: "02" },
  { id: "capabilities", label: "Capabilities", number: "03" },
  { id: "background", label: "Background", number: "04" },
  { id: "contact", label: "Contact", number: "05" },
] as const
