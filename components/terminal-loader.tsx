"use client"
import { useEffect, useState } from "react"

interface TerminalLoaderProps {
  onComplete: () => void
}

export default function TerminalLoader({ onComplete }: TerminalLoaderProps) {
  const [currentLine, setCurrentLine] = useState(0)
  const [isVisible, setIsVisible] = useState(true)

  const commands = [
    "$ initializing system...",
    "$ loading /app",
    "$ loading /experience",
    "$ loading /projects",
    "$ loading /technologies",
    "$ loading /contact",
    "$ system ready",
  ]

  useEffect(() => {
    if (currentLine < commands.length) {
      const timer = setTimeout(() => {
        setCurrentLine(currentLine + 1)
      }, 200)
      return () => clearTimeout(timer)
    } else {
      const fadeTimer = setTimeout(() => {
        setIsVisible(false)
        setTimeout(() => {
          onComplete()
        }, 500)
      }, 300)
      return () => clearTimeout(fadeTimer)
    }
  }, [currentLine, commands.length, onComplete])

  return (
    <div
      className={`fixed inset-0 z-50 bg-black flex items-center justify-center transition-opacity duration-500 ${
        isVisible ? "opacity-100" : "opacity-0"
      }`}
    >
      <div className="font-mono text-sm space-y-2">
        {commands.slice(0, currentLine).map((command, index) => (
          <div
            key={index}
            className="text-white opacity-0 animate-fade-in"
            style={{ animationDelay: `${index * 0.05}s` }}
          >
            {command}
          </div>
        ))}
        {currentLine < commands.length && (
          <div className="flex items-center">
            <span className="text-white">{commands[currentLine]}</span>
            <span className="ml-1 w-2 h-4 bg-white animate-pulse" />
          </div>
        )}
      </div>
    </div>
  )
}
