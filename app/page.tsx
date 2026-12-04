import { BootProvider } from "@/components/site/boot"
import { Nav } from "@/components/site/nav"
import { SmoothScroll } from "@/components/site/smooth-scroll"
import { Cursor } from "@/components/site/cursor"
import { ScrollProgress } from "@/components/site/scroll-progress"
import { Hero } from "@/components/site/hero"
import { ShapeDivider } from "@/components/site/shape-divider"
import { Ticker } from "@/components/site/ticker"
import { Work } from "@/components/site/work"
import { Approach } from "@/components/site/approach"
import { Capabilities } from "@/components/site/capabilities"
import { Background } from "@/components/site/background"
import { Contact } from "@/components/site/contact"
import { Footer } from "@/components/site/footer"
import { profile, fallbackProjects, type Project } from "@/lib/content"

const DISPLAY_NAME: Record<string, string> = {
  Mockrithm: "Mockrithm",
  BabyShop: "BabyShop",
  TradeHub: "TradeHub",
  Aura: "Aura Living",
  DecorVista: "DecorVista",
  Fur_shield: "FurShield",
  E_Books: "E-Books",
  EyeOnic: "Eyeonic",
  GreenLeaf: "GreenLeafs",
  ArtGallery: "ArtGallery",
  KarachiSafar: "KarachiSafar",
  IndeedAirplane: "IndeedAirplane",
  "Hypixel-2d-view": "Hypixel 2D View",
  Pathseeker: "Pathseeker",
}

function prettify(name: string): string {
  return name.replace(/[_-]+/g, " ").replace(/\\b\\w/g, (c) => c.toUpperCase())
}

const COVER_MAP: Record<string, string> = {
  Mockrithm: "/work/mockrithm.webp",
  BabyShop: "/work/babyshop.webp",
  TradeHub: "/work/tradehub.webp",
  Aura: "/work/aura.webp",
  DecorVista: "/work/decorvista.webp",
  Fur_shield: "/work/furshield.webp",
  E_Books: "/work/ebooks.webp",
  EyeOnic: "/work/eyeonic.webp",
  GreenLeaf: "/work/greenleafs.webp",
  ArtGallery: "/work/artgallery.webp",
  KarachiSafar: "/work/karachisafar.webp",
  IndeedAirplane: "/work/indeedairplane.webp",
  "Hypixel-2d-view": "/work/hypixel2dview.webp",
  Pathseeker: "/work/pathseeker.webp",
}

async function getProjects(): Promise<Project[]> {
  try {
    const headers: Record<string, string> = { Accept: "application/vnd.github+json" }
    if (process.env.GITHUB_TOKEN) {
      headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`
    }

    const res = await fetch(
      "https://api.github.com/users/RoaraxAli/repos?per_page=100&sort=updated",
      {
        cache: "no-store",
        headers,
      },
    )
    if (!res.ok) throw new Error(`GitHub API ${res.status}`)
    const repos = (await res.json()) as Array<Record<string, unknown>>

    const nonForks = repos
      .filter((r) => !r.fork && r.name !== "RoaraxAli" && !r.archived)
      .sort((a, b) =>
        String(b.created_at ?? "").localeCompare(String(a.created_at ?? "")),
      )

    return nonForks.map((r, i) => {
      const name = String(r.name)
      const cover =
        COVER_MAP[name] ??
        `https://opengraph.githubassets.com/1/RoaraxAli/${name}`
      const topics = Array.isArray(r.topics) ? (r.topics as string[]) : []
      const language = (r.language as string | null) ?? null

      const rawDesc = ((r.description as string | null) ?? "").trim()
      const hasOpenSource = /#opensource\b/i.test(rawDesc)
      const hasOthers = /#others?\b/i.test(rawDesc)
      const cleanDesc = rawDesc
        .replace(/#(opensource|others?)\b/gi, "")
        .replace(/\s{2,}/g, " ")
        .trim()

      return {
        id: name.toLowerCase().replace(/[^a-z0-9]/g, "-"),
        index: String(i + 1).padStart(2, "0"),
        title: DISPLAY_NAME[name] ?? prettify(name),
        category: topics[0]
          ? topics[0].replace(/-/g, " ")
          : language ?? "Project",
        summary:
          cleanDesc ||
          `${language ? `${language} repository` : "Public repository"} — view source and details on GitHub.`,
        image: cover,
        tags: [language, ...topics].filter(Boolean).slice(0, 5) as string[],
        stack: [language, ...topics.slice(0, 2)].filter(Boolean).join(" · ") || "—",
        status: r.homepage ? "Live" : "Source",
        section: hasOthers ? "other" : hasOpenSource ? "opensource" : r.homepage ? "other" : "opensource",
        url: (r.homepage as string) || undefined,
        github: r.html_url as string,
        featured: name === "Mockrithm",
        createdAt: r.created_at as string,
      } satisfies Project
    })
  } catch {
    return fallbackProjects
  }
}

const jsonLd = (projects: Project[]) => ({
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${profile.domain}/#person`,
      name: profile.legalName,
      alternateName: profile.displayName,
      url: profile.domain,
      email: `mailto:${profile.email}`,
      telephone: profile.phone,
      jobTitle: "Full-Stack Engineer",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Karachi",
        addressCountry: "PK",
      },
      alumniOf: [
        { "@type": "CollegeOrUniversity", name: "Sindh Madressatul Islam University" },
        { "@type": "EducationalOrganization", name: "Aptech Computer Education" },
      ],
      sameAs: [profile.github, profile.linkedin, profile.instagram],
      knowsAbout: [
        "TypeScript",
        "React",
        "Next.js",
        "Node.js",
        "PostgreSQL",
        "MongoDB",
        "Docker",
        "Oracle Cloud Infrastructure",
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${profile.domain}/#website`,
      url: profile.domain,
      name: `${profile.legalName} — Full-Stack Engineer`,
      publisher: { "@id": `${profile.domain}/#person` },
    },
    {
      "@type": "ItemList",
      name: "Selected Projects",
      itemListElement: projects.slice(0, 9).map((project, idx) => ({
        "@type": "ListItem",
        position: idx + 1,
        url: project.url ?? project.github,
        name: project.title,
        description: project.summary,
      })),
    },
  ],
})

export const dynamic = "force-dynamic"

export default async function Page() {
  const projects = await getProjects()

  return (
    <BootProvider>
      <SmoothScroll />
      <Cursor />
      <ScrollProgress />
      <Nav />
      <main id="main">
        <Hero />
        <ShapeDivider from="#fafafa" to="#111517" />
        <Ticker />
        <ShapeDivider from="#111517" to="#fafafa" />
        <Work projects={projects} />
        <ShapeDivider from="#fafafa" to="#111517" />
        <Approach />
        <ShapeDivider from="#111517" to="#fafafa" />
        <Capabilities />
        <Background />
        <Contact />
        <ShapeDivider from="#fafafa" to="#111517" />
      </main>
      <Footer />

      <script
        type="application/ld+json"
        // eslint-disable-next-line react/no-danger
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd(projects)) }}
      />

      {/* Static, crawlable project index for search engines and no-JS readers */}
      <noscript>
        <ul>
          {projects.map((project) => (
            <li key={project.id}>
              <a href={project.url ?? project.github}>{project.title}</a> — {project.summary}
            </li>
          ))}
        </ul>
      </noscript>
    </BootProvider>
  )
}
