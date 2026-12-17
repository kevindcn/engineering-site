# Paket Dokumentasi — Website Engineering (EPC)

Paket file Markdown untuk dikerjakan bersama agen di **Antigravity** (atau agen coding lain).
Taruh semua file ini di **root repo** sebelum memberi tugas pertama ke agen.

## Isi Paket
```
.
├─ README.md                  ← file ini
├─ AGENTS.md                  ← aturan agen (wajib dibaca tiap sesi)
├─ docs/
│  ├─ PRD.md                  ← apa yang dibangun & TIDAK dibangun + Acceptance Criteria
│  ├─ design.md               ← design system + tokens.css (anti-slop)
│  ├─ ARCHITECTURE.md         ← stack, struktur folder, model data, alur auth, deploy
│  ├─ SECURITY.md             ← checklist keamanan
│  ├─ TASKS.md                ← 9 fase + Definition of Done + pemetaan AC→test
│  └─ PROMPTS.md              ← prompt siap tempel per fase
└─ .agent/workflows/          ← workflow slash-command (format perlu diverifikasi)
   ├─ plan.md
   ├─ verify.md
   └─ prepush.md
```

## Langkah Memulai (urut)
1. **Buat repo GitHub baru** dan clone ke komputer. Salin seluruh isi paket ini ke root repo.
2. **Isi placeholder** di `docs/PRD.md` (nama perusahaan, sektor, bahasa, kontak, statistik)
   dan jawab "Risiko & Pertanyaan Terbuka".
3. **Siapkan akun layanan** (gratis dulu): database Neon/Supabase (dev), Resend,
   Cloudflare Turnstile, PostHog, object storage (Cloudflare R2/S3). Simpan kuncinya
   di `.env` lokal — **jangan di-commit**.
4. **Salin aturan agen ke lokasi yang dibaca Antigravity.** `AGENTS.md` adalah sumber utama.
   Jika versi Antigravity Anda memakai lokasi lain, salin isinya ke `GEMINI.md`
   dan/atau `.agent/rules/project.md`. *(Verifikasi lokasi yang didukung versi Anda di
   dokumentasi resmi Antigravity.)*
5. **Buka folder repo di Antigravity.** Mulai sesi baru, tempel **PROMPT 0** dari
   `docs/PROMPTS.md`, lalu lanjut ke **Fase 0 → PLAN**.
6. Ikuti pola tiap fase: **PLAN → tinjau & setujui → EXEC → VERIFY → centang `TASKS.md` → commit**.
7. Jangan lompat fase. Satu fase = satu sesi.

## Catatan Antigravity
- **Mode:** pakai mode perencanaan + model terkuat untuk PLAN; mode cepat/model menengah
  untuk EXEC. Nama mode/model bisa berubah antar versi.
- **Artifacts/rencana:** minta agen menuliskan rencana dan ringkasan hasil; tinjau sebelum menyetujui.
- **Browser agent:** untuk verifikasi UI (tangkapan layar, uji alur) bisa diminta membuka
  `localhost:3000`. Tetap jalankan test Playwright di repo sebagai bukti yang bisa diulang.
- **Izin terminal:** batasi perintah yang boleh dijalankan otomatis; tinjau perintah yang
  menyentuh database, instalasi paket, dan git push.
- **Workflows** (`.agent/workflows/*.md`) dipakai sebagai perintah `/plan`, `/verify`, `/prepush`.
  Jika versi Anda tidak mengenalnya, tempel isinya sebagai prompt biasa.

## Prinsip yang Dijaga Paket Ini
- Tanpa Docker; DB managed.
- Frontend dan backend terpisah (`apps/web`, `apps/api`), berbagi hanya lewat `packages/shared`.
- Auth memakai **Better Auth** — tidak ada auth buatan sendiri.
- Desain mengikuti token (`design.md`); tidak ada hardcode warna/spasi.
- Test diturunkan dari Acceptance Criteria PRD.
- Review manusia untuk kode auth, upload, dan data pribadi.

## Yang Perlu Diverifikasi Sendiri
- Versi terbaru semua library dan cara instalasinya (baca dokumentasi resmi).
- Lokasi dan format rules/workflows di versi Antigravity yang Anda pakai.
- Harga dan batas paket gratis layanan (Neon, Supabase, Resend, PostHog, dsb.).
- Hak penggunaan foto proyek dan logo mitra.
- Kepatuhan privasi/hukum untuk data pelamar dan inquiry (konsultasi penasihat hukum).

## Pembaruan Template
Setelah proyek selesai, catat pelajaran ke `AGENTS.md` dan `PROMPTS.md`, lalu jadikan repo ini
**GitHub Template** untuk proyek berikutnya (ganti PRD + design.md, pertahankan sisanya).
