"use client"

import { useEffect, useState } from "react"

export function Clock({ className }: { className?: string }) {
  const [time, setTime] = useState<string>("")

  useEffect(() => {
    const update = () => {
      setTime(
        new Intl.DateTimeFormat("en-GB", {
          timeZone: "Asia/Karachi",
          hour: "2-digit",
          minute: "2-digit",
          hour12: false,
        }).format(new Date()),
      )
    }
    update()
    const id = window.setInterval(update, 1000)
    return () => window.clearInterval(id)
  }, [])

  return (
    <span className={className} suppressHydrationWarning>
      {time || "--:--"} PKT
    </span>
  )
}
