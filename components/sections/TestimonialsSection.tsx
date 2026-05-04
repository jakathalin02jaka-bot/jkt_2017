import { Star, Quote } from 'lucide-react'

const TESTIMONIALS = [
  { name: 'Rina P.', role: 'Mhs UI', text: 'Makalahnya cepet bgt jadi padahal deadline besok. Adminnya enak diajak nego.', stars: 5 },
  { name: 'Dimas A.', role: 'Mhs ITB', text: 'Coding python tugas algo selesai 1 hari, ada penjelasan kodenya. Mantap!', stars: 5 },
  { name: 'Sasa', role: 'Mhs Unair', text: 'PPT-nya estetik bgt, bukan template kaleng. Worth banget harganya.', stars: 5 },
  { name: 'Fahmi R.', role: 'Mhs UGM', text: 'Olah data SPSS langsung paham hasilnya, dijelasin satu-satu. Sumpah recommended.', stars: 5 },
  { name: 'Lia M.', role: 'Mhs Unpad', text: 'CV nya keterima di magang impian, formatnya ATS-friendly. Best!', stars: 5 },
  { name: 'Bayu', role: 'Mhs UB', text: 'Admin fast respon, harga deal nya fair. Revisi unlimited sampai puas.', stars: 5 },
] as const

export function TestimonialsSection() {
  return (
    <section className="relative overflow-hidden py-12 sm:py-16">
      <div className="mx-auto max-w-xl px-5">
        <div className="reveal mb-2 flex items-center gap-2">
          <span className="h-px flex-1 bg-gradient-to-r from-transparent via-pink-500/40 to-transparent" />
          <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-pink-300/80">
            Testimoni
          </span>
          <span className="h-px flex-1 bg-gradient-to-l from-transparent via-pink-500/40 to-transparent" />
        </div>
        <h2 className="reveal text-center text-[clamp(1.5rem,5.5vw,2rem)] font-extrabold leading-tight tracking-tight">
          Kata mereka yang <span className="gradient-text">udah deal</span>
        </h2>

        {/* Stats row */}
        <div className="reveal mt-5 grid grid-cols-3 gap-2">
          {[
            { value: '500+', label: 'Tugas selesai' },
            { value: '4.9', label: 'Rating ⭐' },
            { value: '98%', label: 'Repeat order' },
          ].map((s) => (
            <div key={s.label} className="glass rounded-xl px-2 py-3 text-center border border-white/8">
              <div className="text-lg font-extrabold gradient-text">{s.value}</div>
              <div className="mt-0.5 text-[10px] uppercase tracking-wider text-white/50">
                {s.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Marquee — full bleed */}
      <div className="relative mt-6 overflow-hidden">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-gradient-to-r from-surface-0 to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l from-surface-0 to-transparent" />

        <div className="flex gap-3 animate-marquee will-change-transform">
          {[...TESTIMONIALS, ...TESTIMONIALS].map((t, i) => (
            <article
              key={i}
              className="glass relative flex w-[280px] shrink-0 flex-col gap-3 rounded-2xl border border-white/8 p-4"
            >
              <Quote
                className="absolute right-3 top-3 text-purple-400/20"
                size={32}
                strokeWidth={2.5}
              />
              <div className="flex gap-0.5">
                {Array.from({ length: t.stars }).map((_, j) => (
                  <Star key={j} size={12} className="fill-amber-400 text-amber-400" />
                ))}
              </div>
              <p className="line-clamp-3 text-[13px] leading-relaxed text-white/80">
                "{t.text}"
              </p>
              <div className="mt-auto flex items-center gap-2 pt-1">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-purple-500/40 to-pink-500/40 text-xs font-bold text-white/95">
                  {t.name[0]}
                </div>
                <div>
                  <div className="text-xs font-bold text-white/95">{t.name}</div>
                  <div className="text-[10px] text-white/50">{t.role}</div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
