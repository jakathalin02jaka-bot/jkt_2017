// WhatsApp message builders & link helpers
// Pure frontend → wa.me. No admin, no backend.

import type { BookingDraft, ServiceCategory } from './types'
import { formatRupiah, formatDateID } from './utils'

/** Admin WhatsApp number (Indonesian format, no leading +) */
export const ADMIN_WA = '6281295991378'

export const ADMIN_WA_DISPLAY = '+62 812-9599-1378'

/** Format any wa.me URL with prefilled text */
function waLink(text: string): string {
  return `https://wa.me/${ADMIN_WA}?text=${encodeURIComponent(text)}`
}

/**
 * Build "ask for price" message — used on homepage CTA buttons.
 * Goal: warm intro, get admin to quote.
 */
export function buildNegoMessage(opts: {
  service?: ServiceCategory | null
  shortDetail?: string
  deadline?: string
}): string {
  const { service, shortDetail, deadline } = opts
  const lines = ['Halo admin Joki Kilat 👋', '']

  if (service) {
    lines.push(`Mau tanya harga untuk *${service.label}*.`)
  } else {
    lines.push('Mau tanya harga untuk salah satu layanan.')
  }

  if (shortDetail && shortDetail.trim()) {
    lines.push('')
    lines.push(`Detail: ${shortDetail.trim()}`)
  }

  if (deadline && deadline.trim()) {
    lines.push(`Deadline: ${deadline.trim()}`)
  }

  lines.push('')
  lines.push('Thanks! 🙏')
  return lines.join('\n')
}

/**
 * Build full structured booking message — used after form submit.
 * Format: monospace-friendly with separators for clean WA display.
 */
export function buildBookingMessage(
  draft: BookingDraft,
  service: ServiceCategory
): string {
  const sep = '───────────────'
  const lines: string[] = []

  lines.push('📋 BOOKING JOKI KILAT')
  lines.push(sep)
  lines.push(`👤 Nama: ${draft.nama}`)
  lines.push(`📱 WA: ${draft.whatsapp}`)
  if (draft.email && draft.email.trim()) {
    lines.push(`📧 Email: ${draft.email.trim()}`)
  }
  lines.push(`📂 Layanan: ${service.label}`)

  const harga = parseInt(draft.hargaDeal, 10)
  if (!Number.isNaN(harga) && harga > 0) {
    lines.push(`💰 Harga Deal: ${formatRupiah(harga)}`)
  }

  if (draft.extra && draft.extra.trim()) {
    const fieldLabel = service.dynamicField?.label.replace(' (opsional)', '') ?? 'Catatan'
    lines.push(`📌 ${fieldLabel}: ${draft.extra.trim()}`)
  }

  lines.push(`📝 Detail: ${draft.detail.trim()}`)

  if (draft.deadline) {
    lines.push(`⏰ Deadline: ${formatDateID(draft.deadline)}`)
  }

  lines.push(sep)
  lines.push('Mohon konfirmasi, admin. Terima kasih! 🙏')

  return lines.join('\n')
}

/** Quick "halo admin" link with no service context */
export function getAdminWaLink(prefilledText?: string): string {
  return waLink(prefilledText ?? 'Halo admin Joki Kilat 👋')
}

/** Build wa.me link for a nego inquiry */
export function getNegoLink(opts: Parameters<typeof buildNegoMessage>[0]): string {
  return waLink(buildNegoMessage(opts))
}

/** Build wa.me link for a complete booking */
export function getBookingLink(
  draft: BookingDraft,
  service: ServiceCategory
): string {
  return waLink(buildBookingMessage(draft, service))
}
