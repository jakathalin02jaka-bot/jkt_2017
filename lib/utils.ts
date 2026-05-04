// utility helpers — no business logic from old version remains

import { type ClassValue, clsx } from 'clsx'
import type { BookingDraft } from './types'

/** Tailwind-aware className merger */
export function cn(...inputs: ClassValue[]): string {
  return clsx(inputs)
}

/** Format number to "Rp1.234.567" */
export function formatRupiah(value: number | string): string {
  const n = typeof value === 'string' ? parseInt(value, 10) : value
  if (Number.isNaN(n) || !Number.isFinite(n)) return 'Rp0'
  return 'Rp' + Math.round(n).toLocaleString('id-ID')
}

/** Compact "Rp45rb" or "Rp250rb" or "Rp1,2jt" — for badges */
export function formatRupiahCompact(value: number): string {
  if (value < 1000) return `Rp${value}`
  if (value < 1_000_000) return `Rp${Math.round(value / 1000)}rb`
  const jt = value / 1_000_000
  return `Rp${jt.toFixed(jt % 1 === 0 ? 0 : 1).replace('.', ',')}jt`
}

/** Format ISO datetime-local or ISO string to friendly Indonesian date */
export function formatDateID(value: string): string {
  if (!value) return '-'
  const d = new Date(value)
  if (Number.isNaN(d.getTime())) return value
  // e.g. "Senin, 5 Mei 2026, 14:30"
  const date = d.toLocaleDateString('id-ID', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })
  const hh = String(d.getHours()).padStart(2, '0')
  const mm = String(d.getMinutes()).padStart(2, '0')
  return `${date}, ${hh}:${mm}`
}

/** Validate Indonesian WA number (08xx, +62xx, 62xx) */
export function isValidWA(s: string): boolean {
  const cleaned = s.replace(/[^\d+]/g, '')
  return /^(\+?62|0)8\d{7,12}$/.test(cleaned)
}

/** Normalize Indonesian WA to local 08xx format */
export function normalizeWA(s: string): string {
  let cleaned = s.replace(/[^\d+]/g, '')
  if (cleaned.startsWith('+62')) cleaned = '0' + cleaned.slice(3)
  else if (cleaned.startsWith('62')) cleaned = '0' + cleaned.slice(2)
  return cleaned
}

/** Trigger device haptic (no-op on unsupported devices) */
export function haptic(ms = 10): void {
  if (typeof window === 'undefined') return
  try {
    if ('vibrate' in navigator) navigator.vibrate(ms)
  } catch {
    /* silent */
  }
}

/* ─── Autosave Booking Draft ────────────────────────────── */

const DRAFT_KEY = 'jtk:booking-draft'

export function loadDraft(): Partial<BookingDraft> | null {
  if (typeof window === 'undefined') return null
  try {
    const raw = localStorage.getItem(DRAFT_KEY)
    if (!raw) return null
    const parsed = JSON.parse(raw) as Partial<BookingDraft>
    // expire drafts older than 24h
    if (parsed.savedAt) {
      const age = Date.now() - new Date(parsed.savedAt).getTime()
      if (age > 24 * 60 * 60 * 1000) {
        localStorage.removeItem(DRAFT_KEY)
        return null
      }
    }
    return parsed
  } catch {
    return null
  }
}

export function saveDraft(draft: BookingDraft): void {
  if (typeof window === 'undefined') return
  try {
    const payload = { ...draft, savedAt: new Date().toISOString() }
    localStorage.setItem(DRAFT_KEY, JSON.stringify(payload))
  } catch {
    /* quota exceeded — silent */
  }
}

export function clearDraft(): void {
  if (typeof window === 'undefined') return
  try {
    localStorage.removeItem(DRAFT_KEY)
  } catch {
    /* silent */
  }
}
