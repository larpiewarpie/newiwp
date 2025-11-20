"use client"

import { useEffect, useState } from "react"
import { cn } from "@/lib/utils"

interface GlitchTextProps {
  children: string
  className?: string
}

export default function GlitchText({ children, className }: GlitchTextProps) {
  const [isGlitching, setIsGlitching] = useState(false)

  useEffect(() => {
    const interval = setInterval(() => {
      setIsGlitching(true)
      setTimeout(() => setIsGlitching(false), 200)
    }, 5000)

    return () => clearInterval(interval)
  }, [])

  return (
    <h1 className={cn("relative inline-block", className)}>
      <span className="relative z-10">{children}</span>
      {isGlitching && (
        <>
          <span
            className="absolute top-0 left-0 w-full h-full text-red-500 opacity-70"
            style={{
              clipPath: "polygon(0 0, 100% 0, 100% 45%, 0 45%)",
              transform: "translate(-2px, -2px)",
            }}
          >
            {children}
          </span>
          <span
            className="absolute top-0 left-0 w-full h-full text-cyan-500 opacity-70"
            style={{
              clipPath: "polygon(0 55%, 100% 55%, 100% 100%, 0 100%)",
              transform: "translate(2px, 2px)",
            }}
          >
            {children}
          </span>
        </>
      )}
    </h1>
  )
}
