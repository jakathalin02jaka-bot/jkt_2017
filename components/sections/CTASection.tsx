'use client'

import { MessageCircle, ArrowRight } from 'lucide-react'
import { ButtonGlow } from '@/components/ui/ButtonGlow'
import { getAdminWaLink } from '@/lib/whatsapp'
import { haptic } from '@/lib/utils'

export function CTASection() {
  return (
    <section className="relative py-14 sm:py-20">
      <div className="mx-auto max-w-xl px-5">
        <div className="reveal relative overflow-hidden rounded-[28px] p-[1px] bg-gradient-to-br from-purple-500/60 via-pink-500/40 to-cyan-500/60">
          {/* Animated border gradient */}
          <div className="absolute inset-0 bg-[conic-gradient(from_var(--angle),theme(colors.purple.500),theme(colors.pink.500),theme(colors.cyan.500),theme(colors.purple.500))] opacity-50 animate-spin-slow" style={{ ['--angle' as string]: '0deg' }} />

          <div className="relative rounded-[27px] bg-gradient-to-br from-purple-600/90 via-purple-700/90 to-pink-600/90 px-6 py-10 text-center">
            {/* Glow blobs */}
            <div className="pointer-events-none absolute -left-10 -top-10 h-32 w-32 rounded-full bg-cyan-400/20 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-10 -right-10 h-32 w-32 rounded-full bg-pink-400/20 blur-3xl" />

            <div className="relative">
              <span className="mb-3 inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-white/95 backdrop-blur-sm">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
                Admin online sekarang
              </span>
              <h2 className="text-[clamp(1.6rem,6vw,2.25rem)] font-extrabold leading-tight tracking-tight text-white">
                Tugas mu, <br />
                <span className="bg-gradient-to-r from-cyan-200 via-white to-pink-200 bg-clip-text text-transparent">
                  beres hari ini
                </span>
              </h2>
              <p className="mx-auto mt-3 max-w-xs text-sm leading-relaxed text-white/80">
                Chat admin sekarang, dapet harga deal dalam hitungan menit.
              </p>

              <div className="mt-7">
                <a
                  href={getAdminWaLink('Halo admin Joki Kilat 👋 mau order tugas nih, bisa dibantu?')}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => haptic(15)}
                >
                  <ButtonGlow
                    variant="success"
                    size="lg"
                    fullWidth
                    shimmer
                    leftIcon={<MessageCircle size={20} />}
                    rightIcon={<ArrowRight size={18} />}
                  >
                    Chat Admin Sekarang
                  </ButtonGlow>
                </a>
              </div>

              <p className="mt-3 text-[11px] font-medium text-white/70">
                Gratis konsultasi · Tanpa komitmen
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
