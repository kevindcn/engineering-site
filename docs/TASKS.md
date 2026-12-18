# TASKS.md — Rencana Kerja per Fase

> Kerjakan **berurutan**, satu fase per sesi. Centang hanya setelah Definition of Done
> terpenuhi dan hasil test dilaporkan. Referensi AC = Acceptance Criteria di `PRD.md`.

Legenda mode: **PLAN** = mode perencanaan / model terkuat · **EXEC** = mode eksekusi cepat / model menengah.

---

## Fase 0 — Setup Repo  `[x]`
Mode: PLAN lalu EXEC
- [x] Inisialisasi monorepo pnpm + Turborepo (`apps/web`, `apps/api`, `packages/shared`, `packages/config`, `e2e`)
- [x] `.node-version`, `.gitignore`, `.env.example`, ESLint/Prettier/tsconfig bersama
- [x] `apps/web`: Next.js + Tailwind + shadcn/ui + next-intl (kerangka `/id` & `/en`)
- [x] `apps/api`: Hono + `config/env.ts` (validasi Zod) + endpoint `/health`
- [x] Drizzle terhubung ke database dev (Neon/Supabase); migrasi pertama berjalan
- [x] Better Auth terpasang di `apps/api`; klien di `apps/web`; login/daftar/logout berfungsi
- [x] Script root: `dev`, `build`, `lint`, `typecheck`, `test`
- [x] CI GitHub Actions + hook pre-push
**DoD:** `pnpm dev` menjalankan web & api; login berhasil; `pnpm lint typecheck test` hijau.

## Fase 1 — Prototype  `[ ]`
Mode: PLAN
- [ ] Kumpulkan 3 referensi tambahan (isi `design.md` bagian 1)
- [ ] Prototype beranda (semua 10 seksi) + 1 halaman detail proyek
- [ ] Tinjau bersama pemilik proyek; catat keputusan visual
**DoD:** arah visual disetujui; daftar komponen final tercatat.

## Fase 2 — Design System & Komponen Dasar  `[ ]`
Mode: EXEC
- [ ] Finalisasi `design.md` (palet brand, font) dan `tokens.css`
- [ ] Font via `next/font`; Tailwind memakai token
- [ ] Komponen: Button, Label seksi, StatCard, SectorAccordion, ProjectCard, NewsRow, SiteHeader, SiteFooter, FormField
- [ ] Halaman `/design-preview` (dev-only) menampilkan semua komponen + state
- [ ] SVG motif blueprint original (min. 3 variasi)
**DoD:** semua komponen memakai token (tanpa hardcode); kontras AA; responsif 360/768/1280.

## Fase 3 — Halaman Publik (data seed)  `[ ]`
Mode: EXEC
- [ ] Beranda 10 seksi sesuai urutan PRD
- [ ] Company (about, hse), Activity (3 sektor), Development, Equipment
- [ ] Projects (daftar + filter sektor/tahun + detail), News (daftar + detail)
- [ ] Career (daftar + detail), Contact (tampilan form, belum terhubung)
- [ ] Bilingual ID/EN penuh; pemilih bahasa mempertahankan halaman
- [ ] State loading/kosong/error di setiap daftar
**DoD:** AC-01, AC-02, AC-03, AC-04 (tampilan), AC-06 terpenuhi; test komponen + Playwright dasar hijau.

## Fase 4 — Backend, Database, Admin  `[ ]`
Mode: PLAN lalu EXEC
- [ ] Skema Drizzle + migrasi sesuai `ARCHITECTURE.md` bagian 5; seed data demo
- [ ] Modul API publik (read-only, hanya `published`)
- [ ] `requireAuth`, `requireRole`, error handler, rate limit
- [ ] Modul admin CRUD: projects, news, services, equipment, partners, stats, jobs
- [ ] Upload gambar (presigned URL) + validasi tipe/ukuran
- [ ] Admin UI (shadcn/ui): login, DataTable, form ID/EN, editor konten kaya (disanitasi), publish/draft
- [ ] Halaman publik beralih dari data seed ke API
- [ ] Skrip seed admin pertama
**DoD:** AC-04, AC-12, AC-13, AC-14 terpenuhi (dengan test); Editor terbukti tidak bisa akses area Admin.

## Fase 5 — Form, Karier, Email  `[ ]`
Mode: EXEC
- [ ] Form inquiry + validasi Zod bersama + pesan error bilingual
- [ ] Form lamaran + upload CV ke bucket privat
- [ ] Turnstile (klien + verifikasi server) + rate limit
- [ ] Email Resend: notifikasi admin + konfirmasi pengirim
- [ ] Admin: daftar inquiry & pelamar (cari, filter status, ubah status), URL CV bertanda tangan, export CSV
**DoD:** AC-07 … AC-11, AC-15, AC-16 terpenuhi dengan test.

## Fase 6 — SEO, Performa, Analitik  `[ ]`
Mode: EXEC
- [ ] Metadata per halaman (title, description, OG), hreflang
- [ ] `sitemap.ts`, `robots.ts`, JSON-LD Organization
- [ ] Optimasi gambar (`next/image`, ukuran responsif, lazy)
- [ ] PostHog: event klik CTA, kirim form, lihat proyek
- [ ] Favicon, OG image, ikon app
**DoD:** AC-05 terpenuhi; Lighthouse ≥ 90 di beranda (mobile).

## Fase 7 — QA & Keamanan  `[ ]`
Mode: PLAN lalu EXEC
- [ ] E2E Playwright: alur publik, form, login admin, CRUD, hak akses Editor vs Admin
- [ ] Jalankan seluruh `SECURITY.md`; perbaiki temuan
- [ ] `pnpm audit`; perbarui dependensi bermasalah
- [ ] Uji aksesibilitas (keyboard, kontras, screen reader dasar)
- [ ] Pemetaan AC-01…AC-16 → test (tabel di akhir file ini)
**DoD:** semua AC punya test hijau; checklist keamanan terbukti; tidak ada temuan kritis.

## Fase 8 — Deploy  `[ ]`
Mode: PLAN
- [ ] Database produksi terpisah + backup
- [ ] Deploy API (Railway/Render/Fly.io atau Workers) dan Web (Vercel/Cloudflare Pages)
- [ ] Domain: `www` → web, `api` → backend; HTTPS; cookie & trustedOrigins produksi
- [ ] Domain email Resend (SPF/DKIM)
- [ ] Ganti kata sandi admin seed; aktifkan 2FA Admin
- [ ] Smoke test produksi (login, form, upload, email)
**DoD:** situs live; smoke test lulus; monitoring/error log aktif.

---

## Pemetaan AC → Test (isi saat Fase 7)
| AC | File test | Status |
|---|---|---|
| AC-01 | | |
| AC-02 | | |
| AC-03 | | |
| AC-04 | | |
| AC-05 | | |
| AC-06 | | |
| AC-07 | | |
| AC-08 | | |
| AC-09 | | |
| AC-10 | | |
| AC-11 | | |
| AC-12 | | |
| AC-13 | | |
| AC-14 | | |
| AC-15 | | |
| AC-16 | | |
