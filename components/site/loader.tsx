"use client"

import { useEffect, useRef, useState } from "react"
import { motion } from "framer-motion"

const COUNT_MS = 620
const HOLD_MS = 90
const EXIT_S = 0.55
const TRAIL_DELAY = 0.06

const REST = { y: "0%" }
const EXIT = { y: "-100%" }
const SHOWN = { opacity: 1 }
const HIDDEN = { opacity: 0 }

export function Loader({
  onExitStart,
  onExitEnd,
}: {
  onExitStart: () => void
  onExitEnd: () => void
}) {
  const [pct, setPct] = useState(0)
  const [exiting, setExiting] = useState(false)
  const onExitStartRef = useRef(onExitStart)
  onExitStartRef.current = onExitStart

  // Freeze the page while the curtain is up.
  useEffect(() => {
    const html = document.documentElement
    const prevHtml = html.style.overflow
    const prevBody = document.body.style.overflow
    html.style.overflow = "hidden"
    document.body.style.overflow = "hidden"
    return () => {
      html.style.overflow = prevHtml
      document.body.style.overflow = prevBody
    }
  }, [])

  // Count 000 → 100, then hand over.
  useEffect(() => {
    let frame = 0
    let timeout = 0
    const start = performance.now()

    const tick = (now: number) => {
      const t = Math.min((now - start) / COUNT_MS, 1)
      const eased = 1 - Math.pow(1 - t, 3)
      setPct(Math.round(eased * 100))

      if (t < 1) {
        frame = requestAnimationFrame(tick)
        return
      }

      timeout = window.setTimeout(() => {
        setExiting(true)
        onExitStartRef.current()
      }, HOLD_MS)
    }

    frame = requestAnimationFrame(tick)
    return () => {
      cancelAnimationFrame(frame)
      window.clearTimeout(timeout)
    }
  }, [])

  return (
    <div
      aria-hidden="true"
      className={`boot-loader fixed inset-0 z-[100] overflow-hidden ${exiting ? "pointer-events-none" : ""}`}
    >
      {/* trailing ink sheet */}
      <motion.div
        className="absolute inset-0 bg-[#111517]"
        animate={exiting ? EXIT : REST}
        transition={{
          duration: exiting ? EXIT_S - TRAIL_DELAY : 0,
          delay: exiting ? TRAIL_DELAY : 0,
          ease: [0.76, 0, 0.24, 1],
        }}
      />

      {/* main sheet */}
      <motion.div
        className="absolute inset-0 bg-[#fafafa]"
        animate={exiting ? EXIT : REST}
        transition={{ duration: exiting ? EXIT_S : 0, ease: [0.76, 0, 0.24, 1] }}
        onAnimationComplete={() => {
          if (exiting) onExitEnd()
        }}
      >
        <div className="grid-bg pointer-events-none absolute inset-0" />

        <motion.div
          className="shell relative flex h-full flex-col justify-between py-6 sm:py-8"
          animate={exiting ? HIDDEN : SHOWN}
          transition={{ duration: 0.22, ease: "easeOut" }}
        >
          <div className="flex items-center justify-between gap-4">
            <span className="font-mono text-[13px] font-bold tracking-[-0.02em] text-[#27272a]">
              MA<span className="text-[#ff5a00]">.</span>
            </span>
            <span className="mono-label hidden sm:inline">Muhammad Ali Jamal — Karachi</span>
            <span className="mono-label">Initialising</span>
          </div>

          <div className="flex items-end justify-between gap-8">
            <div className="display text-[clamp(7rem,26vw,20rem)] leading-[0.78] text-[#27272a]">
              <span className="block overflow-hidden pb-[0.04em]">
                <span
                  className="block"
                  style={{ animation: "boot-rise 850ms cubic-bezier(0.16, 1, 0.3, 1) both" }}
                >
                  MA<span className="text-[#ff5a00]">.</span>
                </span>
              </span>
            </div>

            <div className="mb-2 hidden max-w-[20ch] border-l border-[#d4d4d8] pl-4 md:block">
              <p className="mono-label">Full-stack engineer</p>
              <p className="mt-2 text-[12px] leading-relaxed text-[#52525b]">
                Interfaces, APIs and the infrastructure between them.
              </p>
            </div>
          </div>

          <div>
            <div className="relative h-px w-full overflow-hidden bg-[#d4d4d8]">
              <div
                className="absolute inset-y-0 left-0 w-full origin-left bg-[#ff5a00]"
                style={{ transform: `scaleX(${pct / 100})` }}
              />
            </div>
            <div className="mt-3 flex items-center justify-between gap-4">
              <span className="mono-label">Indexing the work</span>
              <span className="font-mono text-[11px] font-medium tabular-nums tracking-[0.06em] text-[#27272a]">
                {String(pct).padStart(3, "0")}%
              </span>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </div>
  )
}
