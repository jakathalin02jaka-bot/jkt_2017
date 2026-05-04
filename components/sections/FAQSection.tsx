'use client'

import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { cn, haptic } from '@/lib/utils'

const FAQ = [
  {
    q: 'Kenapa harga "Start Rp..." bukan harga fix?',
    a: 'Tugas itu beda-beda kompleksitasnya. "Start" cuma harga minimum sebagai gambaran. Final price didapat lewat chat WA — tergantung jumlah halaman, deadline, tingkat kesulitan, dan revisi yang diinginkan.',
  },
  {
    q: 'Berarti harus chat dulu sebelum booking?',
    a: 'Iya, supaya kamu tau pasti harga deal-nya berapa, dan admin tau persis kebutuhan kamu. Setelah deal, baru isi form booking dengan harga yang udah disepakati.',
  },
  {
    q: 'Berapa lama admin balas WA?',
    a: 'Rata-rata di bawah 10 menit untuk jam 08.00–23.00. Di luar jam itu maksimal 1 jam.',
  },
  {
    q: 'Garansi revisi sampai kapan?',
    a: 'Sampai kamu puas. Asal masih dalam scope yang disepakati di awal. Revisi besar (di luar scope) bisa nego lagi.',
  },
  {
    q: 'Bisa bayar setelah selesai?',
    a: 'Untuk klien baru: DP 50% di awal, sisanya setelah preview. Klien lama yang udah trust bisa full setelah selesai.',
  },
  {
    q: 'Aman gak data tugas saya?',
    a: 'Aman. Tugas tidak di-publish atau dijual ulang. File dihapus 7 hari setelah selesai (kecuali kamu minta diarsip).',
  },
  {
    q: 'Bisa tugas yang gak ada di list layanan?',
    a: 'Bisa. Pilih "Lainnya" pas chat — admin akan kasih tau bisa atau gak, dan harga estimasinya.',
  },
] as const

export function FAQSection() {
  const [open, setOpen] = useState<number | null>(0)

  return (
    <section className="relative py-12 sm:py-16">
      <div className="mx-auto max-w-xl px-5">
        <div className="reveal mb-2 flex items-center gap-2">
          <span className="h-px flex-1 bg-gradient-to-r from-transparent via-amber-500/40 to-transparent" />
          <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-amber-300/80">
            FAQ
          </span>
          <span className="h-px flex-1 bg-gradient-to-l from-transparent via-amber-500/40 to-transparent" />
        </div>
        <h2 className="reveal text-center text-[clamp(1.5rem,5.5vw,2rem)] font-extrabold leading-tight tracking-tight">
          Pertanyaan <span className="gradient-text">populer</span>
        </h2>

        <ul className="mt-7 space-y-2.5">
          {FAQ.map((item, i) => {
            const isOpen = open === i
            return (
              <li
                key={i}
                className="reveal"
                style={{ animationDelay: `${i * 50}ms` }}
              >
                <button
                  type="button"
                  onClick={() => {
                    haptic(6)
                    setOpen(isOpen ? null : i)
                  }}
                  aria-expanded={isOpen}
                  aria-controls={`faq-${i}`}
                  className={cn(
                    'group w-full overflow-hidden rounded-2xl border text-left transition-all duration-300',
                    isOpen
                      ? 'border-purple-500/30 bg-purple-500/5 shadow-[0_0_24px_-8px_rgba(124,58,237,0.5)]'
                      : 'border-white/8 glass hover:border-white/15',
                  )}
                >
                  <div className="flex items-start gap-3 p-4">
                    <span className={cn(
                      'mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[11px] font-bold',
                      isOpen ? 'bg-purple-500/30 text-purple-200' : 'bg-white/8 text-white/60',
                    )}>
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <span className="flex-1 pt-0.5 text-sm font-semibold text-white/90">
                      {item.q}
                    </span>
                    <ChevronDown
                      size={18}
                      className={cn(
                        'mt-0.5 shrink-0 text-white/50 transition-transform duration-300',
                        isOpen && 'rotate-180 text-purple-300',
                      )}
                    />
                  </div>
                  <div
                    id={`faq-${i}`}
                    className="grid transition-all duration-300"
                    style={{ gridTemplateRows: isOpen ? '1fr' : '0fr' }}
                  >
                    <div className="overflow-hidden">
                      <p className="px-4 pb-4 pl-[3.25rem] text-[13px] leading-relaxed text-white/65">
                        {item.a}
                      </p>
                    </div>
                  </div>
                </button>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
