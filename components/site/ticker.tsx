"use client"

import { useState } from "react"
import { Pause, Play } from "lucide-react"
import { stack } from "@/lib/content"

export function Ticker() {
  const [paused, setPaused] = useState(false)
  const items = [...stack, ...stack]

  return (
    <div className="relative overflow-hidden border-b border-[#111517] bg-[#111517] text-[#d8dee9]">
      <div className="marquee flex items-center">
        <div className="marquee-track py-3 pr-12" data-paused={paused}>
          {items.map((item, i) => (
            <span
              key={`${item}-${i}`}
              className="flex items-center whitespace-nowrap font-mono text-[11px] font-medium uppercase tracking-[0.16em]"
            >
              <span className="px-6">{item}</span>
              <span aria-hidden="true" className="text-[#ff5a00]">
                ✳
              </span>
            </span>
          ))}
        </div>
      </div>

      <button
        type="button"
        onClick={() => setPaused((v) => !v)}
        aria-pressed={paused}
        aria-label={paused ? "Resume scrolling stack list" : "Pause scrolling stack list"}
        className="absolute right-0 top-0 flex h-full w-11 items-center justify-center border-l border-white/15 bg-[#111517] text-[#d8dee9] transition-colors hover:text-white"
      >
        {paused ? <Play className="h-3.5 w-3.5" /> : <Pause className="h-3.5 w-3.5" />}
      </button>
    </div>
  )
}
