"use client"
import Link from "next/link"
import { usePathname } from "next/navigation"

export default function NavBar() {
  const pathname = usePathname()

  const tabs = [
    { id: "home", label: "home", href: "/" },
    { id: "experience", label: "experience", href: "/experience" },
    { id: "projects", label: "projects", href: "/projects" },
    { id: "technologies", label: "technologies", href: "/technologies" },
    { id: "contact", label: "contact", href: "/contact" },
  ]

  const getActiveTab = () => {
    if (pathname === "/") return "home"
    const match = tabs.find((tab) => pathname.startsWith(tab.href) && tab.href !== "/")
    return match?.id || "home"
  }

  return (
    <nav className="relative">
      <div className="absolute -left-6 top-1/2 -translate-y-1/2 text-neutral-600 font-mono text-2xl">[</div>

      <div className="flex items-center gap-8 pl-2">
        {tabs.map((tab, index) => (
          <Link
            key={tab.id}
            href={tab.href}
            className={`nav-link text-neutral-400 hover:text-white transition-all duration-300 ${
              getActiveTab() === tab.id ? "active text-white" : ""
            }`}
            style={{
              animationDelay: `${index * 0.1}s`,
            }}
          >
            <span className="relative">
              {tab.label}
              {getActiveTab() === tab.id && (
                <span className="absolute -right-3 top-1/2 -translate-y-1/2 w-1 h-1 bg-white rounded-full animate-pulse" />
              )}
            </span>
          </Link>
        ))}
      </div>

      <div className="absolute -left-6 bottom-0 translate-y-4 text-neutral-600 font-mono text-2xl">]</div>
    </nav>
  )
}
