'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import { ArrowRight, MessageCircle, ShieldCheck, Sparkles, Zap } from 'lucide-react'
import { ButtonGlow } from '@/components/ui/ButtonGlow'
import { MeshGradient } from '@/components/effects/MeshGradient'
import { CardTilt } from '@/components/effects/CardTilt'
import { getAdminWaLink } from '@/lib/whatsapp'
import { SERVICES } from '@/lib/services'
import { haptic } from '@/lib/utils'

/** Pick top 6 lowest-priced services for the rotating anchor display */
const ANCHOR_PRICES = [...SERVICES]
  .sort((a, b) => a.startPrice - b.startPrice)
  .slice(0, 6)
  .map((s) => ({
    label: s.shortLabel,
    display:
      s.startPrice < 1000
        ? `${s.startPrice}`
        : s.startPrice < 1_000_000
          ? `${Math.round(s.startPrice / 1000)}K`
          : `${(s.startPrice / 1_000_000).toFixed(1)}jt`,
  }))

export function HeroSection() {
  const [idx, setIdx] = useState(0)

  useEffect(() => {
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) return
    const t = setInterval(() => setIdx((i) => (i + 1) % ANCHOR_PRICES.length), 1800)
    return () => clearInterval(t)
  }, [])

  const current = ANCHOR_PRICES[idx]

  return (
    <section className="relative overflow-hidden pt-20 pb-12 sm:pt-28 sm:pb-16">
      <MeshGradient />

      <div className="relative mx-auto max-w-xl px-5">
        {/* Status pill */}
        <div className="reveal mb-7 flex justify-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3.5 py-1.5 text-xs font-semibold text-cyan-300 backdrop-blur-sm">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            Admin online · Respons {'<'} 10 menit
          </span>
        </div>

        {/* Kinetic headline */}
        <h1 className="reveal text-center font-extrabold leading-[0.95] tracking-tight">
          <span className="block text-[clamp(2rem,8vw,3.25rem)] text-white/95">
            Tugas mepet?
          </span>
          <span className="block mt-1 text-[clamp(2rem,8vw,3.25rem)] text-white/95">
            Mulai dari
          </span>
          <span
            className="relative mt-3 block text-[clamp(3.5rem,16vw,6rem)] gradient-text leading-none"
            aria-live="polite"
          >
            <span
              key={idx}
              className="inline-block animate-fade-up will-change-transform"
              style={{ animationDuration: '600ms' }}
            >
              Rp{current.display}
            </span>
          </span>
          <span className="mt-3 block text-[clamp(0.95rem,3.6vw,1.15rem)] font-medium text-white/60">
            untuk{' '}
            <span
              key={`l-${idx}`}
              className="inline-block animate-fade-up font-semibold text-white/85"
              style={{ animationDuration: '600ms', animationDelay: '80ms' }}
            >
              {current.label}
            </span>
          </span>
        </h1>

        {/* Subheadline */}
        <p className="reveal mt-6 text-center text-[15px] leading-relaxed text-white/65">
          Chat admin dulu untuk dapat harga deal, baru booking. Dikerjakan kilat,
          garansi revisi sampai puas.
        </p>

        {/* CTAs */}
        <div className="reveal mt-7 flex flex-col gap-3">
          <a
            href={getAdminWaLink('Halo admin Joki Kilat 👋 mau tanya-tanya soal layanan dulu nih')}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => haptic(12)}
          >
            <ButtonGlow
              variant="primary"
              size="lg"
              fullWidth
              shimmer
              leftIcon={<MessageCircle size={20} />}
              rightIcon={<ArrowRight size={18} />}
            >
              Chat Admin untuk Nego Harga
            </ButtonGlow>
          </a>
          <Link href="/booking" onClick={() => haptic(8)}>
            <ButtonGlow
              variant="secondary"
              size="lg"
              fullWidth
              leftIcon={<Sparkles size={18} />}
            >
              Sudah Deal? Lanjut Booking
            </ButtonGlow>
          </Link>
        </div>

        {/* Trust badges grid */}
        <div className="mt-10 grid grid-cols-3 gap-3">
          {TRUST_ITEMS.map((t, i) => (
            <CardTilt key={t.label}>
              <div
                className="reveal glass rounded-2xl p-3 text-center border border-white/8"
                style={{ animationDelay: `${i * 80}ms` }}
              >
                <div className={`mx-auto mb-1.5 inline-flex h-9 w-9 items-center justify-center rounded-xl ${t.bg}`}>
                  <t.Icon size={16} className={t.tint} />
                </div>
                <div className="text-base font-bold text-white/95">{t.value}</div>
                <div className="mt-0.5 text-[10px] font-medium uppercase tracking-wider text-white/50">
                  {t.label}
                </div>
              </div>
            </CardTilt>
          ))}
        </div>
      </div>
    </section>
  )
}

const TRUST_ITEMS = [
  { value: '500+', label: 'Klien', Icon: Sparkles, bg: 'bg-purple-500/15', tint: 'text-purple-300' },
  { value: '24j', label: 'Online', Icon: Zap, bg: 'bg-cyan-500/15', tint: 'text-cyan-300' },
  { value: '4.9★', label: 'Rating', Icon: ShieldCheck, bg: 'bg-pink-500/15', tint: 'text-pink-300' },
] as const
