"use client"

import type React from "react"

import { useState } from "react"
import { Mail, MessageSquare, Send } from "lucide-react"
import NavBar from "@/components/nav-bar"
import AnimatedBackground from "@/components/animated-background"

export default function Contact() {
  const [formData, setFormData] = useState({
    email: "",
    discord: "",
    message: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle form submission here
    console.log("Form submitted:", formData)
    // You can add actual email sending logic here
    alert("Message sent! I'll get back to you soon.")
    setFormData({ email: "", discord: "", message: "" })
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  return (
    <>
      <AnimatedBackground />

      <main className="min-h-screen relative">
        <div className="max-w-3xl mx-auto px-6 py-24 space-y-16 relative z-10">
          <section className="space-y-6">
            <div className="space-y-2">
              <p className="text-neutral-400 text-sm tracking-widest uppercase">{">"} hello, i'm</p>
              <h1 className="text-7xl font-black tracking-tighter">Eljefe</h1>
            </div>

            <NavBar />
          </section>

          <section className="space-y-8">
            <div>
              <h2 className="text-3xl font-bold mb-6 border-l-4 border-white pl-4">Contact Me</h2>
              <p className="text-neutral-300 leading-relaxed">
                Send me a message and I'll get back to you as soon as possible.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <label htmlFor="email" className="text-sm text-neutral-400 font-mono flex items-center gap-2">
                  <Mail size={16} />
                  Your Email:
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full bg-black border-2 border-neutral-800 focus:border-white px-4 py-3 text-white transition-all duration-300 outline-none font-mono"
                  placeholder="your@email.com"
                />
              </div>

              <div className="space-y-2">
                <label htmlFor="discord" className="text-sm text-neutral-400 font-mono flex items-center gap-2">
                  <MessageSquare size={16} />
                  Discord User:
                </label>
                <input
                  type="text"
                  id="discord"
                  name="discord"
                  value={formData.discord}
                  onChange={handleChange}
                  className="w-full bg-black border-2 border-neutral-800 focus:border-white px-4 py-3 text-white transition-all duration-300 outline-none font-mono"
                  placeholder="@yourusername"
                />
              </div>

              <div className="space-y-2">
                <label htmlFor="message" className="text-sm text-neutral-400 font-mono flex items-center gap-2">
                  <Send size={16} />
                  Message:
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={8}
                  className="w-full bg-black border-2 border-neutral-800 focus:border-white px-4 py-3 text-white transition-all duration-300 outline-none font-mono resize-none"
                  placeholder="Your message here..."
                />
              </div>

              <button
                type="submit"
                className="group relative bg-white text-black px-8 py-4 font-bold uppercase tracking-wider overflow-hidden transition-all duration-300 hover:bg-black hover:text-white border-2 border-white w-full"
              >
                <span className="relative z-10 flex items-center justify-center gap-2">
                  Send Message
                  <Send size={18} className="group-hover:translate-x-1 transition-transform" />
                </span>
              </button>
            </form>
          </section>
        </div>
      </main>
    </>
  )
}
