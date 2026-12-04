"use client"

import Image from "next/image"
import { ArrowDown, ArrowUpRight, Briefcase } from "lucide-react"
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion"
import { Clock } from "./clock"
import { MaskLine, Reveal } from "./reveal"
import { Magnetic } from "./magnetic"
import { useBooted } from "./boot"
import { profile } from "@/lib/content"

const SPEC = [
  { label: "Role", value: profile.role, compact: false },
  { label: "Focus", value: "Product interfaces · APIs", compact: false },
  { label: "Stack", value: "TypeScript / React / Node", compact: false },
  { label: "Status", value: profile.availability, accent: true, compact: true },
  { label: "Base", value: profile.location, compact: true },
]

export function Hero() {
  const reduce = useReducedMotion()
  const ready = useBooted()
  const { scrollY } = useScroll()
  const y = useTransform(scrollY, [0, 700], [0, reduce ? 0 : 70])
  const fade = useTransform(scrollY, [0, 620], [1, reduce ? 1 : 0.45])

  return (
    <section id="top" className="relative overflow-x-clip border-b border-[#d4d4d8]">
      <div className="grid-bg pointer-events-none absolute inset-0" aria-hidden="true" />
      <div
        className="pointer-events-none absolute inset-y-0 left-1/2 hidden w-px bg-[#d4d4d8]/60 lg:block"
        aria-hidden="true"
      />

      <div className="shell relative">
        <motion.div
          style={{ y, opacity: fade }}
          className="grid gap-10 pt-10 pb-10 sm:pt-14 sm:pb-16 lg:grid-cols-12 lg:gap-0 lg:pt-16 lg:pb-20"
        >
          {/* headline */}
          <div className="lg:col-span-8 lg:pr-12">
            <h1 className="display text-[clamp(3.4rem,9vw,7.6rem)] text-[#27272a]">
              <MaskLine active={ready}>Muhammad</MaskLine>
              <MaskLine delay={0.08} active={ready}>
                Ali<span className="text-[#ff5a00]">.</span>
              </MaskLine>
            </h1>

            <motion.div
              aria-hidden="true"
              initial={reduce ? false : { scaleX: 0 }}
              animate={{ scaleX: ready ? 1 : 0 }}
              transition={{ duration: 1, delay: ready ? 0.55 : 0, ease: [0.16, 1, 0.3, 1] }}
              className="mt-8 h-px w-full origin-left bg-[#969696]"
            />

            <div className="mt-8 max-w-xl">
              <MaskLine delay={0.18} active={ready}>
                <p className="text-lg font-medium leading-snug tracking-[-0.01em] text-[#27272a] sm:text-2xl">
                  {profile.tagline}
                </p>
              </MaskLine>
              <Reveal delay={0.24} y={10}>
                <p className="mt-4 text-sm leading-relaxed text-[#52525b] sm:text-base">
                  {profile.blurb}
                </p>
              </Reveal>
            </div>

            <Reveal
              delay={0.3}
              y={10}
              className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center"
            >
              <Magnetic className="w-full sm:w-auto">
                <a href="#work" className="btn-primary w-full sm:w-auto">
                  Selected work
                  <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} />
                </a>
              </Magnetic>
              <Magnetic className="w-full sm:w-auto" strength={0.2}>
                <a href="#contact" className="btn-ghost w-full sm:w-auto">
                  Start a project
                </a>
              </Magnetic>
            </Reveal>
          </div>

          {/* spec sheet */}
          <aside className="lg:col-span-4 lg:border-l lg:border-[#d4d4d8] lg:pl-10">
            <Reveal y={12}>
              <div className="flex items-center justify-between">
                <h2 className="eyebrow text-[#71717a]">Spec sheet</h2>
                <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#71717a]">
                  V.2026
                </span>
              </div>

              <dl className="mt-5 border-t border-[#d4d4d8]">
                {SPEC.map((row, i) => (
                  <motion.div
                    key={row.label}
                    initial={reduce ? false : { opacity: 0, x: 14 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: 0.35 + i * 0.06, ease: [0.16, 1, 0.3, 1] }}
                    className={`${row.compact ? "flex" : "hidden sm:flex"} items-baseline justify-between gap-4 border-b border-[#d4d4d8] py-3.5`}
                  >
                    <dt className="mono-label">{row.label}</dt>
                    <dd
                      className={`flex items-center justify-end gap-2 text-right text-[13px] font-medium tracking-[-0.01em] ${
                        row.accent ? "text-[#ff5a00]" : "text-[#27272a]"
                      }`}
                    >
                      {row.accent && (
                        <span
                          aria-hidden="true"
                          className="status-dot inline-block h-1.5 w-1.5 rounded-full bg-[#ff5a00]"
                        />
                      )}
                      {row.value}
                    </dd>
                  </motion.div>
                ))}
                <div className="flex items-baseline justify-between gap-4 border-b border-[#d4d4d8] py-3.5">
                  <dt className="mono-label">Local time</dt>
                  <dd className="text-right text-[13px] font-medium text-[#27272a]">
                    <Clock />
                  </dd>
                </div>
              </dl>

              <p className="mt-6 font-mono text-[11px] leading-relaxed text-[#71717a]">
                Open-source tools and live client platforms — see{" "}
                <a href="#work" className="link-underline text-[#27272a]">
                  selected work
                </a>
                .
              </p>
            </Reveal>
          </aside>
        </motion.div>

        {/* clients band */}
        <div className="border-t border-[#d4d4d8] py-8 sm:py-10">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap items-center gap-x-8 gap-y-5 sm:gap-x-10">
              <span className="mono-label">Shipped for</span>
              <a
                href="https://withmiszil.com"
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="open"
                className="group flex items-center opacity-80 transition-opacity duration-200 hover:opacity-100"
              >
                <Image
                  src="/withmiszil-logo.png"
                  alt="WithMiszil"
                  width={600}
                  height={544}
                  className="h-6 w-auto object-contain transition-transform duration-200 motion-reduce:transition-none group-hover:scale-[1.03] sm:h-7"
                />
              </a>
              <a
                href="https://mockrithm.me"
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="open"
                className="group flex items-center opacity-80 transition-opacity duration-200 hover:opacity-100"
              >
                <Image
                  src="/mockrithm-logo.svg"
                  alt="Mockrithm"
                  width={330}
                  height={231}
                  className="h-6 w-auto object-contain transition-transform duration-200 motion-reduce:transition-none group-hover:scale-[1.03] sm:h-7"
                />
              </a>
              <a
                href="https://zarnoorbyukash.com/"
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="open"
                className="group flex items-center opacity-80 transition-opacity duration-200 hover:opacity-100"
              >
                <Image
                  src="/zarnoor-wordmark.png"
                  alt="Zarnoor by Ukash"
                  width={400}
                  height={120}
                  className="h-6 w-auto object-contain transition-transform duration-200 motion-reduce:transition-none group-hover:scale-[1.03] sm:h-7"
                />
              </a>
              <span className="flex items-center gap-2 border-l border-[#d4d4d8] pl-6 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-[#71717a]">
                <Briefcase className="h-3.5 w-3.5 text-[#52525b]" strokeWidth={1.75} />
                Fiverr · since 2025
              </span>
            </div>
            <a
              href="#contact"
              className="link-underline inline-flex items-center gap-1.5 self-start font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-[#27272a] sm:self-auto"
            >
              Discuss a build
              <ArrowUpRight className="h-3.5 w-3.5 text-[#ff5a00]" strokeWidth={2} />
            </a>
          </div>
        </div>

        <div className="flex justify-center border-t border-[#d4d4d8] py-5">
          <a
            href="#work"
            className="group flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-[#71717a] transition-colors hover:text-[#27272a]"
          >
            Scroll to work
            <ArrowDown
              className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-y-0.5 motion-reduce:transition-none"
              strokeWidth={1.75}
            />
          </a>
        </div>
      </div>
    </section>
  )
}
