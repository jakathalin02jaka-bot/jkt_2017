'use client'

import { useEffect, useState } from 'react'
import { MessageCircle, ArrowRight } from 'lucide-react'
import { getAdminWaLink } from '@/lib/whatsapp'
import { haptic } from '@/lib/utils'

export function StickyCtaBar() {
  const [show, setShow] = useState(false)

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 600)
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <div
      className={`pointer-events-none fixed bottom-[88px] left-0 right-0 z-30 px-4 transition-all duration-500 ${
        show ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
      }`}
      style={{ paddingBottom: 'var(--safe-bottom)' }}
      aria-hidden={!show}
    >
      <div className="pointer-events-auto mx-auto max-w-xl">
        <a
          href={getAdminWaLink('Halo admin Joki Kilat 👋 mau nego harga dulu nih')}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => haptic(12)}
          className="group relative flex items-center gap-3 overflow-hidden rounded-2xl bg-gradient-to-r from-emerald-500 via-emerald-400 to-teal-400 px-5 py-3.5 shadow-[0_8px_32px_-8px_rgba(16,185,129,0.6)] transition-transform active:scale-[0.98]"
        >
          <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent group-hover:translate-x-full transition-transform duration-1000" />
          <div className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/20 backdrop-blur-sm">
            <MessageCircle size={18} className="text-white" strokeWidth={2.4} />
          </div>
          <div className="relative flex-1">
            <div className="text-[10px] font-bold uppercase tracking-wider text-white/85">
              Belum tau harga?
            </div>
            <div className="text-[14px] font-bold leading-tight text-white">
              Chat Admin Dulu untuk Nego
            </div>
          </div>
          <ArrowRight size={18} className="relative shrink-0 text-white" strokeWidth={2.4} />
        </a>
      </div>
    </div>
  )
}
