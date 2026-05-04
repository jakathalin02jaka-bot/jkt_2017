'use client'

import { useState } from 'react'
import {
  FileText, Presentation, PenLine, Repeat2, Mic, IdCard, BarChart3,
  Image as ImageIcon, Video, BookOpen, Code2, Globe, Palette,
  GraduationCap, Sparkles, MessageCircle, ArrowUpRight,
  type LucideIcon,
} from 'lucide-react'
import { SERVICES } from '@/lib/services'
import { getNegoLink } from '@/lib/whatsapp'
import { haptic } from '@/lib/utils'

const ICON_MAP: Record<string, LucideIcon> = {
  FileText, Presentation, PenLine, Repeat2, Mic, IdCard, BarChart3,
  Image: ImageIcon, Video, BookOpen, Code2, Globe, Palette,
  GraduationCap, Sparkles,
}

/** Tone palette per category — distributed for visual rhythm */
const TONES = [
  { ring: 'from-purple-500/30 to-fuchsia-500/30', glow: 'shadow-[0_0_24px_-4px_rgba(168,85,247,0.5)]', icon: 'text-purple-300', bg: 'bg-purple-500/10', badge: 'from-purple-400 to-pink-400' },
  { ring: 'from-cyan-500/30 to-sky-500/30',       glow: 'shadow-[0_0_24px_-4px_rgba(6,182,212,0.5)]',  icon: 'text-cyan-300',   bg: 'bg-cyan-500/10',   badge: 'from-cyan-400 to-blue-400' },
  { ring: 'from-pink-500/30 to-rose-500/30',      glow: 'shadow-[0_0_24px_-4px_rgba(236,72,153,0.5)]', icon: 'text-pink-300',   bg: 'bg-pink-500/10',   badge: 'from-pink-400 to-rose-400' },
  { ring: 'from-emerald-500/30 to-teal-500/30',   glow: 'shadow-[0_0_24px_-4px_rgba(16,185,129,0.5)]', icon: 'text-emerald-300',bg: 'bg-emerald-500/10',badge: 'from-emerald-400 to-teal-400' },
  { ring: 'from-amber-500/30 to-orange-500/30',   glow: 'shadow-[0_0_24px_-4px_rgba(245,158,11,0.5)]', icon: 'text-amber-300',  bg: 'bg-amber-500/10',  badge: 'from-amber-400 to-orange-400' },
] as const

export function ServicesSection() {
  const [hovered, setHovered] = useState<string | null>(null)

  return (
    <section className="relative py-12 sm:py-16">
      <div className="mx-auto max-w-xl px-5">
        {/* Section header */}
        <div className="reveal mb-2 flex items-center gap-2">
          <span className="h-px flex-1 bg-gradient-to-r from-transparent via-purple-500/40 to-transparent" />
          <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-purple-300/80">
            Layanan
          </span>
          <span className="h-px flex-1 bg-gradient-to-l from-transparent via-purple-500/40 to-transparent" />
        </div>
        <h2 className="reveal text-center text-[clamp(1.5rem,5.5vw,2rem)] font-extrabold leading-tight tracking-tight">
          15+ kategori, <span className="gradient-text">harga nego</span>
        </h2>
        <p className="reveal mx-auto mt-2 max-w-md text-center text-sm text-white/60">
          Harga "Start" cuma anchor minimum. Final price didapat lewat chat WA — tergantung tingkat kesulitan & deadline.
        </p>

        {/* Service grid */}
        <ul className="stagger mt-7 grid grid-cols-2 gap-3">
          {SERVICES.map((s, i) => {
            const Icon = ICON_MAP[s.icon] ?? Sparkles
            const tone = TONES[i % TONES.length]!
            const isHovered = hovered === s.id
            return (
              <li
                key={s.id}
                className="reveal"
                style={{ animationDelay: `${i * 50}ms` }}
                onMouseEnter={() => setHovered(s.id)}
                onMouseLeave={() => setHovered(null)}
              >
                <a
                  href={getNegoLink({ service: s })}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => haptic(8)}
                  aria-label={`Chat admin untuk ${s.label}, mulai ${s.startPriceLabel}`}
                  className={`group relative flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br ${tone.ring} p-[1px] transition-all duration-300 active:scale-[0.98] ${isHovered ? tone.glow : ''}`}
                >
                  <div className="relative h-full rounded-[15px] bg-surface-1/95 p-3.5 backdrop-blur-sm">
                    {/* Start badge top-right */}
                    <span
                      className={`absolute right-2 top-2 rounded-full bg-gradient-to-r ${tone.badge} px-2 py-0.5 text-[10px] font-bold text-surface-0 shadow-lg`}
                    >
                      {s.startPriceLabel}
                    </span>

                    {/* Icon */}
                    <div className={`inline-flex h-10 w-10 items-center justify-center rounded-xl ${tone.bg} mb-2 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3`}>
                      <Icon size={20} className={tone.icon} strokeWidth={2.2} />
                    </div>

                    {/* Label */}
                    <h3 className="text-sm font-bold leading-tight text-white/95">
                      {s.shortLabel}
                    </h3>
                    <p className="mt-0.5 line-clamp-2 text-[11px] leading-snug text-white/55">
                      {s.desc}
                    </p>

                    {/* Footer CTA */}
                    <div className="mt-3 flex items-center gap-1 text-[11px] font-semibold text-white/70 transition-colors group-hover:text-white">
                      <MessageCircle size={11} />
                      Chat untuk Deal
                      <ArrowUpRight
                        size={11}
                        className="ml-auto transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      />
                    </div>
                  </div>
                </a>
              </li>
            )
          })}
        </ul>

        {/* Disclaimer */}
        <p className="reveal mt-6 text-center text-[11px] text-white/40">
          * "Start" = harga minimum. Final price disepakati via chat WA.
        </p>
      </div>
    </section>
  )
}
