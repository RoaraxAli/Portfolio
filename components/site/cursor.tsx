"use client"

import { useEffect, useState } from "react"
import { motion, useMotionValue, useSpring } from "framer-motion"

type Mode = "idle" | "link" | "open"

export function Cursor() {
  const [enabled, setEnabled] = useState(false)
  const [visible, setVisible] = useState(false)
  const [mode, setMode] = useState<Mode>("idle")

  const x = useMotionValue(-100)
  const y = useMotionValue(-100)
  const sx = useSpring(x, { stiffness: 700, damping: 45, mass: 0.25 })
  const sy = useSpring(y, { stiffness: 700, damping: 45, mass: 0.25 })

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    if (!fine || reduce) return

    setEnabled(true)

    const onMove = (event: MouseEvent) => {
      setVisible(true)
      x.set(event.clientX)
      y.set(event.clientY)
      const el = event.target as HTMLElement | null
      const hit = el?.closest?.("a, button, [data-cursor]") as HTMLElement | null
      if (!hit) setMode("idle")
      else setMode(hit.dataset.cursor === "open" ? "open" : "link")
    }

    const onLeave = () => setVisible(false)

    window.addEventListener("mousemove", onMove, { passive: true })
    document.addEventListener("mouseleave", onLeave)
    return () => {
      window.removeEventListener("mousemove", onMove)
      document.removeEventListener("mouseleave", onLeave)
    }
  }, [x, y])

  if (!enabled || !visible) return null

  const scale = mode === "open" ? 4 : mode === "link" ? 1.8 : 1

  return (
    <motion.div
      aria-hidden="true"
      style={{ x: sx, y: sy }}
      className="pointer-events-none fixed left-0 top-0 z-[90] hidden lg:block"
    >
      <motion.div
        animate={{ scale, opacity: mode === "idle" ? 0.55 : 0.95 }}
        transition={{ type: "spring", stiffness: 320, damping: 26 }}
        className="h-5 w-5 -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#ff5a00] bg-[#ff5a00]/10"
      />
      <motion.span
        animate={{ opacity: mode === "open" ? 1 : 0 }}
        transition={{ duration: 0.15 }}
        className="absolute left-0 top-0 -translate-x-1/2 -translate-y-1/2 font-mono text-[8px] font-bold uppercase tracking-[0.22em] text-[#ff5a00]"
      >
        Open
      </motion.span>
    </motion.div>
  )
}
