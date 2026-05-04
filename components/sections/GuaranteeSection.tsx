import { ShieldCheck, RefreshCw, Lock, Clock, Headphones, BadgeCheck } from 'lucide-react'

const ITEMS = [
  { Icon: Clock,        title: 'Respons Cepat',     desc: 'Admin balas {<} 10 menit di jam aktif',    tone: 'cyan' },
  { Icon: RefreshCw,    title: 'Revisi Sampai OK',  desc: 'Selama dalam scope kesepakatan awal',  tone: 'purple' },
  { Icon: Lock,         title: 'Data Aman',         desc: 'File dihapus 7 hari setelah selesai',  tone: 'pink' },
  { Icon: ShieldCheck,  title: 'No Plagiarisme',    desc: 'Cek Turnitin/plag-checker sesuai req', tone: 'emerald' },
  { Icon: Headphones,   title: 'Support Penuh',     desc: 'Bantuan presentasi & penjelasan hasil',tone: 'amber' },
  { Icon: BadgeCheck,   title: '500+ Klien',        desc: 'Mahasiswa & profesional puas',         tone: 'rose' },
] as const

const TONE_MAP = {
  cyan:    { bg: 'bg-cyan-500/10',    border: 'border-cyan-500/20',    icon: 'text-cyan-300' },
  purple:  { bg: 'bg-purple-500/10',  border: 'border-purple-500/20',  icon: 'text-purple-300' },
  pink:    { bg: 'bg-pink-500/10',    border: 'border-pink-500/20',    icon: 'text-pink-300' },
  emerald: { bg: 'bg-emerald-500/10', border: 'border-emerald-500/20', icon: 'text-emerald-300' },
  amber:   { bg: 'bg-amber-500/10',   border: 'border-amber-500/20',   icon: 'text-amber-300' },
  rose:    { bg: 'bg-rose-500/10',    border: 'border-rose-500/20',    icon: 'text-rose-300' },
} as const

export function GuaranteeSection() {
  return (
    <section className="relative py-12 sm:py-16">
      <div className="mx-auto max-w-xl px-5">
        <div className="reveal mb-2 flex items-center gap-2">
          <span className="h-px flex-1 bg-gradient-to-r from-transparent via-emerald-500/40 to-transparent" />
          <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-emerald-300/80">
            Garansi
          </span>
          <span className="h-px flex-1 bg-gradient-to-l from-transparent via-emerald-500/40 to-transparent" />
        </div>
        <h2 className="reveal text-center text-[clamp(1.5rem,5.5vw,2rem)] font-extrabold leading-tight tracking-tight">
          Komitmen <span className="gradient-text">kami</span>
        </h2>

        <ul className="mt-7 grid grid-cols-2 gap-3">
          {ITEMS.map((it, i) => {
            const tone = TONE_MAP[it.tone]
            return (
              <li
                key={it.title}
                className="reveal"
                style={{ animationDelay: `${i * 60}ms` }}
              >
                <div className={`glass h-full rounded-2xl border ${tone.border} p-3.5`}>
                  <div className={`mb-2 inline-flex h-9 w-9 items-center justify-center rounded-xl ${tone.bg}`}>
                    <it.Icon size={18} className={tone.icon} strokeWidth={2.2} />
                  </div>
                  <h3 className="text-sm font-bold leading-tight text-white/95">
                    {it.title}
                  </h3>
                  <p className="mt-1 text-[11px] leading-snug text-white/55">
                    {it.desc}
                  </p>
                </div>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
