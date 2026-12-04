import Image from "next/image"
import { ArrowUpRight, Briefcase } from "lucide-react"
import { Reveal } from "./reveal"
import { WordReveal } from "./word-reveal"

type Client = {
  name: string
  caption: string
  href: string
  logo: string
  width: number
  height: number
  dark?: boolean
}

const CLIENTS: Client[] = [
  {
    name: "WithMiszil",
    caption: "Marketing agency, Karachi — social, content, websites",
    href: "https://withmiszil.com",
    logo: "/withmiszil-logo.png",
    width: 600,
    height: 544,
  },
  {
    name: "Mockrithm",
    caption: "Interview platform — flagship full-stack build",
    href: "https://mockrithm.me",
    logo: "/mockrithm-logo.svg",
    width: 330,
    height: 231,
  },
]

export function Clients() {
  return (
    <section id="clients" className="scroll-mt-16">
      <div className="shell py-14 sm:py-20">
        <div className="grid gap-6 lg:grid-cols-12">
          <div className="lg:col-span-3">
            <p className="eyebrow flex items-center gap-3 text-[#71717a]">
              <span className="text-[#ff5a00]">00</span>
              <span className="h-px w-8 bg-[#969696]" aria-hidden="true" />
              Clients
            </p>
          </div>
          <div className="lg:col-span-9">
            <WordReveal
              as="h2"
              text="Shipped for real teams, not just demos."
              className="display max-w-[20ch] text-[clamp(2.2rem,4.6vw,3.8rem)] text-[#27272a]"
            />
          </div>
        </div>

        <div className="mt-10 grid gap-0 border-t border-[#969696] sm:grid-cols-3">
          {CLIENTS.map((client, i) => (
            <Reveal key={client.name} delay={i * 0.05}>
              <a
                href={client.href}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="open"
                className="group flex h-full flex-col justify-between border-b border-[#d4d4d8] py-7 sm:border-r sm:px-6 sm:py-9 sm:last:border-r-0"
              >
                <div className="flex h-16 items-center">
                  <Image
                    src={client.logo}
                    alt={`${client.name} logo`}
                    width={client.width}
                    height={client.height}
                    className="max-h-12 w-auto object-contain transition-transform duration-200 motion-reduce:transition-none group-hover:scale-[1.03]"
                  />
                </div>
                <div className="mt-6">
                  <h3 className="text-lg font-bold tracking-[-0.03em] text-[#27272a]">
                    {client.name}
                  </h3>
                  <p className="mt-1 text-[13px] leading-relaxed text-[#52525b]">
                    {client.caption}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[#71717a] transition-colors group-hover:text-[#ff5a00]">
                    Visit site
                    <ArrowUpRight className="h-3 w-3" strokeWidth={2} />
                  </span>
                </div>
              </a>
            </Reveal>
          ))}

          <Reveal delay={0.1}>
            <div className="flex h-full flex-col justify-between border-b border-[#d4d4d8] py-7 sm:px-6 sm:py-9">
              <div className="flex h-16 items-center">
                <span className="display text-4xl text-[#27272a]">
                  Fiverr
                  <span className="text-[#ff5a00]">.</span>
                </span>
              </div>
              <div className="mt-6">
                <h3 className="text-lg font-bold tracking-[-0.03em] text-[#27272a]">
                  Freelance work
                </h3>
                <p className="mt-1 text-[13px] leading-relaxed text-[#52525b]">
                  Independent engineering engagements since 2025.
                </p>
                <span className="mt-4 inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[#71717a]">
                  <Briefcase className="h-3 w-3" strokeWidth={2} />
                  Since 2025
                </span>
              </div>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.12} y={10} className="mt-8">
          <a href="https://withmiszil.com" target="_blank" rel="noopener noreferrer" className="btn-primary">
            Visit withmiszil.com
            <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} />
          </a>
        </Reveal>
      </div>
    </section>
  )
}
