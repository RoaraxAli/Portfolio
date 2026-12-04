import Link from "next/link"

export default function NotFound() {
  return (
    <main className="grid-bg flex min-h-screen flex-col justify-between p-6 sm:p-10">
      <a href="/" className="font-mono text-[13px] font-bold tracking-[-0.02em] text-[#27272a]">
        MA<span className="text-[#ff5a00]">.</span>
      </a>

      <div className="mx-auto w-full max-w-[1240px] py-20">
        <p className="eyebrow text-[#71717a]">Error — 404</p>
        <h1 className="display mt-4 text-[clamp(3rem,11vw,8rem)] text-[#27272a]">
          Page not
          <br />
          found<span className="text-[#ff5a00]">.</span>
        </h1>
        <p className="mt-6 max-w-md text-sm leading-relaxed text-[#52525b]">
          This route does not exist. The work, however, does.
        </p>
        <Link href="/" className="btn-primary mt-8">
          Back to portfolio
        </Link>
      </div>

      <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#71717a]">
        Muhammad Ali Jamal — Karachi, Pakistan
      </p>
    </main>
  )
}
