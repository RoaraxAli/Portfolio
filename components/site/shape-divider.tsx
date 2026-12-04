export function ShapeDivider({
  from,
  to,
  height = 48,
}: {
  from: string
  to: string
  height?: number
}) {
  return (
    <div
      aria-hidden="true"
      className="relative w-full overflow-hidden leading-none"
      style={{ height, backgroundColor: from }}
    >
      <svg
        viewBox="0 0 1440 120"
        preserveAspectRatio="none"
        className="block h-full w-full"
      >
        <path
          d="M0,60 C240,120 480,0 720,60 C960,120 1200,0 1440,60 L1440,120 L0,120 Z"
          fill={to}
        />
      </svg>
    </div>
  )
}
