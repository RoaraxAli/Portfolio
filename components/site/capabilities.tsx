import { capabilities } from "@/lib/content"
import { Reveal } from "./reveal"
import { WordReveal } from "./word-reveal"

export function Capabilities() {
  return (
    <section id="capabilities" className="scroll-mt-16 border-b border-[#d4d4d8]">
      <div className="shell py-16 sm:py-24">
        <div className="grid gap-6 lg:grid-cols-12">
          <div className="lg:col-span-3">
            <p className="eyebrow flex items-center gap-3 text-[#71717a]">
              <span className="text-[#ff5a00]">03</span>
              <span className="h-px w-8 bg-[#969696]" aria-hidden="true" />
              Capabilities
            </p>
          </div>
          <div className="lg:col-span-9">
            <WordReveal
              as="h2"
              text="The full path, from schema to shipped pixel."
              className="display max-w-[20ch] text-[clamp(2.2rem,4.6vw,3.8rem)] text-[#27272a]"
            />
          </div>
        </div>

        <div className="mt-12 border-t border-[#969696]">
          {capabilities.map((capability, i) => (
            <Reveal key={capability.index} delay={i * 0.04}>
              <article className="group grid grid-cols-12 gap-3 border-b border-[#d4d4d8] border-l-2 border-l-transparent py-7 pl-2 pr-2 transition-all duration-150 hover:border-l-[#ff5a00] hover:bg-white sm:gap-6 sm:py-9 sm:pl-3">
                <div className="col-span-2 sm:col-span-1">
                  <span className="font-mono text-[11px] tracking-[0.14em] text-[#71717a] transition-colors group-hover:text-[#ff5a00]">
                    {capability.index}
                  </span>
                </div>

                <div className="col-span-10 sm:col-span-4">
                  <h3 className="text-lg font-bold tracking-[-0.03em] text-[#27272a] sm:text-xl">
                    {capability.title}
                  </h3>
                </div>

                <p className="col-span-10 col-start-3 mt-2 max-w-[46ch] text-[13px] leading-relaxed text-[#52525b] sm:col-span-4 sm:col-start-auto sm:mt-0">
                  {capability.body}
                </p>

                <div className="col-span-10 col-start-3 mt-3 flex flex-wrap gap-1.5 sm:col-span-3 sm:col-start-auto sm:mt-0 sm:justify-end">
                  {capability.tags.map((tag) => (
                    <span key={tag} className="tag-chip">
                      {tag}
                    </span>
                  ))}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
