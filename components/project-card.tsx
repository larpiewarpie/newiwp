"use client"

import Image from "next/image"
import { ExternalLink } from "lucide-react"

type Project = {
  id: string
  title: string
  period: string
  description: string
  technologies: string[]
  imageUrl: string
}

export default function ProjectCard({ project }: { project: Project }) {
  return (
    <div className="group relative border border-neutral-800 hover:border-white/30 transition-all duration-500 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-white/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      <div className="absolute top-0 left-0 w-1 h-0 bg-white group-hover:h-full transition-all duration-500" />
      <div className="absolute bottom-0 right-0 w-0 h-1 bg-white group-hover:w-full transition-all duration-500 delay-300" />

      <div className="relative p-8 space-y-6">
        <div className="flex justify-between items-start gap-4">
          <div className="space-y-2 flex-1">
            <div className="flex items-center gap-3">
              <div className="w-2 h-2 bg-white animate-pulse" />
              <h2 className="text-2xl font-bold tracking-tight group-hover:tracking-wide transition-all duration-300">
                {project.title}
              </h2>
              <ExternalLink
                size={18}
                className="text-neutral-600 group-hover:text-white transition-colors opacity-0 group-hover:opacity-100"
              />
            </div>
            <div className="flex items-center gap-2 font-mono text-sm text-neutral-500">
              <span className="text-neutral-700">{"["}</span>
              <span>{project.period}</span>
              <span className="text-neutral-700">{"]"}</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="space-y-6">
            <p className="text-neutral-300 leading-relaxed font-light border-l-2 border-neutral-800 pl-4 group-hover:border-white transition-colors duration-500">
              {project.description}
            </p>

            <div className="flex flex-wrap gap-2">
              {project.technologies.map((tech, index) => (
                <span
                  key={index}
                  className="px-3 py-1.5 bg-black border border-neutral-800 hover:border-white text-white text-xs font-mono rounded transition-all duration-300 hover:shadow-[0_0_10px_rgba(255,255,255,0.3)]"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

<div className="relative aspect-video overflow-hidden bg-neutral-900 border border-neutral-800 group-hover:border-white/30 transition-all duration-500">
  <div className="absolute inset-0 bg-gradient-to-tr from-black/50 to-transparent z-10" />
  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-20">
    <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white to-transparent animate-scan" />
  </div>
  <Image
    src={project.imageUrl || "/placeholder.svg"}
    alt={project.title}
    fill
    className="object-cover group-hover:scale-105 transition-transform duration-700"
  />
</div>
        </div>
      </div>
    </div>
  )
}
