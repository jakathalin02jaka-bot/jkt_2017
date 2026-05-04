// Joki Tugas Kilat — Type Definitions

export type ServiceId =
  | 'makalah'
  | 'ppt'
  | 'ketik'
  | 'parafrase'
  | 'transkrip'
  | 'cv'
  | 'olahdata'
  | 'desainpost'
  | 'editvideo'
  | 'jurnal'
  | 'coding'
  | 'website'
  | 'logo'
  | 'proposal'
  | 'lainnya'

export interface ServiceCategory {
  id: ServiceId
  label: string
  shortLabel: string      // for compact UI (badges, chips)
  startPrice: number      // display anchor only — NOT used in checkout
  startPriceLabel: string // pre-formatted "Start 45K" for performance
  desc: string            // short description for cards
  icon: string            // lucide icon name
  /** dynamic field config for booking step 4 */
  dynamicField?: {
    label: string
    placeholder: string
    type: 'text' | 'number' | 'textarea'
  }
}

export interface BookingDraft {
  // Step 1
  nama: string
  whatsapp: string
  email: string
  // Step 2
  serviceId: ServiceId | null
  // Step 3
  hargaDeal: string  // string for input, parsed at submit
  // Step 4
  detail: string
  deadline: string
  // dynamic optional field
  extra: string
  // meta
  savedAt: string
}

export const EMPTY_DRAFT: BookingDraft = {
  nama: '',
  whatsapp: '',
  email: '',
  serviceId: null,
  hargaDeal: '',
  detail: '',
  deadline: '',
  extra: '',
  savedAt: '',
}
