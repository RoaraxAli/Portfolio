import { ArrowUp } from "lucide-react"
import { Clock } from "./clock"
import { profile, sections } from "@/lib/content"

export function Footer() {
  return (
    <footer className="bg-[#111517] text-[#d8dee9]">
      <div className="shell">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/15 py-5 font-mono text-[10px] uppercase tracking-[0.16em] text-[#8b949e]">
          <span>{profile.legalName}</span>
          <span className="hidden sm:inline">{profile.location}</span>
          <span>
            <Clock />
          </span>
          <a
            href="#top"
            className="inline-flex items-center gap-1.5 text-[#d8dee9] transition-colors hover:text-white"
          >
            Back to top
            <ArrowUp className="h-3 w-3" strokeWidth={2} />
          </a>
        </div>

        <div className="py-10 sm:py-14">
          <p className="display select-none text-[clamp(2.6rem,12.5vw,10rem)] leading-[0.85] text-white">
            Muhammad Ali
            <span className="text-[#ff5a00]">.</span>
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-6 border-t border-white/15 py-5 font-mono text-[10px] uppercase tracking-[0.14em] text-[#8b949e]">
          <nav aria-label="Footer sections" className="flex flex-wrap items-center gap-5">
            {sections.map((section) => (
              <a
                key={section.id}
                href={`#${section.id}`}
                className="link-underline text-[#8b949e] transition-colors hover:text-white"
              >
                {section.label}
              </a>
            ))}
            <a
              href="#contact"
              className="link-underline text-[#8b949e] transition-colors hover:text-white"
            >
              Contact
            </a>
          </nav>

          <div className="flex flex-wrap items-center gap-5">
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="link-underline text-[#d8dee9] transition-colors hover:text-white"
            >
              GitHub
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="link-underline text-[#d8dee9] transition-colors hover:text-white"
            >
              LinkedIn
            </a>
            <a
              href={profile.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="link-underline text-[#d8dee9] transition-colors hover:text-white"
            >
              Instagram
            </a>
          </div>
        </div>

        <div className="grid gap-4 border-t border-white/15 py-6 font-mono text-[10px] uppercase leading-relaxed tracking-[0.14em] text-[#8b949e] sm:grid-cols-2">
          <p>
            Full-stack engineer
            <br />
            Karachi, Pakistan
          </p>
          <p className="sm:text-right">
            © {new Date().getFullYear()} {profile.legalName}
            <br />
            <a
              href={`mailto:${profile.email}`}
              className="link-underline text-[#d8dee9] transition-colors hover:text-white"
            >
              {profile.email}
            </a>
          </p>
        </div>
      </div>
    </footer>
  )
}
