"use client"

import Image from "next/image"
import { useCallback, useRef, useState } from "react"
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion"
import { ArrowUpRight, Github } from "lucide-react"
import type { Project } from "@/lib/content"
import { Reveal } from "./reveal"
import { WordReveal } from "./word-reveal"

function StatusTag({ status }: { status: Project["status"] }) {
  return (
    <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[#52525b]">
      <span
        className={`inline-block h-1 w-1 rounded-full ${
          status === "Live" ? "bg-[#ff5a00]" : "bg-[#969696]"
        }`}
      />
      {status === "Live" ? "Live" : "Source"}
    </span>
  )
}

function Featured({ project }: { project: Project }) {
  const reduce = useReducedMotion()
  const cardRef = useRef<HTMLAnchorElement>(null)
  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ["start end", "end start"],
  })
  const imageY = useTransform(scrollYProgress, [0, 1], ["-5%", "5%"])

  return (
    <Reveal className="mt-14">
      <article className="grid gap-8 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-7">
          <a
            ref={cardRef}
            href={project.url ?? project.github}
            target="_blank"
            rel="noopener noreferrer"
            data-cursor="open"
            className="group block border border-[#969696] bg-white transition-shadow duration-200 hover:shadow-[8px_8px_0_rgba(150,150,150,0.14)]"
          >
            <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-[#d4d4d8] bg-[#f4f4f5]">
              <motion.div
                style={{ y: reduce ? 0 : imageY }}
                className="absolute inset-[-6%]"
              >
                <Image
                  src={project.image}
                  alt={`${project.title} — ${project.category}`}
                  fill
                  sizes="(min-width: 1024px) 700px, 100vw"
                  priority
                  className="object-cover object-top transition-transform duration-300 ease-out motion-reduce:transition-none group-hover:scale-[1.03]"
                />
              </motion.div>
            </div>
            <div className="flex items-center justify-between px-4 py-3">
              <span className="mono-label">Flagship build</span>
              <span className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[#27272a]">
                Open site
                <ArrowUpRight className="h-3 w-3" strokeWidth={2} />
              </span>
            </div>
          </a>
        </div>

        <div className="flex flex-col justify-between lg:col-span-5">
          <div>
            <div className="flex items-center justify-between border-b border-[#d4d4d8] pb-3">
              <span className="mono-label">{project.category}</span>
              <StatusTag status={project.status} />
            </div>

            <a
              href={project.url ?? project.github}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="open"
              className="group/title block"
            >
              <h3 className="display mt-5 text-4xl text-[#27272a] transition-colors group-hover/title:text-[#ff5a00] sm:text-5xl">
                {project.title}
                <ArrowUpRight
                  className="ml-2 inline-block h-6 w-6 -translate-y-1 text-[#969696] transition-all duration-200 group-hover/title:-translate-y-2 group-hover/title:translate-x-1 group-hover/title:text-[#ff5a00]"
                  strokeWidth={1.75}
                />
              </h3>
            </a>

            <p className="mt-4 text-sm leading-relaxed text-[#52525b] sm:text-[15px]">
              {project.summary}
            </p>

            {project.tags.length > 0 && (
              <div className="mt-5 flex flex-wrap gap-1.5">
                {project.tags.map((tag) => (
                  <span key={tag} className="tag-chip">
                    {tag}
                  </span>
                ))}
              </div>
            )}

            <dl className="mt-6 border-t border-[#d4d4d8]">
              <div className="flex items-baseline justify-between gap-6 border-b border-[#d4d4d8] py-3">
                <dt className="mono-label">Scope</dt>
                <dd className="text-right text-[12px] text-[#27272a]">
                  Interface · API · database · deploy
                </dd>
              </div>
              <div className="flex items-baseline justify-between gap-6 border-b border-[#d4d4d8] py-3">
                <dt className="mono-label">Stack</dt>
                <dd className="text-right text-[12px] text-[#27272a]">{project.stack}</dd>
              </div>
              <div className="flex items-baseline justify-between gap-6 border-b border-[#d4d4d8] py-3">
                <dt className="mono-label">Status</dt>
                <dd className="text-right text-[12px] text-[#27272a]">
                  {project.status === "Live" ? "Live — public" : "Source — public"}
                </dd>
              </div>
            </dl>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-[#d4d4d8] pt-5">
            <a
              href={project.url ?? project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
            >
              {project.url ? `Visit ${project.title}` : `View ${project.title}`}
              <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} />
            </a>
            {project.url && project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-ghost"
              >
                <Github className="h-4 w-4" strokeWidth={1.75} />
                Source
              </a>
            )}
          </div>
        </div>
      </article>
    </Reveal>
  )
}

export function Work({ projects }: { projects: Project[] }) {
  const [hovered, setHovered] = useState<Project | null>(null)
  const previewRef = useRef<HTMLDivElement>(null)
  const canHover = useRef(false)

  const onMove = useCallback((e: React.MouseEvent) => {
    if (!previewRef.current || !canHover.current) return
    const { innerWidth, innerHeight } = window
    const x = Math.max(16, Math.min(e.clientX + 24, innerWidth - 344))
    const y = Math.max(16, Math.min(e.clientY - 110, innerHeight - 260))
    previewRef.current.style.transform = `translate3d(${x}px, ${y}px, 0)`
  }, [])

  const featured = projects.find((p) => p.featured) ?? projects[0]
  const rest = projects.filter((p) => p.id !== featured.id)
  const openSourceProjects = rest
    .filter((p) => (p.section ? p.section === "opensource" : p.status !== "Live"))
    .slice(0, 4)
  const otherProjects = rest
    .filter((p) => (p.section ? p.section === "other" : p.status === "Live"))
    .slice(0, 4)
  const displayedCount = 1 + openSourceProjects.length + otherProjects.length

  return (
    <section id="work" className="relative scroll-mt-16">
      <div className="shell relative py-16 sm:py-24">
        <span
          aria-hidden="true"
          className="pointer-events-none absolute right-4 top-8 select-none font-mono text-[clamp(6rem,14vw,11rem)] font-bold leading-none tracking-[-0.05em] text-[#27272a]/[0.04]"
        >
          {displayedCount}
        </span>
        <div className="grid gap-6 border-b border-[#d4d4d8] pb-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="eyebrow flex items-center gap-3 text-[#71717a]">
              <span className="text-[#ff5a00]">01</span>
              <span className="h-px w-8 bg-[#969696]" aria-hidden="true" />
              Selected work
            </p>
            <WordReveal
              as="h2"
              text={`${displayedCount} builds, one standard.`}
              className="display mt-4 max-w-[12ch] text-[clamp(2.2rem,4.6vw,3.8rem)] text-[#27272a]"
            />
          </div>
          <div className="flex flex-col justify-end lg:col-span-5">
            <Reveal y={12}>
              <p className="max-w-md text-sm leading-relaxed text-[#52525b]">
                Products I designed, engineered and shipped — from a full interview platform to
                commerce, market data and editorial storefronts. Every link is live or points at the
                source.
              </p>
            </Reveal>
          </div>
        </div>

        <Featured project={featured} />

        <div
          className="mt-16"
          onMouseEnter={() => {
            canHover.current = window.matchMedia("(pointer: fine)").matches
          }}
          onMouseLeave={() => setHovered(null)}
          onMouseMove={onMove}
        >
          {[
            {
              id: "opensource",
              code: "01.A",
              title: "Open Source Projects",
              items: openSourceProjects,
              suffix: "repos",
            },
            {
              id: "other-projects",
              code: "01.B",
              title: "Other Projects",
              items: otherProjects,
              suffix: "live",
            },
          ].map((group, groupIdx) => (
            <div
              key={group.id}
              id={group.id}
              className={`scroll-mt-20 border-t border-[#969696] ${groupIdx > 0 ? "mt-12" : ""}`}
            >
              <div className="flex items-center justify-between border-b border-[#d4d4d8] bg-[#fafafa] py-4">
                <h3 className="flex items-center gap-3 font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#27272a]">
                  <span className="text-[#ff5a00]">{group.code}</span>
                  <span className="h-px w-4 bg-[#969696]" aria-hidden="true" />
                  {group.title}
                </h3>
                <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#71717a]">
                  {group.items.length} {group.suffix}
                </span>
              </div>
              {group.items.length === 0 ? (
                <p className="border-b border-[#d4d4d8] py-6 font-mono text-[11px] uppercase tracking-[0.14em] text-[#71717a]">
                  No repositories tagged in this group yet.
                </p>
              ) : (
                group.items.map((project, i) => (
                  <Reveal key={project.id} delay={i * 0.04}>
                    <a
                      href={project.url ?? project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      onMouseEnter={() => {
                        if (canHover.current) setHovered(project)
                      }}
                      data-cursor="open"
                      className="group grid grid-cols-12 items-baseline gap-3 border-b border-[#d4d4d8] border-l-2 border-l-transparent py-6 pl-2 pr-2 transition-all duration-150 hover:border-l-[#ff5a00] hover:bg-white sm:gap-6 sm:py-7 sm:pl-3"
                    >
                      <span className="col-span-2 font-mono text-[11px] tabular-nums tracking-[0.12em] text-[#71717a] transition-colors group-hover:text-[#ff5a00] sm:col-span-1">
                        {String(i + 1).padStart(2, "0")}
                      </span>

                      <div className="col-span-10 sm:col-span-4">
                        <h4 className="text-xl font-bold tracking-[-0.03em] text-[#27272a] transition-transform duration-200 ease-out motion-reduce:transition-none group-hover:translate-x-1 sm:text-2xl">
                          {project.title}
                        </h4>
                        <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.14em] text-[#71717a]">
                          {project.category}
                        </p>
                      </div>

                      <p className="col-span-10 col-start-3 mt-2 max-w-md text-[13px] leading-relaxed text-[#52525b] sm:col-span-4 sm:col-start-auto sm:mt-0">
                        {project.summary}
                      </p>

                      <div className="col-span-10 col-start-3 mt-2 flex items-center justify-between sm:col-span-3 sm:col-start-auto sm:mt-0 sm:justify-end sm:gap-5">
                        <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#71717a]">
                          {project.stack}
                        </span>
                        <StatusTag status={project.status} />
                        <ArrowUpRight
                          className="h-4 w-4 text-[#969696] transition-all duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#27272a]"
                          strokeWidth={1.75}
                        />
                      </div>

                      {/* mobile thumbnail */}
                      <div className="col-span-10 col-start-3 mt-4 border border-[#d4d4d8] sm:hidden">
                        <div className="relative aspect-[16/9] w-full overflow-hidden">
                          <Image
                            src={project.image}
                            alt={project.title}
                            fill
                            sizes="100vw"
                            className="object-cover object-top"
                          />
                        </div>
                      </div>
                    </a>
                  </Reveal>
                ))
              )}
            </div>
          ))}
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#71717a]">
            {projects.length} public repositories — older experiments live on GitHub
          </p>
          <a
            href="https://github.com/RoaraxAli"
            target="_blank"
            rel="noopener noreferrer"
            className="link-underline flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-[#27272a]"
          >
            <Github className="h-3.5 w-3.5" strokeWidth={1.75} />
            github.com/RoaraxAli
          </a>
        </div>
      </div>

      {/* cursor-follow preview */}
      <div
        ref={previewRef}
        aria-hidden="true"
        className={`pointer-events-none fixed left-0 top-0 z-40 hidden w-[320px] transition-opacity duration-150 lg:block ${
          hovered ? "opacity-100" : "opacity-0"
        }`}
      >
        <div className="hard-sm border border-[#969696] bg-white p-1.5">
          <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#f4f4f5]">
            {hovered && (
              <Image
                src={hovered.image}
                alt=""
                fill
                sizes="320px"
                className="object-cover object-top"
              />
            )}
          </div>
          <div className="flex items-center justify-between px-1 pb-0.5 pt-2">
            <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-[#71717a]">
              {hovered?.title}
            </span>
            <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-[#27272a]">
              {hovered?.status === "Live" ? "Open" : "Source"}
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}
