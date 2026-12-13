"use client"

import { motion } from "framer-motion"
import { Cpu } from "lucide-react"

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="py-12 px-6 bg-[#050505] border-t border-zinc-900 relative overflow-hidden">
      <div className="max-w-7xl mx-auto relative z-10 flex flex-col sm:flex-row justify-between items-center gap-6">
        <div className="flex flex-col items-center sm:items-start gap-1">
          <div className="flex items-center gap-2">
            <Cpu size={12} className="text-zinc-400" />
            <span className="font-mono text-xs uppercase tracking-wider text-zinc-300 font-medium">LUPO.DEV</span>
          </div>
          <p className="text-zinc-400 font-mono text-[11px] uppercase tracking-wider">
            Daniel Lupo — Software Engineer
          </p>
        </div>

        <div className="flex flex-col items-center sm:items-end gap-1">
          <p className="text-zinc-400 font-mono text-[11px] uppercase tracking-wider">
            Built with Next.js &amp; TypeScript
          </p>
          <p className="text-zinc-500 font-mono text-[11px] uppercase tracking-wider">
            © {currentYear} Daniel Lupo.
          </p>
        </div>
      </div>
    </footer>
  )
}