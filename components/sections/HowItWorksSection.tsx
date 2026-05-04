import { MessageCircle, Handshake, FilePlus2 } from 'lucide-react'

const STEPS = [
  {
    n: '01',
    Icon: MessageCircle,
    title: 'Chat Admin',
    desc: 'Buka WhatsApp, ceritakan tugas yang dibutuhkan dan deadline.',
    tone: { bg: 'bg-purple-500/15', icon: 'text-purple-300', border: 'border-purple-500/20' },
  },
  {
    n: '02',
    Icon: Handshake,
    title: 'Nego Harga',
    desc: 'Admin kasih penawaran final sesuai tingkat kesulitan & urgensi.',
    tone: { bg: 'bg-cyan-500/15', icon: 'text-cyan-300', border: 'border-cyan-500/20' },
  },
  {
    n: '03',
    Icon: FilePlus2,
    title: 'Booking & Bayar',
    desc: 'Isi form booking dengan harga deal, kirim. Admin langsung kerja.',
    tone: { bg: 'bg-pink-500/15', icon: 'text-pink-300', border: 'border-pink-500/20' },
  },
] as const

export function HowItWorksSection() {
  return (
    <section className="relative py-12 sm:py-16">
      <div className="mx-auto max-w-xl px-5">
        <div className="reveal mb-2 flex items-center gap-2">
          <span className="h-px flex-1 bg-gradient-to-r from-transparent via-cyan-500/40 to-transparent" />
          <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-cyan-300/80">
            Cara Kerja
          </span>
          <span className="h-px flex-1 bg-gradient-to-l from-transparent via-cyan-500/40 to-transparent" />
        </div>
        <h2 className="reveal text-center text-[clamp(1.5rem,5.5vw,2rem)] font-extrabold leading-tight tracking-tight">
          Cuma <span className="gradient-text">3 langkah</span>
        </h2>
        <p className="reveal mx-auto mt-2 max-w-md text-center text-sm text-white/60">
          Simpel. Tanpa form panjang, tanpa estimasi yang bikin bingung.
        </p>

        <ol className="mt-7 space-y-3">
          {STEPS.map((s, i) => (
            <li
              key={s.n}
              className="reveal relative"
              style={{ animationDelay: `${i * 100}ms` }}
            >
              {/* Connector line */}
              {i < STEPS.length - 1 && (
                <span
                  aria-hidden
                  className="absolute left-7 top-14 h-8 w-px bg-gradient-to-b from-white/15 to-transparent"
                />
              )}

              <div className={`glass flex items-start gap-4 rounded-2xl border ${s.tone.border} p-4`}>
                <div className="relative">
                  <div className={`flex h-12 w-12 items-center justify-center rounded-xl ${s.tone.bg} border ${s.tone.border}`}>
                    <s.Icon size={22} className={s.tone.icon} strokeWidth={2.2} />
                  </div>
                  <span className="absolute -right-1 -top-1 rounded-full bg-surface-2 px-1.5 py-0.5 text-[9px] font-bold text-white/70 ring-1 ring-white/10">
                    {s.n}
                  </span>
                </div>
                <div className="flex-1 pt-1">
                  <h3 className="text-base font-bold text-white/95">{s.title}</h3>
                  <p className="mt-1 text-[13px] leading-relaxed text-white/60">
                    {s.desc}
                  </p>
                </div>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
