"use client"

import NavBar from "@/components/nav-bar"
import AnimatedBackground from "@/components/animated-background"

export default function Technologies() {
  const languages = [
    { name: "Python", category: "Language" },
    { name: "C#", category: "Language" },
    { name: "C++", category: "Language" },
    { name: "PHP", category: "Language" },
    { name: "Ruby", category: "Language" },
    { name: "JavaScript", category: "Language" },
    { name: "TypeScript", category: "Language" },
    { name: "SQL", category: "Language" },
    { name: "HTML5", category: "Markup" },
    { name: "CSS3", category: "Styling" },
  ]

  const frameworks = [
    { name: "React", category: "Framework" },
    { name: "Next.js", category: "Framework" },
    { name: "Node.js", category: "Runtime" },
  ]

  const tools = [
    { name: "Docker", category: "DevOps" },
    { name: "Git", category: "Version Control" },
    { name: "GitHub", category: "Platform" },
    { name: "MongoDB", category: "Database" },
    { name: "PostgreSQL", category: "Database" },
    { name: "MySQL", category: "Database" },
    { name: "Redis", category: "Database" },
  ]

  return (
    <>
      <AnimatedBackground />

      <main className="min-h-screen relative">
        <div className="max-w-4xl mx-auto px-6 py-24 space-y-16 relative z-10">
          <section className="space-y-6">
            <div className="space-y-2">
              <p className="text-neutral-400 text-sm tracking-widest uppercase">{">"} hello, i'm</p>
              <h1 className="text-7xl font-black tracking-tighter">Eljefe</h1>
            </div>

            <NavBar />
          </section>

          <section className="space-y-12">
            <div>
              <h2 className="text-3xl font-bold mb-2 border-l-4 border-white pl-4">Technologies & Languages</h2>
            </div>

            <div className="space-y-8">
              <div>
                <h3 className="text-xl font-semibold mb-4 text-neutral-300">Programming Languages</h3>
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                  {languages.map((tech, index) => (
                    <div
                      key={index}
                      className="group bg-black border border-neutral-800 hover:border-white p-4 transition-all duration-300"
                    >
                      <p className="font-mono text-white">{tech.name}</p>
                      <p className="text-xs text-neutral-500 mt-1">{tech.category}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-xl font-semibold mb-4 text-neutral-300">Frameworks & Libraries</h3>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {frameworks.map((tech, index) => (
                    <div
                      key={index}
                      className="group bg-black border border-neutral-800 hover:border-white p-4 transition-all duration-300"
                    >
                      <p className="font-mono text-white">{tech.name}</p>
                      <p className="text-xs text-neutral-500 mt-1">{tech.category}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-xl font-semibold mb-4 text-neutral-300">Tools & Technologies</h3>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {tools.map((tech, index) => (
                    <div
                      key={index}
                      className="group bg-black border border-neutral-800 hover:border-white p-4 transition-all duration-300"
                    >
                      <p className="font-mono text-white">{tech.name}</p>
                      <p className="text-xs text-neutral-500 mt-1">{tech.category}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>
        </div>
      </main>
    </>
  )
}
