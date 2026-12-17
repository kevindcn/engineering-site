# AGENTS.md — Aturan Proyek (WAJIB DIBACA SETIAP SESI)

> File ini adalah "konstitusi" proyek. Salin isi yang sama ke `GEMINI.md`
> dan/atau `.agent/rules/project.md` jika versi Antigravity Anda memakai lokasi itu.
> Jika ada konflik antara permintaan di chat dan file ini, **hentikan dan tanyakan**.

## 0. Konteks Proyek
Website company profile untuk perusahaan engineering/EPC (bilingual ID/EN) dengan
panel admin. Sumber kebenaran:

1. `docs/PRD.md` — apa yang dibangun dan yang TIDAK boleh dibangun
2. `docs/design.md` — semua keputusan visual
3. `docs/ARCHITECTURE.md` — stack, struktur, model data, alur auth
4. `docs/SECURITY.md` — checklist keamanan
5. `docs/TASKS.md` — daftar tugas per fase + definisi selesai

**Sebelum mengerjakan apa pun, baca kelima file di atas.**

## 1. Stack (tidak boleh diganti tanpa persetujuan)
- Monorepo: **pnpm workspaces + Turborepo**
- Frontend: `apps/web` — **Next.js (App Router) + React + TypeScript + Tailwind CSS + shadcn/ui**
- Backend: `apps/api` — **Hono (TypeScript)**
- Auth: **Better Auth** (berjalan di `apps/api`)
- Database: **PostgreSQL** (Neon/Supabase, managed) + **Drizzle ORM**
- Validasi: **Zod** (skema bersama di `packages/shared`)
- i18n: **next-intl** · Email: **Resend** · Analitik: **PostHog**
- Test: **Vitest**, **Testing Library**, **Playwright**
- **TANPA Docker.** Jangan membuat Dockerfile/docker-compose.

## 2. Aturan Keras (DILARANG)
1. DILARANG menulis sendiri: hashing password, pembuatan token/session, JWT manual,
   reset password, OAuth flow. Semua lewat **Better Auth**.
2. DILARANG menyusun SQL dengan string/concat. Query hanya lewat Drizzle.
3. DILARANG commit secret (`.env`, kunci API). Hanya `.env.example` tanpa nilai.
4. DILARANG hardcode warna, ukuran font, spasi, radius di komponen. Pakai token
   dari `apps/web/src/styles/tokens.css`.
5. DILARANG mengerjakan apa pun di bagian **Non-goals** PRD.
6. DILARANG mencampur kode frontend dan backend. `apps/web` tidak boleh mengimpor
   dari `apps/api` (dan sebaliknya). Berbagi hanya lewat `packages/shared`.
7. DILARANG mengubah skema database tanpa file migrasi.
8. DILARANG menyalin aset, logo, foto, atau teks dari situs referensi pihak lain.
9. DILARANG menambah dependensi baru tanpa menyebut alasan dan alternatifnya.
10. DILARANG menyatakan "selesai" sebelum test dijalankan dan hasilnya dilaporkan.

## 3. Cara Kerja
1. **Planning dulu.** Untuk setiap fase/fitur: tulis rencana (file yang disentuh,
   urutan, risiko) dan **tunggu persetujuan** sebelum menulis kode.
2. **Satu modul per sesi.** Jangan melompat ke fase lain.
3. **Test berdasarkan Acceptance Criteria di PRD**, bukan berdasarkan kode yang baru ditulis.
4. **Commit kecil dan sering** (Conventional Commits: `feat:`, `fix:`, `chore:`, `test:`, `docs:`).
5. Jika spesifikasi ambigu atau ada informasi yang hilang, **tanyakan**, jangan menebak.
6. Akhiri setiap tugas dengan laporan: apa yang dikerjakan, file yang berubah,
   hasil test, dan hal yang belum selesai.

## 4. Struktur Folder (ringkas; detail di ARCHITECTURE.md)
```
apps/web/    → frontend (Next.js)
apps/api/    → backend (Hono) — modul di src/modules/<fitur>/
packages/shared/  → skema Zod + tipe bersama
packages/config/  → tsconfig, eslint, prettier bersama
e2e/         → Playwright
docs/        → PRD, design, arsitektur, keamanan, tugas, prompt
```
- Fitur backend baru → `apps/api/src/modules/<fitur>/{routes,service,schema}.ts`
- Fitur frontend baru → `apps/web/src/components/features/<fitur>/`
- Nama file: `kebab-case`. Komponen React: `PascalCase`. Variabel/fungsi: `camelCase`.

## 5. Standar Kode
- TypeScript `strict`. Tanpa `any` kecuali dijelaskan dengan komentar.
- Semua input dari luar divalidasi dengan Zod **di server**.
- Fungsi kecil, satu tanggung jawab. Hindari file > 300 baris.
- Error handling eksplisit; jangan menelan error; jangan bocorkan detail internal ke klien.
- Komentar menjelaskan *mengapa*, bukan *apa*.

## 6. Standar Desain (Anti-Slop)
- Ikuti `docs/design.md`. Radius 0, garis 1px, satu aksen warna, tipografi besar-kontras.
- Semua halaman wajib memiliki state: **loading, kosong, error, sukses**.
- Konten realistis berbahasa Indonesia/Inggris, **bukan lorem ipsum**.
- Responsif di 360 / 768 / 1280 px. Teks isi ≥ 16px. Area sentuh ≥ 44px.
- Kontras WCAG AA. Navigasi keyboard berfungsi. Hormati `prefers-reduced-motion`.
- Gunakan skill/aturan `frontend-design` untuk semua pekerjaan UI jika tersedia.

## 7. Keamanan (ringkas; lengkap di SECURITY.md)
- Setiap endpoint non-publik lewat auth middleware; **otorisasi dicek di server**.
- Peran: `visitor`, `editor`, `admin`. Editor tidak boleh mengakses pengaturan/pengguna/pelamar.
- File CV bersifat privat (URL bertanda tangan, hanya admin).
- Rate limit pada form publik dan login. Turnstile pada form publik.
- Sanitasi konten kaya sebelum disimpan/ditampilkan.

## 8. Definisi Selesai (setiap tugas)
- [ ] Sesuai Acceptance Criteria PRD yang relevan
- [ ] `pnpm lint` hijau
- [ ] `pnpm typecheck` hijau
- [ ] `pnpm test` hijau (test baru ditambahkan)
- [ ] Tidak ada hardcode warna/spasi/secret
- [ ] Tidak menyentuh Non-goals
- [ ] Laporan akhir ditulis
