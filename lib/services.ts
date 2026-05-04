import type { ServiceCategory } from './types'

/**
 * SERVICE CATALOG — 15 categories.
 *
 * `startPrice` is DISPLAY-ONLY anchor pricing for homepage cards.
 * Real pricing is negotiated via WhatsApp before booking.
 * Booking page does NOT show or use these prices.
 */
export const SERVICES: ServiceCategory[] = [
  {
    id: 'makalah',
    label: 'Makalah / Essay',
    shortLabel: 'Makalah',
    startPrice: 45000,
    startPriceLabel: 'Start 45K',
    desc: 'Esai akademik, makalah, paper kuliah',
    icon: 'FileText',
    dynamicField: {
      label: 'Jumlah halaman (opsional)',
      placeholder: 'Contoh: 10 halaman',
      type: 'text',
    },
  },
  {
    id: 'ppt',
    label: 'PPT / Slide Presentasi',
    shortLabel: 'PPT',
    startPrice: 25000,
    startPriceLabel: 'Start 25K',
    desc: 'Slide presentasi profesional',
    icon: 'Presentation',
    dynamicField: {
      label: 'Tema / jumlah slide (opsional)',
      placeholder: 'Contoh: tema biru, 15 slide',
      type: 'text',
    },
  },
  {
    id: 'ketik',
    label: 'Ketik / Tulis Tangan',
    shortLabel: 'Ketik',
    startPrice: 30000,
    startPriceLabel: 'Start 30K',
    desc: 'Ketik dokumen dari tulisan tangan / scan',
    icon: 'PenLine',
    dynamicField: {
      label: 'Format hasil (opsional)',
      placeholder: 'Contoh: Word / PDF',
      type: 'text',
    },
  },
  {
    id: 'parafrase',
    label: 'Parafrase',
    shortLabel: 'Parafrase',
    startPrice: 40000,
    startPriceLabel: 'Start 40K',
    desc: 'Rewrite teks supaya lolos plagiarisme',
    icon: 'Repeat2',
    dynamicField: {
      label: 'Target plagiarisme (opsional)',
      placeholder: 'Contoh: di bawah 20%',
      type: 'text',
    },
  },
  {
    id: 'transkrip',
    label: 'Transkrip Audio / Video',
    shortLabel: 'Transkrip',
    startPrice: 50000,
    startPriceLabel: 'Start 50K',
    desc: 'Transcribe audio / video ke teks',
    icon: 'Mic',
    dynamicField: {
      label: 'Durasi (opsional)',
      placeholder: 'Contoh: 30 menit',
      type: 'text',
    },
  },
  {
    id: 'cv',
    label: 'Resume / CV',
    shortLabel: 'CV',
    startPrice: 100000,
    startPriceLabel: 'Start 100K',
    desc: 'CV profesional ATS-friendly',
    icon: 'IdCard',
    dynamicField: {
      label: 'Posisi yang dilamar (opsional)',
      placeholder: 'Contoh: Frontend Developer',
      type: 'text',
    },
  },
  {
    id: 'olahdata',
    label: 'Olah Data / SPSS',
    shortLabel: 'Olah Data',
    startPrice: 85000,
    startPriceLabel: 'Start 85K',
    desc: 'Analisis statistik, SPSS, Excel',
    icon: 'BarChart3',
    dynamicField: {
      label: 'Tools / metode (opsional)',
      placeholder: 'Contoh: SPSS uji T-test',
      type: 'text',
    },
  },
  {
    id: 'desainpost',
    label: 'Desain Postingan',
    shortLabel: 'Desain Post',
    startPrice: 50000,
    startPriceLabel: 'Start 50K',
    desc: 'Feed Instagram, poster, banner',
    icon: 'Image',
    dynamicField: {
      label: 'Ukuran / format (opsional)',
      placeholder: 'Contoh: 1080×1080 IG',
      type: 'text',
    },
  },
  {
    id: 'editvideo',
    label: 'Edit Video / Reels',
    shortLabel: 'Edit Video',
    startPrice: 100000,
    startPriceLabel: 'Start 100K',
    desc: 'Edit reels, vlog, video presentasi',
    icon: 'Video',
    dynamicField: {
      label: 'Durasi / style (opsional)',
      placeholder: 'Contoh: 60 detik, cinematic',
      type: 'text',
    },
  },
  {
    id: 'jurnal',
    label: 'Jurnal Ilmiah',
    shortLabel: 'Jurnal',
    startPrice: 80000,
    startPriceLabel: 'Start 80K',
    desc: 'Artikel jurnal, review, sitasi',
    icon: 'BookOpen',
    dynamicField: {
      label: 'Bidang / template (opsional)',
      placeholder: 'Contoh: SINTA 2 ekonomi',
      type: 'text',
    },
  },
  {
    id: 'coding',
    label: 'Coding / Tugas IT',
    shortLabel: 'Coding',
    startPrice: 135000,
    startPriceLabel: 'Start 135K',
    desc: 'Tugas pemrograman, algoritma, debug',
    icon: 'Code2',
    dynamicField: {
      label: 'Bahasa / tech stack (opsional)',
      placeholder: 'Contoh: Python, Java, C++',
      type: 'text',
    },
  },
  {
    id: 'website',
    label: 'Website / Web App',
    shortLabel: 'Website',
    startPrice: 250000,
    startPriceLabel: 'Start 250K',
    desc: 'Landing page, portofolio, web app',
    icon: 'Globe',
    dynamicField: {
      label: 'Fitur yang diinginkan (opsional)',
      placeholder: 'Contoh: 5 halaman, form, login',
      type: 'textarea',
    },
  },
  {
    id: 'logo',
    label: 'Desain Logo',
    shortLabel: 'Logo',
    startPrice: 80000,
    startPriceLabel: 'Start 80K',
    desc: 'Logo brand, lengkap dengan source file',
    icon: 'Palette',
    dynamicField: {
      label: 'Style / referensi (opsional)',
      placeholder: 'Contoh: minimalis, warna biru',
      type: 'text',
    },
  },
  {
    id: 'proposal',
    label: 'Proposal',
    shortLabel: 'Proposal',
    startPrice: 90000,
    startPriceLabel: 'Start 90K',
    desc: 'Proposal kegiatan, sponsor, skripsi',
    icon: 'GraduationCap',
    dynamicField: {
      label: 'Jenis / format (opsional)',
      placeholder: 'Contoh: proposal sponsor event',
      type: 'text',
    },
  },
  {
    id: 'lainnya',
    label: 'Lainnya',
    shortLabel: 'Lainnya',
    startPrice: 5000,
    startPriceLabel: 'Start 5K',
    desc: 'Tugas lain — chat dulu untuk konsultasi',
    icon: 'Sparkles',
    dynamicField: {
      label: 'Tipe tugas (opsional)',
      placeholder: 'Jelaskan singkat',
      type: 'text',
    },
  },
]

/** O(1) lookup map */
export const SERVICE_BY_ID: Record<string, ServiceCategory> = SERVICES.reduce(
  (acc, s) => ({ ...acc, [s.id]: s }),
  {}
)

export function getService(id: string | null | undefined): ServiceCategory | null {
  if (!id) return null
  return SERVICE_BY_ID[id] ?? null
}
