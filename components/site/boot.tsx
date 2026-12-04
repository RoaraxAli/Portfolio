"use client"

import { createContext, useCallback, useContext, useEffect, useState } from "react"
import { Loader } from "./loader"

const BootContext = createContext(true)

/** True once the intro loader has handed control back to the page. */
export function useBooted() {
  return useContext(BootContext)
}

export function BootProvider({ children }: { children: React.ReactNode }) {
  // Render the curtain on the server too, so there is never a flash of the
  // page before the intro. It is hidden by CSS for reduced-motion users.
  const [ready, setReady] = useState(false)
  const [show, setShow] = useState(true)

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    let seen = false
    try {
      seen = sessionStorage.getItem("ma_booted") === "1"
    } catch {
      seen = false
    }
    if (reduced || seen) {
      setShow(false)
      setReady(true)
    }
  }, [])

  const startExit = useCallback(() => {
    try {
      sessionStorage.setItem("ma_booted", "1")
    } catch {
      // ignore storage restrictions
    }
    setReady(true)
  }, [])
  const finishExit = useCallback(() => setShow(false), [])

  return (
    <BootContext.Provider value={ready}>
      {show && <Loader onExitStart={startExit} onExitEnd={finishExit} />}
      {children}
    </BootContext.Provider>
  )
}
