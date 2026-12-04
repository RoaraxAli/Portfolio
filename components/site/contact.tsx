"use client"

import { useState } from "react"
import {
  ArrowUpRight,
  Check,
  Copy,
  Github,
  Instagram,
  Linkedin,
  Loader2,
  Mail,
  MessageCircle,
} from "lucide-react"
import { sendEmail } from "@/app/actions"
import { profile } from "@/lib/content"
import { Reveal } from "./reveal"
import { WordReveal } from "./word-reveal"

type Status = "idle" | "sending" | "success" | "error"

const initial = { name: "", email: "", subject: "", message: "", company: "" }

export function Contact() {
  const [form, setForm] = useState(initial)
  const [status, setStatus] = useState<Status>("idle")
  const [copied, setCopied] = useState<"email" | "phone" | null>(null)

  const copyText = async (value: string, key: "email" | "phone") => {
    try {
      await navigator.clipboard.writeText(value)
      setCopied(key)
      window.setTimeout(() => setCopied((cur) => (cur === key ? null : cur)), 1800)
    } catch {
      // ignore clipboard restrictions
    }
  }

  const update =
    (key: keyof typeof initial) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      setForm((prev) => ({ ...prev, [key]: e.target.value }))

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setStatus("sending")
    try {
      const result = await sendEmail(form)
      if (result.success) {
        setStatus("success")
        setForm(initial)
      } else {
        setStatus("error")
      }
    } catch {
      setStatus("error")
    }
  }

  return (
    <section id="contact" className="scroll-mt-16">
      <div className="shell py-16 sm:py-24">
        <div className="grid gap-6 lg:grid-cols-12">
          <div className="lg:col-span-3">
            <p className="eyebrow flex items-center gap-3 text-[#71717a]">
              <span className="text-[#ff5a00]">05</span>
              <span className="h-px w-8 bg-[#969696]" aria-hidden="true" />
              Contact
            </p>
            <p className="mt-4 flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.14em] text-[#52525b]">
              <span className="status-dot inline-block h-1.5 w-1.5 rounded-full bg-[#ff5a00]" />
              {profile.availability}
            </p>
          </div>

          <div className="lg:col-span-9">
            <WordReveal
              as="h2"
              text="Have something worth shipping?"
              accent="shipping"
              className="display max-w-[16ch] text-[clamp(2.4rem,5.4vw,4.4rem)] text-[#27272a]"
            />
          </div>
        </div>

        <div className="mt-12 grid gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <div className="flex items-start justify-between gap-4 border-b border-[#969696] pb-5">
              <a href={`mailto:${profile.email}`} className="group min-w-0 flex-1">
                <span className="mono-label">Email</span>
                <span className="mt-2 block break-all text-lg font-bold tracking-[-0.02em] text-[#27272a] transition-colors group-hover:text-[#ff5a00] sm:text-xl">
                  {profile.email}
                </span>
              </a>
              <div className="mt-1 flex shrink-0 items-center gap-2">
                <button
                  type="button"
                  onClick={() => copyText(profile.email, "email")}
                  aria-label="Copy email address"
                  className="inline-flex h-8 items-center gap-1.5 border border-[#d4d4d8] bg-white px-2.5 font-mono text-[10px] uppercase tracking-[0.12em] text-[#52525b] transition-colors hover:border-[#27272a] hover:text-[#27272a]"
                >
                  {copied === "email" ? (
                    <>
                      <Check className="h-3 w-3 text-[#ff5a00]" strokeWidth={2} />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3 w-3" strokeWidth={1.75} />
                      Copy
                    </>
                  )}
                </button>
              </div>
            </div>

            <div className="flex items-start justify-between gap-4 border-b border-[#d4d4d8] py-5">
              <a
                href={profile.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="group min-w-0 flex-1"
              >
                <span className="mono-label">WhatsApp</span>
                <span className="mt-2 flex items-center gap-2 text-lg font-bold tracking-[-0.02em] text-[#27272a] transition-colors group-hover:text-[#ff5a00] sm:text-xl">
                  {profile.phone}
                  <MessageCircle
                    className="h-4 w-4 text-[#969696] transition-colors group-hover:text-[#ff5a00]"
                    strokeWidth={1.75}
                  />
                </span>
              </a>
              <button
                type="button"
                onClick={() => copyText(profile.phone, "phone")}
                aria-label="Copy phone number"
                className="mt-1 inline-flex h-8 shrink-0 items-center gap-1.5 border border-[#d4d4d8] bg-white px-2.5 font-mono text-[10px] uppercase tracking-[0.12em] text-[#52525b] transition-colors hover:border-[#27272a] hover:text-[#27272a]"
              >
                {copied === "phone" ? (
                  <>
                    <Check className="h-3 w-3 text-[#ff5a00]" strokeWidth={2} />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="h-3 w-3" strokeWidth={1.75} />
                    Copy
                  </>
                )}
              </button>
            </div>

            <div className="border-b border-[#d4d4d8] py-5">
              <span className="mono-label">Elsewhere</span>
              <div className="mt-3 flex flex-wrap gap-2">
                {[
                  { href: profile.github, label: "GitHub", icon: Github },
                  { href: profile.linkedin, label: "LinkedIn", icon: Linkedin },
                  { href: profile.instagram, label: "Instagram", icon: Instagram },
                  { href: `mailto:${profile.email}`, label: "Mail", icon: Mail },
                ].map(({ href, label, icon: Icon }) => (
                  <a
                    key={label}
                    href={href}
                    target={href.startsWith("http") ? "_blank" : undefined}
                    rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
                    className="inline-flex items-center gap-2 border border-[#d4d4d8] px-3 py-2 font-mono text-[10px] uppercase tracking-[0.14em] text-[#52525b] transition-colors hover:border-[#27272a] hover:text-[#27272a]"
                  >
                    <Icon className="h-3.5 w-3.5" strokeWidth={1.75} />
                    {label}
                  </a>
                ))}
              </div>
            </div>

            <p className="mt-6 max-w-[38ch] font-mono text-[11px] leading-relaxed text-[#71717a]">
              Based in {profile.location}, working with clients remotely. Typical reply inside one
              working day.
            </p>
          </div>

          <Reveal className="lg:col-span-7" y={10}>
            <form
              onSubmit={onSubmit}
              className="border border-[#969696] bg-white p-5 sm:p-7 hard-sm"
              noValidate={false}
            >
              <div className="flex items-center justify-between border-b border-[#d4d4d8] pb-4">
                <h3 className="eyebrow text-[#27272a]">Project brief</h3>
                <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#71717a]">
                  04 fields
                </span>
              </div>

              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="name" className="mono-label mb-2 block">
                    Name
                  </label>
                  <input
                    id="name"
                    name="name"
                    required
                    autoComplete="name"
                    value={form.name}
                    onChange={update("name")}
                    className="field"
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="mono-label mb-2 block">
                    Email
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    value={form.email}
                    onChange={update("email")}
                    className="field"
                    placeholder="you@company.com"
                  />
                </div>
              </div>

              <div className="mt-4">
                <label htmlFor="subject" className="mono-label mb-2 block">
                  What is it
                </label>
                <input
                  id="subject"
                  name="subject"
                  required
                  value={form.subject}
                  onChange={update("subject")}
                  className="field"
                  placeholder="A new platform, a rebuild, a rescue"
                />
              </div>

              <div className="mt-4">
                <div className="mb-2 flex items-baseline justify-between">
                  <label htmlFor="message" className="mono-label">
                    Details
                  </label>
                  <span className="font-mono text-[10px] tabular-nums tracking-[0.1em] text-[#71717a]">
                    {form.message.length}/5000
                  </span>
                </div>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={5}
                  maxLength={5000}
                  value={form.message}
                  onChange={update("message")}
                  className="field resize-none"
                  placeholder="Scope, timeline, and what good looks like."
                />
              </div>

              <input
                type="text"
                name="company"
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                value={form.company}
                onChange={update("company")}
                className="sr-only"
              />

              <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="btn-primary disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {status === "sending" ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" strokeWidth={2} />
                      Sending
                    </>
                  ) : (
                    <>
                      Send brief
                      <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} />
                    </>
                  )}
                </button>

                <p
                  role="status"
                  aria-live="polite"
                  className={`font-mono text-[10px] uppercase tracking-[0.14em] ${
                    status === "error" ? "text-[#b91c1c]" : "text-[#71717a]"
                  }`}
                >
                  {status === "success"
                    ? "Received — I will reply shortly."
                    : status === "error"
                      ? "Could not send. Email me directly."
                      : "Goes straight to my inbox."}
                </p>
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
