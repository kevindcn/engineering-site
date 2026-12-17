---
description: Verifikasi hasil fase aktif terhadap Definition of Done dan Acceptance Criteria
---

1. Baca Definition of Done fase aktif di `docs/TASKS.md` dan AC terkait di `docs/PRD.md`.
2. Jalankan `pnpm lint`, `pnpm typecheck`, `pnpm test` (dan Playwright jika relevan).
3. Cari hardcode warna/ukuran/spasi di `apps/web`, secret yang bocor, dan pelanggaran Aturan Keras `AGENTS.md`.
4. Untuk setiap butir DoD, beri status: terbukti / gagal / belum terbukti, lengkap dengan bukti (file, test, output).
5. Centang `docs/TASKS.md` **hanya** untuk butir yang terbukti. Laporkan sisa pekerjaan.
