'use client'

import Link from 'next/link'
import { useEffect, useMemo, useRef, useState } from 'react'
import {
  ArrowLeft, ArrowRight, Send, Check, AlertCircle, MessageCircle,
  User, Phone, Mail, FileText, Presentation, PenLine, Repeat2, Mic,
  IdCard, BarChart3, Image as ImageIcon, Video, BookOpen, Code2,
  Globe, Palette, GraduationCap, Sparkles, CalendarDays, Wallet,
  type LucideIcon,
} from 'lucide-react'

import { Navbar } from '@/components/layout/Navbar'
import { ButtonGlow } from '@/components/ui/ButtonGlow'
import { InputFloat, TextareaFloat } from '@/components/ui/InputFloat'
import { ConfettiLite } from '@/components/effects/ConfettiLite'

import { SERVICES, getService } from '@/lib/services'
import { type ServiceId, type BookingDraft, EMPTY_DRAFT } from '@/lib/types'
import { getBookingLink, getAdminWaLink } from '@/lib/whatsapp'
import {
  cn, haptic, isValidWA, normalizeWA,
  loadDraft, saveDraft, clearDraft, formatRupiah,
} from '@/lib/utils'

const ICON_MAP: Record<string, LucideIcon> = {
  FileText, Presentation, PenLine, Repeat2, Mic, IdCard, BarChart3,
  Image: ImageIcon, Video, BookOpen, Code2, Globe, Palette,
  GraduationCap, Sparkles,
}

type Step = 1 | 2 | 3 | 4 | 5 | 6 // 6 = success

const STEPS_INFO: { n: Step; label: string }[] = [
  { n: 1, label: 'Identitas' },
  { n: 2, label: 'Layanan' },
  { n: 3, label: 'Harga Deal' },
  { n: 4, label: 'Detail' },
  { n: 5, label: 'Konfirmasi' },
]

export default function BookingPage() {
  const [step, setStep] = useState<Step>(1)
  const [draft, setDraft] = useState<BookingDraft>(EMPTY_DRAFT)
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [restored, setRestored] = useState(false)
  const autosaveRef = useRef<ReturnType<typeof setInterval> | null>(null)

  const service = useMemo(() => getService(draft.serviceId), [draft.serviceId])

  /* ─── Draft restore on mount ─── */
  useEffect(() => {
    const saved = loadDraft()
    if (saved) {
      setDraft({ ...EMPTY_DRAFT, ...saved })
      setRestored(true)
      const t = setTimeout(() => setRestored(false), 4000)
      return () => clearTimeout(t)
    }
  }, [])

  /* ─── Autosave every 10s while editing ─── */
  useEffect(() => {
    if (step === 6) return
    autosaveRef.current = setInterval(() => {
      saveDraft({ ...draft, savedAt: new Date().toISOString() })
    }, 10000)
    return () => {
      if (autosaveRef.current) clearInterval(autosaveRef.current)
    }
  }, [draft, step])

  /* ─── Field setters ─── */
  const set = <K extends keyof BookingDraft>(key: K, value: BookingDraft[K]) => {
    setDraft((d) => ({ ...d, [key]: value }))
    setErrors((e) => {
      if (!e[key as string]) return e
      const next = { ...e }
      delete next[key as string]
      return next
    })
  }

  /* ─── Validation per step ─── */
  const validate = (s: Step): boolean => {
    const e: Record<string, string> = {}
    if (s === 1) {
      if (!draft.nama.trim()) e.nama = 'Nama wajib diisi'
      else if (draft.nama.trim().length < 2) e.nama = 'Nama minimal 2 karakter'
      if (!draft.whatsapp.trim()) e.whatsapp = 'Nomor WA wajib diisi'
      else if (!isValidWA(draft.whatsapp)) e.whatsapp = 'Format WA tidak valid (08xxx)'
      if (draft.email.trim() && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(draft.email))
        e.email = 'Format email tidak valid'
    }
    if (s === 2) {
      if (!draft.serviceId) e.serviceId = 'Pilih kategori layanan'
    }
    if (s === 3) {
      const n = parseInt(draft.hargaDeal, 10)
      if (!draft.hargaDeal.trim()) e.hargaDeal = 'Harga deal wajib diisi'
      else if (Number.isNaN(n)) e.hargaDeal = 'Harus berupa angka'
      else if (n < 3000) e.hargaDeal = 'Minimum Rp3.000'
    }
    if (s === 4) {
      if (!draft.detail.trim()) e.detail = 'Detail tugas wajib diisi'
      else if (draft.detail.trim().length < 10) e.detail = 'Detail terlalu singkat (min 10 karakter)'
      if (!draft.deadline) e.deadline = 'Deadline wajib diisi'
    }
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const next = () => {
    haptic(10)
    if (!validate(step)) return
    setStep((s) => Math.min(5, s + 1) as Step)
    if (typeof window !== 'undefined') window.scrollTo({ top: 0, behavior: 'smooth' })
  }
  const back = () => {
    haptic(6)
    setStep((s) => Math.max(1, s - 1) as Step)
    if (typeof window !== 'undefined') window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const submit = () => {
    if (!service) return
    haptic(20)
    const link = getBookingLink(draft, service)
    // open WA
    if (typeof window !== 'undefined') window.open(link, '_blank', 'noopener,noreferrer')
    // clear draft & go to success
    clearDraft()
    setStep(6)
    if (typeof window !== 'undefined') window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const resetAll = () => {
    clearDraft()
    setDraft(EMPTY_DRAFT)
    setErrors({})
    setStep(1)
  }

  return (
    <>
      <Navbar />
      <main className="relative pt-20 pb-12">
        <div className="mx-auto max-w-xl px-5">
          {/* Header */}
          {step !== 6 && (
            <header className="mb-7">
              <Link
                href="/"
                onClick={() => haptic(6)}
                className="mb-4 inline-flex items-center gap-1.5 text-xs font-medium text-white/60 transition-colors hover:text-white/90"
              >
                <ArrowLeft size={14} />
                Kembali ke beranda
              </Link>
              <h1 className="text-3xl font-extrabold tracking-tight">
                <span className="gradient-text">Booking</span> Tugas
              </h1>
              <p className="mt-1.5 text-sm text-white/55">
                Isi data sesuai harga yang udah deal sama admin via WA.
              </p>
            </header>
          )}

          {/* Restored banner */}
          {restored && (
            <div className="mb-5 flex items-start gap-2.5 rounded-xl border border-cyan-500/30 bg-cyan-500/10 p-3 animate-fade-up">
              <div className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-cyan-500/20">
                <Check size={14} className="text-cyan-300" />
              </div>
              <div className="flex-1">
                <div className="text-[13px] font-bold text-cyan-200">
                  Draft kamu kepulihan!
                </div>
                <p className="text-[11px] text-cyan-300/70">
                  Tinggal lanjut dari yang udah diisi sebelumnya.
                </p>
              </div>
              <button
                onClick={resetAll}
                className="text-[11px] font-medium text-cyan-300/80 underline-offset-2 hover:underline"
              >
                Mulai ulang
              </button>
            </div>
          )}

          {/* Progress bar (steps 1-5 only) */}
          {step <= 5 && (
            <ProgressBar current={step} />
          )}

          {/* Step content */}
          {step === 1 && <StepIdentity draft={draft} errors={errors} set={set} />}
          {step === 2 && <StepService draft={draft} errors={errors} set={set} />}
          {step === 3 && <StepPrice draft={draft} errors={errors} set={set} />}
          {step === 4 && <StepDetails draft={draft} errors={errors} set={set} />}
          {step === 5 && service && <StepConfirm draft={draft} service={service} />}
          {step === 6 && <StepSuccess />}

          {/* Footer actions */}
          {step <= 5 && (
            <div className="mt-7 flex gap-3">
              {step > 1 && (
                <ButtonGlow
                  variant="secondary"
                  size="lg"
                  onClick={back}
                  leftIcon={<ArrowLeft size={18} />}
                >
                  Kembali
                </ButtonGlow>
              )}
              {step < 5 && (
                <ButtonGlow
                  variant="primary"
                  size="lg"
                  fullWidth
                  onClick={next}
                  rightIcon={<ArrowRight size={18} />}
                >
                  Lanjut
                </ButtonGlow>
              )}
              {step === 5 && (
                <ButtonGlow
                  variant="success"
                  size="lg"
                  fullWidth
                  shimmer
                  onClick={submit}
                  rightIcon={<Send size={18} />}
                >
                  Kirim ke WhatsApp
                </ButtonGlow>
              )}
            </div>
          )}
        </div>
      </main>
    </>
  )
}

/* ───────────────── Step Components ───────────────── */

function ProgressBar({ current }: { current: Step }) {
  return (
    <div className="mb-7">
      <div className="mb-3 flex items-center justify-between">
        <span className="text-[11px] font-bold uppercase tracking-wider text-white/50">
          Langkah {current} / 5
        </span>
        <span className="gradient-text text-[11px] font-bold uppercase tracking-wider">
          {STEPS_INFO[current - 1]?.label}
        </span>
      </div>
      <div className="h-1.5 overflow-hidden rounded-full bg-white/8">
        <div
          className="h-full rounded-full bg-gradient-to-r from-purple-500 via-cyan-500 to-pink-500 transition-all duration-500 shadow-[0_0_12px_rgba(124,58,237,0.6)]"
          style={{ width: `${(current / 5) * 100}%` }}
        />
      </div>
    </div>
  )
}

function StepIdentity({
  draft, errors, set,
}: {
  draft: BookingDraft
  errors: Record<string, string>
  set: <K extends keyof BookingDraft>(k: K, v: BookingDraft[K]) => void
}) {
  return (
    <div className="space-y-4 animate-fade-up">
      <h2 className="text-xl font-bold text-white/95">Siapa yang booking?</h2>

      <InputFloat
        label="Nama lengkap"
        leftIcon={<User size={18} />}
        value={draft.nama}
        onChange={(e) => set('nama', e.target.value)}
        error={errors.nama}
        autoComplete="name"
      />

      <InputFloat
        label="Nomor WhatsApp"
        type="tel"
        inputMode="tel"
        leftIcon={<Phone size={18} />}
        value={draft.whatsapp}
        onChange={(e) => set('whatsapp', e.target.value)}
        onBlur={() => set('whatsapp', normalizeWA(draft.whatsapp))}
        error={errors.whatsapp}
        autoComplete="tel"
        placeholder="08xxxxxxxxxx"
      />

      <InputFloat
        label="Email (opsional)"
        type="email"
        inputMode="email"
        leftIcon={<Mail size={18} />}
        value={draft.email}
        onChange={(e) => set('email', e.target.value)}
        error={errors.email}
        autoComplete="email"
      />
    </div>
  )
}

function StepService({
  draft, errors, set,
}: {
  draft: BookingDraft
  errors: Record<string, string>
  set: <K extends keyof BookingDraft>(k: K, v: BookingDraft[K]) => void
}) {
  return (
    <div className="animate-fade-up">
      <h2 className="text-xl font-bold text-white/95">Pilih kategori layanan</h2>
      <p className="mt-1 text-sm text-white/55">
        Pilih sesuai layanan yang udah kamu deal sama admin.
      </p>

      {errors.serviceId && (
        <div className="mt-3 flex items-center gap-2 rounded-xl border border-red-500/30 bg-red-500/10 px-3 py-2 text-xs text-red-300">
          <AlertCircle size={14} />
          {errors.serviceId}
        </div>
      )}

      <ul className="mt-5 grid grid-cols-2 gap-2.5">
        {SERVICES.map((s) => {
          const Icon = ICON_MAP[s.icon] ?? Sparkles
          const selected = draft.serviceId === s.id
          return (
            <li key={s.id}>
              <button
                type="button"
                onClick={() => {
                  haptic(8)
                  set('serviceId', s.id as ServiceId)
                }}
                aria-pressed={selected}
                className={cn(
                  'group relative flex h-full w-full flex-col items-start gap-2 rounded-2xl border p-3.5 text-left transition-all duration-200 active:scale-[0.97]',
                  selected
                    ? 'border-purple-500/60 bg-purple-500/10 shadow-[0_0_20px_-4px_rgba(124,58,237,0.55)]'
                    : 'glass border-white/10 hover:border-white/20',
                )}
              >
                {selected && (
                  <span className="absolute right-2 top-2 flex h-5 w-5 items-center justify-center rounded-full bg-gradient-to-br from-purple-500 to-pink-500">
                    <Check size={11} className="text-white" strokeWidth={3} />
                  </span>
                )}
                <div className={cn(
                  'flex h-9 w-9 items-center justify-center rounded-xl transition-colors',
                  selected ? 'bg-purple-500/20' : 'bg-white/5 group-hover:bg-white/10',
                )}>
                  <Icon size={18} className={selected ? 'text-purple-300' : 'text-white/70'} strokeWidth={2.2} />
                </div>
                <div>
                  <div className="text-[13px] font-bold leading-tight text-white/95">
                    {s.shortLabel}
                  </div>
                  <div className="mt-0.5 line-clamp-2 text-[10px] leading-snug text-white/50">
                    {s.desc}
                  </div>
                </div>
              </button>
            </li>
          )
        })}
      </ul>
    </div>
  )
}

function StepPrice({
  draft, errors, set,
}: {
  draft: BookingDraft
  errors: Record<string, string>
  set: <K extends keyof BookingDraft>(k: K, v: BookingDraft[K]) => void
}) {
  const num = parseInt(draft.hargaDeal, 10)
  const hasValid = !Number.isNaN(num) && num >= 3000

  return (
    <div className="animate-fade-up">
      <h2 className="text-xl font-bold text-white/95">Harga deal</h2>
      <p className="mt-1 text-sm text-white/55">
        Masukkan harga yang sudah disepakati via chat WA.
      </p>

      {/* Reminder card */}
      <div className="mt-5 flex items-start gap-3 rounded-2xl border border-amber-500/20 bg-amber-500/5 p-3.5">
        <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-amber-500/15">
          <AlertCircle size={16} className="text-amber-300" />
        </div>
        <div className="flex-1">
          <div className="text-[13px] font-bold text-amber-200">Belum deal harga?</div>
          <p className="mt-0.5 text-[11px] leading-relaxed text-amber-200/70">
            Chat admin dulu untuk dapat penawaran sesuai kebutuhan. Setelah deal, baru lanjut isi sini.
          </p>
          <a
            href={getAdminWaLink('Halo admin Joki Kilat 👋 mau nego harga dulu nih')}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2.5 inline-flex items-center gap-1.5 rounded-full bg-emerald-500/15 px-2.5 py-1 text-[11px] font-bold text-emerald-300 hover:bg-emerald-500/25 transition-colors"
          >
            <MessageCircle size={11} />
            Chat Admin
          </a>
        </div>
      </div>

      <div className="mt-5">
        <InputFloat
          label="Harga Deal dengan Admin (Rp)"
          type="text"
          inputMode="numeric"
          leftIcon={<Wallet size={18} />}
          value={draft.hargaDeal}
          onChange={(e) => {
            const cleaned = e.target.value.replace(/\D/g, '')
            set('hargaDeal', cleaned)
          }}
          error={errors.hargaDeal}
          placeholder="Contoh: 50000"
        />
        <p className="mt-2 px-1 text-[11px] text-white/45">
          Masukkan harga yang sudah disepakati via chat WA. Minimum Rp3.000.
        </p>

        {hasValid && (
          <div className="mt-4 rounded-2xl border border-emerald-500/30 bg-emerald-500/5 p-4 text-center animate-fade-up">
            <div className="text-[10px] font-bold uppercase tracking-wider text-emerald-300/80">
              Harga Deal
            </div>
            <div className="mt-1 text-3xl font-extrabold text-emerald-300">
              {formatRupiah(num)}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

function StepDetails({
  draft, errors, set,
}: {
  draft: BookingDraft
  errors: Record<string, string>
  set: <K extends keyof BookingDraft>(k: K, v: BookingDraft[K]) => void
}) {
  const service = getService(draft.serviceId)
  const dyn = service?.dynamicField

  return (
    <div className="space-y-4 animate-fade-up">
      <h2 className="text-xl font-bold text-white/95">Detail tugas</h2>
      <p className="-mt-2 text-sm text-white/55">
        Ceritakan apa yang dibutuhkan supaya admin langsung bisa kerja.
      </p>

      <TextareaFloat
        label="Deskripsi tugas"
        value={draft.detail}
        onChange={(e) => set('detail', e.target.value)}
        error={errors.detail}
        rows={4}
        placeholder="Contoh: Makalah tentang dampak AI di pendidikan, 10 halaman, gaya APA..."
      />

      {dyn && (
        <InputFloat
          label={dyn.label}
          type={dyn.type === 'number' ? 'number' : 'text'}
          value={draft.extra}
          onChange={(e) => set('extra', e.target.value)}
          placeholder={dyn.placeholder}
        />
      )}

      <div>
        <label htmlFor="deadline" className="mb-2 block px-1 text-[11px] font-bold uppercase tracking-wider text-white/60">
          <CalendarDays size={12} className="mr-1 inline" />
          Deadline
        </label>
        <input
          id="deadline"
          type="datetime-local"
          value={draft.deadline}
          onChange={(e) => set('deadline', e.target.value)}
          className={cn(
            'w-full rounded-2xl border bg-surface-1 px-4 py-3.5 text-[15px] font-medium text-white/95',
            'transition-all focus:outline-none focus:ring-2 focus:ring-purple-500/30',
            errors.deadline ? 'border-red-500/60' : 'border-white/10 focus:border-purple-500/60',
          )}
          style={{ colorScheme: 'dark' }}
        />
        {errors.deadline && (
          <p className="mt-1.5 px-1 text-[11px] text-red-400">{errors.deadline}</p>
        )}
      </div>
    </div>
  )
}

function StepConfirm({
  draft, service,
}: {
  draft: BookingDraft
  service: NonNullable<ReturnType<typeof getService>>
}) {
  const Icon = ICON_MAP[service.icon] ?? Sparkles
  const harga = parseInt(draft.hargaDeal, 10)

  return (
    <div className="space-y-4 animate-fade-up">
      <h2 className="text-xl font-bold text-white/95">Cek lagi sebelum kirim</h2>
      <p className="-mt-2 text-sm text-white/55">
        Pastikan semua data sesuai. Setelah klik kirim, akan diteruskan ke WhatsApp admin.
      </p>

      <div className="space-y-2.5 rounded-2xl border border-white/10 glass p-4">
        <Row label="Nama" value={draft.nama} />
        <Row label="WhatsApp" value={draft.whatsapp} />
        {draft.email && <Row label="Email" value={draft.email} />}
        <Row
          label="Layanan"
          valueNode={
            <span className="inline-flex items-center gap-1.5 font-bold text-white/95">
              <Icon size={14} className="text-purple-300" />
              {service.label}
            </span>
          }
        />
        <Row
          label="Harga Deal"
          valueNode={
            <span className="font-extrabold gradient-text">{formatRupiah(harga)}</span>
          }
        />
        {draft.extra && (
          <Row
            label={service.dynamicField?.label.replace(' (opsional)', '') ?? 'Catatan'}
            value={draft.extra}
          />
        )}
        <Row label="Deadline" value={new Date(draft.deadline).toLocaleString('id-ID', {
          weekday: 'long', day: 'numeric', month: 'long', year: 'numeric', hour: '2-digit', minute: '2-digit',
        })} />
        <div className="border-t border-white/10 pt-3">
          <div className="text-[11px] font-bold uppercase tracking-wider text-white/45">
            Detail Tugas
          </div>
          <p className="mt-1.5 whitespace-pre-wrap text-[13px] leading-relaxed text-white/85">
            {draft.detail}
          </p>
        </div>
      </div>

      <div className="flex items-start gap-2.5 rounded-xl border border-cyan-500/20 bg-cyan-500/5 p-3">
        <MessageCircle size={14} className="mt-0.5 shrink-0 text-cyan-300" />
        <p className="text-[11px] leading-relaxed text-cyan-200/80">
          Tombol "Kirim ke WhatsApp" akan membuka WA dengan pesan booking yang sudah diformat. Tinggal klik kirim di WA.
        </p>
      </div>
    </div>
  )
}

function Row({ label, value, valueNode }: { label: string; value?: string; valueNode?: React.ReactNode }) {
  return (
    <div className="flex flex-wrap items-baseline justify-between gap-2 text-sm">
      <span className="text-[11px] font-bold uppercase tracking-wider text-white/45">
        {label}
      </span>
      <span className="text-right text-white/90">
        {valueNode ?? value}
      </span>
    </div>
  )
}

function StepSuccess() {
  return (
    <div className="relative animate-fade-up">
      <ConfettiLite trigger />
      <div className="text-center pt-8">
        <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-emerald-500 to-teal-500 shadow-[0_0_40px_-4px_rgba(16,185,129,0.7)]">
          <Check size={40} className="text-white" strokeWidth={3} />
        </div>
        <h1 className="text-3xl font-extrabold text-white/95">
          Booking <span className="gradient-text">terkirim!</span>
        </h1>
        <p className="mx-auto mt-3 max-w-sm text-sm leading-relaxed text-white/65">
          Pesan booking udah dikirim ke WhatsApp admin. Cek WA kamu — admin akan balas konfirmasi sebentar lagi.
        </p>

        <div className="mt-8 rounded-2xl border border-emerald-500/20 bg-emerald-500/5 p-4 text-left">
          <div className="text-[11px] font-bold uppercase tracking-wider text-emerald-300/80">
            Apa selanjutnya?
          </div>
          <ol className="mt-3 space-y-2 text-[13px] text-white/75">
            <li className="flex gap-2.5">
              <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-500/20 text-[10px] font-bold text-emerald-300">1</span>
              Admin balas konfirmasi via WA dalam {'<'} 10 menit
            </li>
            <li className="flex gap-2.5">
              <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-500/20 text-[10px] font-bold text-emerald-300">2</span>
              Lakukan DP / pembayaran sesuai instruksi admin
            </li>
            <li className="flex gap-2.5">
              <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-500/20 text-[10px] font-bold text-emerald-300">3</span>
              Tugas dikerjakan, terima preview, lanjut pelunasan
            </li>
          </ol>
        </div>

        <div className="mt-7">
          <Link href="/" onClick={() => haptic(8)}>
            <ButtonGlow
              variant="primary"
              size="lg"
              fullWidth
              leftIcon={<ArrowLeft size={18} />}
            >
              Kembali ke Beranda
            </ButtonGlow>
          </Link>
        </div>
      </div>
    </div>
  )
}
