"use client"
import type React from "react"
import { useState, useEffect } from "react"
import TerminalLoader from "@/components/terminal-loader"
import "./globals.css"

export default function ClientLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const [isLoading, setIsLoading] = useState(true)
  const [hasLoaded, setHasLoaded] = useState(false)
  const [cursorPosition, setCursorPosition] = useState({ x: 0, y: 0 })

  useEffect(() => {
    // Check if we've already loaded before
    const loaded = sessionStorage.getItem("site-loaded")
    if (loaded) {
      setIsLoading(false)
      setHasLoaded(true)
    }
  }, [])

  const handleLoadComplete = () => {
    setIsLoading(false)
    setHasLoaded(true)
    sessionStorage.setItem("site-loaded", "true")
  }

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setCursorPosition({ x: e.clientX, y: e.clientY })
    }

    window.addEventListener("mousemove", handleMouseMove)
    return () => window.removeEventListener("mousemove", handleMouseMove)
  }, [])

  return (
    <>
      {isLoading && !hasLoaded && <TerminalLoader onComplete={handleLoadComplete} />}
      {(hasLoaded || !isLoading) && (
        <div className="bg-black text-white min-h-screen">
          {children}
          <div
            className="fixed w-4 h-4 border-2 border-white rounded-full pointer-events-none z-50 mix-blend-difference transition-transform duration-100 ease-out"
            style={{
              left: `${cursorPosition.x}px`,
              top: `${cursorPosition.y}px`,
              transform: "translate(-50%, -50%)",
            }}
          />
        </div>
      )}
    </>
  )
}
