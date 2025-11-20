"use client"

import type React from "react"

import Link from "next/link"
import { ExternalLink, Mail, MessageSquare } from "lucide-react"
import { useEffect, useState } from "react"
import NavBar from "@/components/nav-bar"
import AnimatedBackground from "@/components/animated-background"
import FloatingElement from "@/components/floating-element"

export default function Home() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const [isLoaded, setIsLoaded] = useState(false)

  useEffect(() => {
    setIsLoaded(true)

    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY })
    }

    window.addEventListener("mousemove", handleMouseMove)
    return () => window.removeEventListener("mousemove", handleMouseMove)
  }, [])

  return (
    <>
      <AnimatedBackground />

      {/* Cursor follower */}
      <div
        className="pointer-events-none fixed w-6 h-6 border-2 border-white rounded-full z-50 mix-blend-difference transition-transform duration-100"
        style={{
          left: `${mousePosition.x}px`,
          top: `${mousePosition.y}px`,
          transform: "translate(-50%, -50%)",
        }}
      />

      <main className="min-h-screen flex flex-col items-center justify-center relative overflow-hidden">
        {/* Anime character silhouettes */}
        <div className="fixed inset-0 pointer-events-none opacity-10">
          <div className="absolute top-10 right-20 w-64 h-64 bg-gradient-to-br from-white to-transparent blur-3xl animate-pulse-slow" />
          <div className="absolute bottom-20 left-20 w-96 h-96 bg-gradient-to-tr from-white to-transparent blur-3xl animate-pulse-slower" />
        </div>

        {/* Floating elements */}
        <FloatingElement delay={0} className="absolute top-20 left-10">
          <div className="w-2 h-2 bg-white rounded-full" />
        </FloatingElement>
        <FloatingElement delay={1} className="absolute top-40 right-20">
          <div className="w-3 h-3 border border-white rounded-full" />
        </FloatingElement>
        <FloatingElement delay={2} className="absolute bottom-40 left-20">
          <div className="w-2 h-2 bg-white" />
        </FloatingElement>
        <FloatingElement delay={1.5} className="absolute bottom-20 right-40">
          <div className="w-3 h-3 border border-white rotate-45" />
        </FloatingElement>

        <div
          className={`max-w-4xl mx-auto px-6 py-24 space-y-20 relative z-10 transition-all duration-1000 ${isLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
        >
          {/* Hero Section */}
          <section className="space-y-8">
            <div className="space-y-4 relative">
              <div className="absolute -left-4 top-0 w-1 h-full bg-gradient-to-b from-white via-neutral-500 to-transparent animate-scan" />

              <p className="text-neutral-400 text-sm tracking-widest uppercase animate-fade-in">{">"} hello, i'm</p>

              <h1 className="text-8xl font-black tracking-tighter bg-clip-text text-transparent bg-gradient-to-r from-white via-neutral-300 to-white">
                Eljefe
              </h1>

              <div className="h-1 w-32 bg-white animate-expand-width" />
            </div>

            <p className="text-lg text-neutral-300 max-w-2xl leading-relaxed font-light animate-fade-in-up delay-300">
              <span className="text-white font-semibold">full stack developer</span> specializing in modern web
              technologies. currently building{" "}
              <span className="text-white font-semibold relative inline-block group">
                awesome projects
                <span className="absolute bottom-0 left-0 w-full h-0.5 bg-white transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left" />
              </span>
              . focused on crafting clean, intuitive experiences and driving product growth through innovative
              solutions.
            </p>

            <div className="flex items-center gap-8 animate-fade-in-up delay-500">
              <Link
                href="https://csint.ing"
                target="_blank"
                className="group flex items-center gap-3 text-neutral-400 hover:text-white transition-all duration-300 relative"
              >
                <div className="relative">
                  <ExternalLink size={24} className="relative z-10" />
                  <div className="absolute inset-0 bg-white blur-xl opacity-0 group-hover:opacity-30 transition-opacity" />
                </div>
                <span className="font-mono text-sm">csint.ing</span>
                <span className="opacity-0 group-hover:opacity-100 transition-opacity">→</span>
              </Link>
            </div>
          </section>

          {/* Navigation */}
          <div className="animate-fade-in-up delay-700">
            <NavBar />
          </div>

          <section className="space-y-8 animate-fade-in-up delay-1000">
            <div className="relative">
              <div className="absolute -left-8 top-1/2 -translate-y-1/2 w-4 h-px bg-white" />
              <p className="text-neutral-300 leading-relaxed font-light border-l-2 border-neutral-800 pl-6">
                Feel free to reach out for collaborations or just to say hello. I'm always open to discussing new
                projects and opportunities.
              </p>
            </div>

            <div className="grid gap-4">
              <ContactCard icon={<Mail size={20} />} label="ceo@doxxing.cc" description="Work" />
              <ContactCard icon={<MessageSquare size={20} />} label="@tearsrushing" description="Discord" />
            </div>
          </section>

          {/* Decorative footer line */}
          <div className="flex items-center gap-4 text-neutral-600 text-xs font-mono">
            <div className="h-px flex-1 bg-gradient-to-r from-transparent via-neutral-800 to-transparent" />
            <span>EOF</span>
            <div className="h-px flex-1 bg-gradient-to-r from-transparent via-neutral-800 to-transparent" />
          </div>
        </div>
      </main>
    </>
  )
}

function ContactCard({
  icon,
  label,
  description,
}: {
  icon: React.ReactNode
  label: string
  description: string
}) {
  return (
    <div className="group relative bg-black border border-neutral-800 hover:border-white p-6 transition-all duration-300">
      <div className="absolute left-0 top-0 h-full w-1 bg-white transform scale-y-0 group-hover:scale-y-100 transition-transform origin-top" />

      <div className="relative flex items-center gap-4">
        <div className="text-neutral-400 group-hover:text-white transition-colors">{icon}</div>
        <div>
          <p className="font-mono text-white group-hover:tracking-wider transition-all">{label}</p>
          <p className="text-sm text-neutral-500">{description}</p>
        </div>
      </div>
    </div>
  )
}
