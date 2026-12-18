# SECURITY.md — Checklist Keamanan

> Agen wajib memeriksa daftar ini untuk setiap perubahan yang menyentuh auth, data,
> upload, atau endpoint. Centang hanya jika **terbukti** (ada test atau bukti konfigurasi).

## 1. Autentikasi & Sesi (Better Auth)
- [ ] Tidak ada kode auth/hashing/token buatan sendiri.
- [ ] Cookie sesi: `httpOnly`, `secure` (produksi), `sameSite` sesuai topologi domain.
- [ ] `trustedOrigins` hanya berisi origin yang diizinkan.
- [ ] Rate limiting aktif pada login, daftar, reset password.
- [ ] Verifikasi email aktif; kebijakan kata sandi minimum diterapkan.
- [ ] 2FA aktif untuk akun Admin.
- [ ] Logout menghapus sesi di server.

## 2. Otorisasi
- [ ] Setiap endpoint `/admin/*` melewati `requireAuth` + `requireRole`.
- [ ] Editor tidak bisa mengakses: pengaturan, pengguna, inquiry, pelamar (terbukti test).
- [ ] Tidak ada endpoint yang hanya "disembunyikan di UI".
- [ ] Setiap query yang mengembalikan data privat memeriksa hak akses.

## 3. Database
- [ ] Semua query lewat Drizzle (parameterized). Tidak ada SQL string manual.
- [ ] User database aplikasi berhak minimum (bukan superuser).
- [ ] Perubahan skema hanya lewat file migrasi.
- [ ] Database dev dan produksi terpisah; backup otomatis aktif.
- [ ] Jika memakai Supabase: Row Level Security aktif pada semua tabel.

## 4. Input, Upload, dan Konten
- [ ] Semua input divalidasi dengan Zod **di server**.
- [ ] Upload: validasi tipe (MIME + ekstensi) dan ukuran di server.
- [ ] Nama file di storage dibuat acak (bukan nama asli pengguna).
- [ ] CV pelamar di bucket **privat**; akses hanya lewat URL bertanda tangan berumur pendek.
- [ ] Konten kaya (berita) disanitasi sebelum disimpan dan saat ditampilkan (cegah XSS).
- [ ] Gambar publik tidak berisi metadata sensitif (strip EXIF jika perlu).

## 5. API & Aplikasi
- [ ] CORS hanya untuk origin situs; `credentials` diaktifkan seperlunya.
- [ ] Rate limit global + lebih ketat pada form publik.
- [ ] Turnstile diverifikasi **di server** untuk form publik.
- [ ] Header keamanan: CSP, HSTS, X-Content-Type-Options, Referrer-Policy, frame-ancestors.
- [ ] Perlindungan CSRF untuk request yang mengubah data berbasis cookie.
- [ ] Respons error tidak membocorkan stack trace atau detail internal.
- [ ] Log tidak berisi kata sandi, token, isi CV, atau data pribadi lengkap.

## 6. Rahasia & Dependensi
- [ ] `.env` ada di `.gitignore`; hanya `.env.example` yang di-commit.
- [ ] Secret produksi hanya di dashboard hosting.
- [ ] Secret scanning GitHub dan Dependabot aktif.
- [x] `pnpm audit` berjalan di CI; temuan kritis/tinggi diperbaiki.
- [ ] Kunci yang pernah bocor dirotasi segera.

### Catatan `overrides` Dependensi (`pnpm-workspace.yaml`)
- `'postcss@<8.5.23': '^8.5.23'` — `next@15.5.31` mengikat `postcss@8.4.31` pada dependensi paketnya (terverifikasi memakai paket `postcss` eksternal, bukan bundel tersembunyi). Override sempit ini menaikkan hanya versi rentan ke `8.5.35` tanpa melompati mayor Next 15 → 16. Hapus saat Next menaikkan dependensi `postcss` ke `>=8.5.23` atau saat migrasi ke Next mayor baru.
- `'esbuild@<=0.24.2': '^0.25.0'` — `drizzle-kit@0.31.11` menarik `@esbuild-kit/esm-loader` → `@esbuild-kit/core-utils` yang mengikat `esbuild@0.18.20` (GHSA-67mh-4wv8-2f99, alat CLI/dev). Override sempit ini menaikkan hanya versi rentan ke `0.25.12`; `db:generate` dan `db:migrate` terverifikasi berjalan normal. Hapus saat `drizzle-kit` melepas `@esbuild-kit/*`.

## 7. Privasi & Kepatuhan
- [ ] Halaman Kebijakan Privasi tersedia (ID/EN).
- [ ] Form yang mengumpulkan data pribadi menampilkan persetujuan eksplisit.
- [ ] Ada prosedur menghapus data pelamar/inquiry atas permintaan.
- [ ] Banner cookie/analitik sesuai kebutuhan hukum [verifikasi dengan penasihat hukum].

## 8. Sebelum Deploy
- [ ] Admin seed: kata sandi default diganti; akun seed dinonaktifkan jika tidak perlu.
- [ ] Mode debug dimatikan; variabel produksi lengkap.
- [ ] Uji manual: akses `/admin` tanpa login, akses endpoint admin sebagai Editor, unggah file berbahaya.
- [ ] Review manusia atas semua kode yang menyentuh auth, upload, dan data pribadi.
