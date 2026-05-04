# Joki Tugas Kilat — v2 (Nego-First)

Website joki tugas dengan strategi **harga "Start" anchor + nego via WhatsApp**. Mobile-first 2026 design, zero backend, full static export — bisa deploy ke Vercel, Netlify, atau GitHub Pages.

## ✨ Apa yang Baru di v2

- **2-tab navigation** — cuma Home + Pesan (drop Lacak/Saya/Admin)
- **Zero admin panel** — pure frontend → WhatsApp
- **Manual price input** di booking — klien input harga deal yang udah disepakati admin via WA
- **15 kategori layanan** dengan badge "Start RpX" sebagai anchor
- **Hero rotate** 6 harga termurah dengan kinetic typography
- **Autosave draft** booking ke localStorage (10s interval, expire 24j)
- **Plus Jakarta Sans** + ambient cursor + Next.js 15 + React 19
- **Static export** ready

## 🚀 Setup

```bash
npm install
npm run dev
```

Buka `http://localhost:3000`.

## 📦 Build & Deploy

### Static Export (recommended)

```bash
npm run build
# Output: ./out/ — siap upload ke hosting static apapun
```

### Deploy ke Vercel

Push ke GitHub, import di vercel.com — zero config.

### Deploy ke GitHub Pages

```bash
npm run build
# Upload isi folder ./out/ ke branch gh-pages
```

### Deploy ke Netlify

Drag-drop folder `out/` ke netlify.com/drop.

## 📱 WhatsApp Admin

Nomor admin di `lib/whatsapp.ts`:
```ts
export const ADMIN_WA = '6281295991378';
```
Format: country code tanpa `+`, lalu nomor lengkap.

## 🎨 Customization

- **Daftar layanan & start price**: `lib/services.ts`
- **Warna brand**: `tailwind.config.ts` (`purple`, `cyan`, `pink`, `emerald`)
- **Pesan WhatsApp template**: `lib/whatsapp.ts` — fungsi `buildNegoMessage` & `buildBookingMessage`
- **Testimonial**: `components/sections/TestimonialsSection.tsx`
- **FAQ**: `components/sections/FAQSection.tsx`

## 🏗️ Tech Stack

- Next.js 15 (App Router, static export)
- React 19
- TypeScript strict
- Tailwind CSS 3.4
- Lucide icons
- Plus Jakarta Sans (variable font via next/font)

## 📁 Struktur

```
app/
  ├── page.tsx           # Landing
  ├── booking/page.tsx   # Wizard 5 langkah + sukses
  └── layout.tsx         # Root layout
components/
  ├── layout/   # Navbar, BottomNav, WhatsAppFAB
  ├── ui/       # Button, Input
  ├── effects/  # Mesh, Tilt, Confetti, AmbientCursor, RevealInit
  └── sections/ # Hero, Services, HowItWorks, Guarantee, Testi, FAQ, CTA
lib/
  ├── types.ts      # ServiceId, BookingDraft
  ├── services.ts   # 15 service categories
  ├── whatsapp.ts   # WA message builders
  └── utils.ts      # formatRupiah, autosave, validasi WA
```

## 💡 User Flow

1. **Browse homepage** → liat layanan + harga "Start RpX"
2. **Klik card** atau **"Chat Admin"** → buka WA dengan template nego
3. **Deal harga via WA** dengan admin
4. **Buka /booking** → isi 5 langkah:
   1. Identitas (nama, WA, email)
   2. Pilih kategori (no price shown)
   3. Input harga deal manual
   4. Detail tugas + deadline
   5. Konfirmasi → kirim ke WA
5. **Sukses page** dengan instruksi next step

## ⚡ Performa

- All anim CSS native, no Framer Motion
- Single global IntersectionObserver untuk reveal
- requestAnimationFrame throttle untuk cursor
- Static export = serve dari CDN
- `prefers-reduced-motion` di-respect penuh

## 🔒 Privacy

- Tidak ada backend / database
- Draft booking disimpan **hanya di localStorage browser klien**
- Auto-expire 24 jam
- Semua data dikirim langsung ke WA admin via `wa.me` URL

---

Built for Indonesian students 🇮🇩
