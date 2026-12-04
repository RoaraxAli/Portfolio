"use client"

import { motion, useReducedMotion } from "framer-motion"
import type React from "react"

type RevealProps = {
  children: React.ReactNode
  className?: string
  delay?: number
  y?: number
  as?: "div" | "li" | "section" | "article"
}

export function Reveal({ children, className, delay = 0, y = 18 }: RevealProps) {
  const reduce = useReducedMotion()

  return (
    <motion.div
      data-reveal=""
      className={className}
      initial={reduce ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.45, delay, ease: [0.2, 0, 0, 1] }}
    >
      {children}
    </motion.div>
  )
}

export function MaskLine({
  children,
  delay = 0,
  className,
  active = true,
}: {
  children: React.ReactNode
  delay?: number
  className?: string
  active?: boolean
}) {
  const reduce = useReducedMotion()

  return (
    <span className="block overflow-hidden">
      <motion.span
        data-reveal-line=""
        className={className ?? "block"}
        initial={reduce ? false : { y: "115%" }}
        animate={active ? { y: "0%" } : { y: "115%" }}
        transition={{ duration: 0.75, delay, ease: [0.16, 1, 0.3, 1] }}
      >
        {children}
      </motion.span>
    </span>
  )
}
