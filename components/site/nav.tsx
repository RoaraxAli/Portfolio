"use client"

import { useEffect, useState } from "react"
import { ArrowUpRight, Menu, X } from "lucide-react"
import { AnimatePresence, motion } from "framer-motion"
import { sections } from "@/lib/content"

export function Nav() {
  const [active, setActive] = useState<string>("")
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]
        if (visible) setActive(visible.target.id)
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: [0, 0.25, 0.5, 1] },
    )

    sections.forEach(({ id }) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : ""
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false)
    }
    if (open) window.addEventListener("keydown", onKeyDown)
    return () => {
      document.body.style.overflow = ""
      window.removeEventListener("keydown", onKeyDown)
    }
  }, [open])

  return (
    <>
      <header
        className={`sticky top-0 z-50 border-b bg-[#fafafa] transition-colors duration-200 ${
          scrolled ? "border-[#d4d4d8]" : "border-transparent"
        }`}
      >
        <div className="shell flex h-16 items-center justify-between gap-6">
          <a href="#top" className="group flex items-center gap-3">
            <span className="font-mono text-[13px] font-bold tracking-[-0.02em] text-[#27272a]">
              MA<span className="text-[#ff5a00]">.</span>
            </span>
            <span className="hidden items-center gap-2 border-l border-[#d4d4d8] pl-3 font-mono text-[10px] uppercase tracking-[0.16em] text-[#71717a] sm:inline-flex">
              <span className="status-dot inline-block h-1.5 w-1.5 rounded-full bg-[#ff5a00]" />
              Full-stack engineer
            </span>
          </a>

          <nav aria-label="Sections" className="hidden items-center gap-1 md:flex">
            {sections.map((section) => {
              const isActive = active === section.id
              return (
                <a
                  key={section.id}
                  href={`#${section.id}`}
                  aria-current={isActive ? "true" : undefined}
                  className={`relative flex items-center gap-2 px-3 py-2 font-mono text-[11px] font-medium uppercase tracking-[0.14em] transition-colors ${
                    isActive ? "text-[#27272a]" : "text-[#71717a] hover:text-[#27272a]"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-pill"
                      aria-hidden="true"
                      className="absolute inset-0 border border-[#d4d4d8] bg-white"
                      transition={{ type: "spring", stiffness: 420, damping: 34 }}
                    />
                  )}
                  <span
                    className={`relative z-10 text-[9px] ${
                      isActive ? "text-[#ff5a00]" : "text-[#71717a]"
                    }`}
                  >
                    {section.number}
                  </span>
                  <span className="relative z-10">{section.label}</span>
                </a>
              )
            })}
          </nav>

          <div className="flex items-center gap-2">
            <a href="#contact" className="btn-primary hidden h-10 min-h-0 px-4 sm:inline-flex">
              Start a project
              <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.75} />
            </a>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              className="inline-flex h-10 w-10 items-center justify-center border border-[#d4d4d8] text-[#27272a] md:hidden"
              aria-expanded={open}
              aria-controls="mobile-nav"
              aria-label={open ? "Close menu" : "Open menu"}
            >
              {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-nav"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            className="fixed inset-x-0 top-16 z-40 h-[calc(100svh-4rem)] border-t border-[#d4d4d8] bg-[#fafafa] md:hidden"
          >
            <nav aria-label="Sections" className="shell flex h-full flex-col justify-between py-10">
              <div>
                {sections.map((section, i) => (
                  <motion.a
                    key={section.id}
                    href={`#${section.id}`}
                    onClick={() => setOpen(false)}
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: 0.04 + i * 0.05, ease: [0.16, 1, 0.3, 1] }}
                    className="flex items-baseline justify-between border-b border-[#d4d4d8] py-5"
                  >
                    <span className="display text-4xl text-[#27272a]">{section.label}</span>
                    <span className="font-mono text-[10px] tracking-[0.16em] text-[#71717a]">
                      0{i + 1}
                    </span>
                  </motion.a>
                ))}
              </div>
              <a
                href="#contact"
                onClick={() => setOpen(false)}
                className="btn-primary w-full"
              >
                Start a project
                <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} />
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
