# design.md — Design System

> Sumber kebenaran visual. Turunan *prinsip* dari referensi (industrial-minimalis,
> Swiss/editorial). **Bukan** untuk menyalin brand, logo, foto, atau teks pihak lain.
> Nilai warna di bawah **perkiraan** — ganti dengan palet brand sendiri.

## 1. Arah Visual
Industrial, presisi, editorial, tepercaya. Banyak ruang putih, garis hairline,
judul raksasa, satu aksen warna, satu seksi gelap sebagai kontras. Terasa teknis
dan terukur, bukan "startup generik".

**Referensi tambahan (isi 3):** [URL 1] · [URL 2] · [URL 3]

## 2. Token Warna
| Token | Nilai | Pemakaian |
|---|---|---|
| `--ink` | `#0E141B` | Teks utama, tombol primer |
| `--navy` | `#17283A` | Seksi gelap (Bidang Usaha), footer |
| `--surface` | `#FFFFFF` | Latar utama |
| `--surface-alt` | `#F4F4F4` | Kartu, latar seksi alternatif |
| `--line` | `#D8D8D8` | Garis 1px, pembatas |
| `--line-dark` | `rgba(255,255,255,.18)` | Garis di atas navy |
| `--muted` | `#5B6670` | Teks sekunder (cek kontras AA) |
| `--accent` | `#E0262D` | Label seksi, nomor, tautan aktif — **hemat** |
| `--success / --warning / --danger / --info` | [tentukan] | Status form/admin |

Aturan: aksen merah maksimal ±5% area layar. Teks di atas navy memakai putih/abu terang.
**Wajib** cek kontras AA untuk semua kombinasi teks/latar.

## 3. Tipografi
- **Heading:** geometric grotesk — opsi: *Manrope*, *Onest*, *Geist*. Bobot 300–500.
  `letter-spacing: -0.02em … -0.04em`, `line-height: 1.0–1.1`.
- **Body:** sans netral terbaca — opsi: *Inter*, *Geist*. 16–18px, `line-height: 1.6`.
- **Label:** 13px, `letter-spacing: .04em`, uppercase opsional.
- **Skala:** 13 / 16 / 18 / 24 / 36 / 56 / 88 / 120 (display memakai `clamp()`).
- Pakai `next/font` (self-host), `font-display: swap`. Maksimal 2 keluarga font.

## 4. Spasi, Grid, Bentuk
- Grid 12 kolom, kontainer maks 1280px, gutter 24px (mobile 16px).
- Kelipatan 8px. Jarak antar seksi 96–160px (desktop), 64–96px (mobile).
- **Radius: 0** untuk semua elemen (kecuali avatar bila ada).
- Garis: `1px solid var(--line)`. Bayangan hampir tidak dipakai (maks 1 level halus untuk dropdown).

## 5. Motif Khas
- **Garis diagonal tipis** besar di hero.
- **Pola garis blueprint (SVG original)** di sudut kartu statistik dan seksi armada.
  Buat sendiri (tangga-garis, kotak, lengkung teknis); jangan menyalin gambar referensi.
- **Label seksi kecil:** ikon persegi merah + teks (mis. "About us").

## 6. Komponen
| Komponen | Spesifikasi |
|---|---|
| **Button** | `outline` (default): garis 1px ink, tanpa radius. `solid`: latar ink, teks putih. `link`: teks + panah. Tinggi ≥ 44px |
| **SiteHeader** | Logo kiri, menu dengan dropdown, pemilih bahasa, telepon kanan. Garis hairline di bawah. Sticky opsional |
| **Hero** | Judul display raksasa, foto lebar, kartu putih deskripsi menimpa sudut foto + tombol outline, garis diagonal |
| **PartnerStrip** | Baris logo grayscale, rata, spasi sama |
| **StatCard** | Angka besar (display), label kecil di bawah, motif blueprint di sudut, latar `--surface-alt` |
| **SectorAccordion** | Seksi navy; baris dengan judul kiri, daftar butir kolom kanan, chevron, pemisah hairline |
| **EquipmentShowcase** | Judul + ilustrasi garis teknis + 6 kategori bernomor (nomor & garis merah). Teks tetap HTML |
| **ProjectCard / Carousel** | Foto penuh + kartu putih menimpa sudut (tanggal, judul, "View Project →"). Panah kontrol ≥ 44px, bisa di-swipe |
| **NewsList** | Baris: tanggal, judul, ringkasan, panah; pemisah hairline; thumbnail potongan |
| **Form fields** | Label selalu terlihat, garis bawah/kotak 1px, state fokus jelas, pesan error di bawah field |
| **Admin DataTable** | shadcn/ui; pencarian, filter, paginasi, aksi baris, empty state |

## 7. Gerak
- Durasi 150–250ms, easing konsisten (`cubic-bezier(.2,.0,.0,1)`).
- Reveal on scroll halus (fade + translate ≤ 16px). Motif garis "tergambar" saat masuk viewport.
- **Wajib** hormati `prefers-reduced-motion` (matikan animasi non-esensial).

## 8. Responsif
| Breakpoint | Aturan |
|---|---|
| 360 | Satu kolom; display type mengecil via `clamp()`; statistik 2×2; menu jadi drawer |
| 768 | Dua kolom untuk kartu; header penuh |
| 1280 | Layout penuh sesuai referensi |

## 9. Aksesibilitas
- Teks isi ≥ 16px (referensi memakai teks sangat kecil — **jangan ditiru**).
- Kontras WCAG AA; fokus terlihat; semua kontrol bisa dioperasikan keyboard.
- Gambar bermakna punya `alt`; ilustrasi dekoratif `alt=""` / `aria-hidden`.
- Accordion dan carousel memakai atribut ARIA yang benar.

## 10. Larangan (Anti-Slop)
- Gradien ungu/biru generik, glassmorphism berlebihan
- Sudut membulat besar, bayangan tebal di mana-mana
- Ikon emoji sebagai elemen desain
- Foto stok generik (jabat tangan, orang tertawa di laptop)
- Lorem ipsum, "Lorem Ipsum Dolor"
- Hardcode warna/ukuran di luar token

## 11. `tokens.css` (salin ke `apps/web/src/styles/tokens.css`)
```css
:root {
  /* color */
  --ink: #0E141B;
  --navy: #17283A;
  --surface: #FFFFFF;
  --surface-alt: #F4F4F4;
  --line: #D8D8D8;
  --line-dark: rgba(255, 255, 255, 0.18);
  --muted: #5B6670;
  --accent: #E0262D;

  /* type */
  --font-heading: var(--font-heading-next, system-ui, sans-serif);
  --font-body: var(--font-body-next, system-ui, sans-serif);
  --text-label: 0.8125rem;
  --text-body: 1rem;
  --text-lead: 1.125rem;
  --text-h3: 1.5rem;
  --text-h2: clamp(2rem, 4vw, 3.5rem);
  --text-display: clamp(2.75rem, 8vw, 7.5rem);

  /* space (8px base) */
  --space-1: 0.5rem;
  --space-2: 1rem;
  --space-3: 1.5rem;
  --space-4: 2rem;
  --space-6: 3rem;
  --space-8: 4rem;
  --space-12: 6rem;
  --space-20: 10rem;

  /* shape & motion */
  --radius: 0;
  --border: 1px solid var(--line);
  --container: 1280px;
  --ease: cubic-bezier(0.2, 0, 0, 1);
  --dur-fast: 150ms;
  --dur: 250ms;
}

@media (prefers-reduced-motion: reduce) {
  * { animation-duration: 0.01ms !important; transition-duration: 0.01ms !important; }
}
```

## 12. Aset yang Harus Dibuat Sendiri
Logo · pola blueprint SVG · ilustrasi teknis armada · favicon · OG image ·
foto proyek asli (dengan izin klien).
