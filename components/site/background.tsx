import { education, experience } from "@/lib/content"
import { Reveal } from "./reveal"
import { WordReveal } from "./word-reveal"

export function Background() {
  return (
    <section id="background" className="scroll-mt-16 border-b border-[#d4d4d8]">
      <div className="shell py-16 sm:py-24">
        <div className="grid gap-6 lg:grid-cols-12">
          <div className="lg:col-span-3">
            <p className="eyebrow flex items-center gap-3 text-[#71717a]">
              <span className="text-[#ff5a00]">04</span>
              <span className="h-px w-8 bg-[#969696]" aria-hidden="true" />
              Background
            </p>
          </div>
          <div className="lg:col-span-9">
            <WordReveal
              as="h2"
              text="Studio floors and lecture halls — in parallel."
              className="display max-w-[22ch] text-[clamp(2.2rem,4.6vw,3.8rem)] text-[#27272a]"
            />
          </div>
        </div>

        <div className="mt-12 grid gap-10 lg:grid-cols-2 lg:gap-14">
          <div>
            <div className="flex items-baseline justify-between border-b border-[#969696] pb-3">
              <h3 className="eyebrow text-[#27272a]">Experience</h3>
              <span className="mono-label">Paid work</span>
            </div>

            <ol>
              {experience.map((item, i) => (
                <Reveal key={item.role} delay={i * 0.05}>
                  <li className="grid grid-cols-12 gap-3 border-b border-[#d4d4d8] py-6">
                    <div className="col-span-12 sm:col-span-3">
                      <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#71717a]">
                        {item.period}
                      </p>
                    </div>
                    <div className="col-span-12 sm:col-span-9">
                      <h4 className="text-base font-bold tracking-[-0.02em] text-[#27272a]">
                        {item.role}
                      </h4>
                      <p className="mt-0.5 text-[13px] font-medium text-[#52525b]">
                        {item.company}
                      </p>
                      <p className="mt-2 text-[13px] leading-relaxed text-[#52525b]">
                        {item.detail}
                      </p>
                    </div>
                  </li>
                </Reveal>
              ))}
            </ol>

            <Reveal delay={0.12} className="mt-6">
              <p className="font-mono text-[11px] leading-relaxed text-[#71717a]">
                References available on request. Full history at{" "}
                <a
                  href="https://github.com/RoaraxAli"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-underline text-[#27272a]"
                >
                  github.com/RoaraxAli
                </a>
                .
              </p>
            </Reveal>
          </div>

          <div>
            <div className="flex items-baseline justify-between border-b border-[#969696] pb-3">
              <h3 className="eyebrow text-[#27272a]">Education</h3>
              <span className="mono-label">Ongoing</span>
            </div>

            <ol>
              {education.map((item, i) => (
                <Reveal key={item.degree} delay={i * 0.05}>
                  <li className="grid grid-cols-12 gap-3 border-b border-[#d4d4d8] py-6">
                    <div className="col-span-12 sm:col-span-3">
                      <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#71717a]">
                        {item.period}
                      </p>
                    </div>
                    <div className="col-span-12 sm:col-span-9">
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <h4 className="text-base font-bold tracking-[-0.02em] text-[#27272a]">
                          {item.degree}
                        </h4>
                        <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[#71717a]">
                          {item.status === "In progress" && (
                            <span
                              aria-hidden="true"
                              className="status-dot inline-block h-1.5 w-1.5 rounded-full bg-[#ff5a00]"
                            />
                          )}
                          {item.status}
                        </span>
                      </div>
                      <p className="mt-0.5 text-[13px] font-medium text-[#52525b]">
                        {item.institution}
                      </p>
                      <p className="mt-2 text-[13px] leading-relaxed text-[#52525b]">
                        {item.detail}
                      </p>
                    </div>
                  </li>
                </Reveal>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  )
}
