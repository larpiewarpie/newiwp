"use client"

import NavBar from "@/components/nav-bar"
import AnimatedBackground from "@/components/animated-background"
import FloatingElement from "@/components/floating-element"

export default function Experience() {
  return (
    <>
      <AnimatedBackground />

      <main className="min-h-screen relative overflow-hidden">
        <FloatingElement delay={0} className="absolute top-32 right-20">
          <div className="w-3 h-3 border border-white/30 rotate-45" />
        </FloatingElement>
        <FloatingElement delay={1.5} className="absolute bottom-40 left-20">
          <div className="w-2 h-2 bg-white/50" />
        </FloatingElement>

        <div className="max-w-4xl mx-auto px-6 py-24 space-y-16 relative z-10">
          <section className="space-y-6 animate-fade-in">
            <div className="space-y-4">
              <p className="text-neutral-400 text-sm tracking-widest uppercase">{">"} experience</p>
              <h1 className="text-6xl font-black tracking-tighter bg-clip-text text-transparent bg-gradient-to-r from-white via-neutral-300 to-white">
                Eljefe
              </h1>
              <div className="h-1 w-24 bg-white animate-expand-width" />
            </div>

            <NavBar />
          </section>

          <section className="space-y-8 animate-fade-in-up delay-300">
            <div className="relative group">
              <div className="absolute -left-6 top-0 text-neutral-700 font-mono text-sm">01</div>
              <div className="absolute -left-4 top-0 bottom-0 w-px bg-gradient-to-b from-white via-neutral-500 to-transparent" />
              <div className="pl-8 space-y-4">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-white animate-pulse" />
                  <h3 className="text-lg font-bold text-white">Full Stack Development</h3>
                </div>
                <p className="text-neutral-300 leading-relaxed font-light border-l-2 border-neutral-800 pl-6 group-hover:border-white transition-colors duration-500">
                  I specialize in building modern web applications with a focus on user experience and scalability.
                  Based in your location, I've been coding for several years, starting my journey with JavaScript and
                  expanding into full-stack development.
                </p>
              </div>
            </div>

            <div className="relative group">
              <div className="absolute -left-6 top-0 text-neutral-700 font-mono text-sm">02</div>
              <div className="absolute -left-4 top-0 bottom-0 w-px bg-gradient-to-b from-neutral-500 via-neutral-600 to-transparent" />
              <div className="pl-8 space-y-4">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-white animate-pulse" />
                  <h3 className="text-lg font-bold text-white">Current Projects</h3>
                </div>
                <p className="text-neutral-300 leading-relaxed font-light border-l-2 border-neutral-800 pl-6 group-hover:border-white transition-colors duration-500">
                  Currently working on csint.ing, an open source intelligence (OSINT) platform. The project leverages
                  modern web technologies including React, TypeScript, and Next.js to deliver a comprehensive suite of
                  tools for gathering and analyzing publicly available information.
                </p>
              </div>
            </div>

            <div className="relative group">
              <div className="absolute -left-6 top-0 text-neutral-700 font-mono text-sm">03</div>
              <div className="absolute -left-4 top-0 bottom-0 w-px bg-gradient-to-b from-neutral-600 via-neutral-800 to-transparent" />
              <div className="pl-8 space-y-4">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-white animate-pulse" />
                  <h3 className="text-lg font-bold text-white">Expertise</h3>
                </div>
                <p className="text-neutral-300 leading-relaxed font-light border-l-2 border-neutral-800 pl-6 group-hover:border-white transition-colors duration-500">
                  My expertise lies in TypeScript and Next.js for modern web applications, with a strong emphasis on
                  clean architecture and maintainable code. I'm passionate about creating tools that are both powerful
                  and intuitive to use.
                </p>
              </div>
            </div>
          </section>

          <div className="flex items-center gap-4 text-neutral-600 text-xs font-mono pt-12">
            <div className="h-px flex-1 bg-gradient-to-r from-transparent via-neutral-800 to-transparent" />
            <span>TIMELINE END</span>
            <div className="h-px flex-1 bg-gradient-to-r from-transparent via-neutral-800 to-transparent" />
          </div>
        </div>
      </main>
    </>
  )
}
