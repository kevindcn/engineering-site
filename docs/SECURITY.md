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
- [ ] `pnpm audit` berjalan di CI; temuan kritis/tinggi diperbaiki.
- [ ] Kunci yang pernah bocor dirotasi segera.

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
