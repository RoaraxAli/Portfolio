"use client"

import { useRef } from "react"
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion"

/**
 * Word-by-word mask reveal for headings. The full text stays available to
 * screen readers via aria-label.
 */
export function WordReveal({
  text,
  accent,
  className,
  delay = 0,
  as: Tag = "span",
}: {
  text: string
  accent?: string
  className?: string
  delay?: number
  as?: "span" | "h1" | "h2" | "p"
}) {
  const reduce = useReducedMotion()
  const words = text.split(" ")

  return (
    <Tag aria-label={text} className={className}>
      {words.map((word, i) => {
        const clean = word.replace(/[^\w-]/g, "")
        const isAccent = accent ? clean.toLowerCase() === accent.toLowerCase() : false
        return (
          <motion.span
            key={`${word}-${i}`}
            aria-hidden="true"
            className="inline-block overflow-hidden pb-[0.08em] align-bottom"
            initial={reduce ? false : "hidden"}
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.7, delay: delay + i * 0.045, ease: [0.16, 1, 0.3, 1] }}
          >
            <motion.span
              className="inline-block"
              variants={{ hidden: { y: "115%" }, visible: { y: "0%" } }}
            >
              <span className={isAccent ? "text-[#ff5a00]" : undefined}>{word}</span>
            </motion.span>
            <span className="inline-block w-[0.26em]" aria-hidden="true" />
          </motion.span>
        )
      })}
    </Tag>
  )
}

/**
 * Scroll-linked heading: words lift from muted to full contrast as the block
 * travels through the viewport.
 */
export function ScrollWords({
  text,
  accent,
  className,
  as: Tag = "h2",
}: {
  text: string
  accent?: string
  className?: string
  as?: "h1" | "h2" | "p"
}) {
  const ref = useRef<HTMLHeadingElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.85", "end 0.55"],
  })
  const words = text.split(" ")

  return (
    <Tag ref={ref} aria-label={text} className={className}>
      {words.map((word, i) => (
        <ScrollWord
          key={`${word}-${i}`}
          word={word}
          accent={accent ? word.replace(/[^\w-]/g, "").toLowerCase() === accent.toLowerCase() : false}
          progress={scrollYProgress}
          start={i / words.length}
          end={(i + 1) / words.length}
          reduce={!!reduce}
        />
      ))}
    </Tag>
  )
}

function ScrollWord({
  word,
  accent,
  progress,
  start,
  end,
  reduce,
}: {
  word: string
  accent: boolean
  progress: ReturnType<typeof useScroll>["scrollYProgress"]
  start: number
  end: number
  reduce: boolean
}) {
  const opacity = useTransform(progress, [start, Math.min(end + 0.08, 1)], reduce ? [1, 1] : [0.16, 1])

  return (
    <>
      <motion.span style={{ opacity }} className={accent ? "text-[#ff5a00]" : undefined}>
        {word}
      </motion.span>{" "}
    </>
  )
}
