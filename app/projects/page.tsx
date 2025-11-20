"use client"
import NavBar from "@/components/nav-bar"
import ProjectCard from "@/components/project-card"
import AnimatedBackground from "@/components/animated-background"

export default function Projects() {
  const projects = [
    {
      id: "csint",
      title: "csint.ing",
      period: "March 2024 - Present",
      description:
        "Open source intelligence (OSINT) platform providing comprehensive tools and resources for gathering and analyzing publicly available information. Built with modern web technologies to deliver a fast, intuitive experience for intelligence gathering and research.",
      technologies: ["React", "TypeScript", "Next.js"],
      imageUrl: "/csint.ing_logo.png",
    },
  ]

  return (
    <>
      <AnimatedBackground />

      <main className="min-h-screen relative">
        <div className="fixed top-20 right-10 w-32 h-32 border border-white/10 rotate-45 animate-pulse-slow" />
        <div className="fixed bottom-40 left-10 w-24 h-24 border border-white/10 animate-pulse-slower" />

        <div className="max-w-4xl mx-auto px-6 py-24 space-y-16 relative z-10">
          <section className="space-y-6 animate-fade-in">
            <div className="space-y-4">
              <p className="text-neutral-400 text-sm tracking-widest uppercase">{">"} projects</p>
              <h1 className="text-6xl font-black tracking-tighter bg-clip-text text-transparent bg-gradient-to-r from-white via-neutral-300 to-white">
                Eljefe
              </h1>
              <div className="h-1 w-24 bg-white animate-expand-width" />
            </div>

            <NavBar />
          </section>

          <section className="space-y-16">
            {projects.map((project, index) => (
              <div key={project.id} className="animate-fade-in-up" style={{ animationDelay: `${index * 0.2}s` }}>
                <ProjectCard project={project} />
              </div>
            ))}
          </section>

          <div className="flex items-center gap-4 text-neutral-600 text-xs font-mono pt-12">
            <div className="h-px flex-1 bg-gradient-to-r from-transparent via-neutral-800 to-transparent" />
            <span>END OF PROJECTS</span>
            <div className="h-px flex-1 bg-gradient-to-r from-transparent via-neutral-800 to-transparent" />
          </div>
        </div>
      </main>
    </>
  )
}
