import { principles } from "@/lib/content"
import { Reveal } from "./reveal"
import { ScrollWords } from "./word-reveal"

export function Approach() {
  return (
    <section id="approach" className="scroll-mt-16 bg-[#111517] text-[#d8dee9]">
      <div className="shell py-16 sm:py-24">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-3">
            <p className="eyebrow flex items-center gap-3 text-[#8b949e]">
              <span className="text-[#ff5a00]">02</span>
              <span className="h-px w-8 bg-white/20" aria-hidden="true" />
              Approach
            </p>
            <p className="mt-4 max-w-[22ch] font-mono text-[11px] uppercase leading-relaxed tracking-[0.14em] text-[#8b949e]">
              Three rules I do not negotiate on client work.
            </p>
          </div>

          <div className="lg:col-span-9">
            <ScrollWords
              text="Interfaces should behave like instruments — precise, fast, and quiet until they need to speak."
              accent="instruments"
              className="display max-w-[18ch] text-[clamp(2rem,4.4vw,3.6rem)] text-white"
            />

            <div className="mt-12 grid gap-0 border-t border-white/15 sm:grid-cols-3">
              {principles.map((principle, i) => (
                <Reveal
                  key={principle.index}
                  delay={i * 0.06}
                  className={`py-6 sm:px-6 ${
                    i === 0 ? "sm:pl-0" : "border-t border-white/15 sm:border-l sm:border-t-0"
                  }`}
                >
                  <p className="font-mono text-[10px] tracking-[0.16em] text-[#ff5a00]">
                    {principle.index}
                  </p>
                  <h3 className="mt-3 text-base font-bold tracking-[-0.02em] text-white">
                    {principle.title}
                  </h3>
                  <p className="mt-2 max-w-[38ch] text-[13px] leading-relaxed text-[#9aa4ae]">
                    {principle.body}
                  </p>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* oversized kinetic band — decorative, pausable by reduced-motion */}
      <div className="overflow-hidden border-t border-white/10 py-7" aria-hidden="true">
        <div className="marquee marquee-slow marquee-no-pause">
          <div className="marquee-track">
            {Array.from({ length: 6 }).map((_, i) => (
              <span
                key={i}
                className="flex items-center whitespace-nowrap text-[clamp(2.5rem,7vw,5.5rem)] font-bold leading-[1.08] tracking-[-0.05em] text-white/[0.07]"
              >
                <span className="px-6">PRECISION</span>
                <span className="px-6 text-[#ff5a00]/20">SPEED</span>
                <span className="px-6">CLARITY</span>
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
