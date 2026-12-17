# PRD — Website Perusahaan Engineering (EPC)

## Metadata
- Status: draft
- Modul terdampak: web + api
- Slug: engineering-company-website
- Penulis / tanggal: [ISI]
- Tanda **[ASUMSI]** = perlu dikonfirmasi pemilik proyek sebelum Fase 3.

## Placeholder yang Harus Diisi (sebelum mulai)
| Item | Nilai |
|---|---|
| Nama perusahaan | [ISI] |
| Tagline | [ISI] |
| Tahun berdiri | [ISI] |
| Bidang usaha | Downstream / Midstream / Infrastructure **[ASUMSI]** |
| Bahasa | Indonesia + Inggris **[ASUMSI]** |
| Telepon / email / alamat | [ISI] |
| Statistik (4 angka + label) | [ISI] |
| Logo & foto proyek | [ISI] |

## Latar Belakang & Pengguna
Perusahaan butuh website yang membangun kredibilitas di mata calon klien korporat,
menampilkan portofolio proyek, dan menghasilkan permintaan penawaran serta pelamar kerja.

Pengguna: procurement/manajer proyek klien, calon mitra, pelamar kerja, media.

## Goals
1. Website company profile bilingual (ID/EN): Beranda, Company, Activity (3 sektor),
   Development, Equipment, Projects, News, Career, Contact.
2. Beranda dengan urutan seksi: **Hero → Logo Mitra → About + Statistik → Bidang Usaha
   (seksi gelap, accordion) → Armada → Proyek Unggulan (carousel) → Berita Terbaru → Footer/CTA**.
3. Panel admin (login wajib) untuk mengelola: proyek, berita, bidang usaha, armada,
   mitra, statistik, lowongan, pengaturan situs.
4. Form **permintaan penawaran/kontak** dan **lamaran kerja** (upload CV); data tersimpan
   di database dan memicu email notifikasi (Resend).
5. Daftar inquiry dan pelamar di admin dengan pencarian, filter status, dan export CSV.
6. SEO teknis: metadata per halaman, sitemap.xml, robots.txt, Open Graph, JSON-LD
   Organization, hreflang.
7. Event analitik dasar (PostHog): klik CTA, kirim form, lihat proyek.
8. Lighthouse ≥ 90 (Performance, Accessibility, Best Practices, SEO) di beranda.

## Non-goals (DILARANG dikerjakan)
- E-commerce, keranjang, pembayaran online
- Portal klien / dashboard proyek untuk klien
- Multi-tenant / multi-perusahaan
- Live chat, chatbot, komentar publik
- Integrasi ERP / HRIS / CRM penuh
- Sistem auth buatan sendiri (wajib Better Auth)
- Aplikasi mobile native
- Mesin pencari internal (cukup filter)

## Peran Pengguna
| Peran | Hak |
|---|---|
| Pengunjung | Melihat halaman publik, mengirim form |
| Editor | Mengelola konten: proyek, berita, armada, mitra, statistik |
| Admin | Semua hak Editor + pengguna, lowongan, inquiry, pelamar, pengaturan situs |

## Sitemap
```
/                      Beranda
/company               /about  /leadership(opsional)  /hse
/activity              /downstream  /midstream  /infrastructure
/development
/equipment
/projects              /[slug]
/news                  /[slug]
/career                /[slug]  (+ form lamaran)
/contact
/admin                 projects, news, services, equipment, partners, stats,
                       jobs, applications, inquiries, settings, users
```
Semua halaman publik di bawah `/id/...` dan `/en/...`.

## Alur Pengguna Utama
1. **Calon klien:** Beranda → lihat bidang usaha & proyek → Contact → isi form penawaran → konfirmasi.
2. **Pelamar:** Career → pilih lowongan → isi form + upload CV → konfirmasi.
3. **Editor:** Login → Admin → tambah proyek (judul ID/EN, sektor, foto) → publish → tampil di situs.
4. **Admin:** Login → Inquiries → ubah status → export CSV.

## Data & Aturan Bisnis
- Semua teks publik punya terjemahan ID dan EN (tabel `*_translations`).
- Konten berstatus `draft` tidak tampil di situs publik.
- Slug unik per entitas; berubah hanya lewat admin dan membuat redirect (opsional).
- Upload gambar: JPG/PNG/WebP, maks [5] MB. Upload CV: PDF/DOC/DOCX, maks [5] MB.
- Nomor telepon Indonesia dinormalisasi ke format `+62...`.
- Inquiry dan pelamar mengandung data pribadi: akses hanya Admin.

## Acceptance Criteria (DASAR PEMBUATAN TEST)
### Publik
- [ ] AC-01 Beranda menampilkan semua seksi sesuai urutan; data berasal dari database.
- [ ] AC-02 Pergantian bahasa mempertahankan halaman yang sedang dibuka.
- [ ] AC-03 Daftar proyek bisa difilter sektor dan tahun; detail proyek memakai URL slug.
- [ ] AC-04 Konten `draft` tidak muncul di situs publik.
- [ ] AC-05 Setiap halaman publik punya title, description, OG image, hreflang.
- [ ] AC-06 Seluruh halaman bisa dinavigasi dengan keyboard dan lolos kontras AA.
### Form
- [ ] AC-07 Form inquiry menolak email tidak valid dan nama kosong/hanya spasi.
- [ ] AC-08 Pesan error tampil dalam bahasa aktif.
- [ ] AC-09 Form valid tersimpan, mengirim email ke admin, dan menampilkan konfirmasi.
- [ ] AC-10 Form publik dibatasi rate limit dan dilindungi Turnstile.
- [ ] AC-11 Upload CV menolak tipe file selain PDF/DOC/DOCX dan file di atas batas ukuran.
### Admin & Keamanan
- [ ] AC-12 `/admin` tidak bisa diakses tanpa login (UI **dan** API).
- [ ] AC-13 Editor tidak bisa mengakses pengaturan, pengguna, inquiry, pelamar (dicek di server).
- [ ] AC-14 Perubahan konten di admin tampil di situs publik setelah publish.
- [ ] AC-15 File CV hanya bisa diunduh Admin lewat URL bertanda tangan.
- [ ] AC-16 Admin dapat mengekspor inquiry dan pelamar ke CSV.

## Metrik Keberhasilan
- Lighthouse ≥ 90 di beranda (mobile)
- 0 temuan kritis pada audit dependensi
- Semua AC-01…AC-16 punya test otomatis

## Risiko & Pertanyaan Terbuka
1. Sektor bisnis final? (tetap 3 sektor atau lain)
2. Perlu halaman Leadership/HSE? Sertifikasi apa yang tampil?
3. Siapa pengelola konten? Perlu peran Editor terpisah?
4. Domain, hosting, dan anggaran layanan bulanan?
5. Ketersediaan foto proyek berkualitas dan logo mitra (izin penggunaan)?
