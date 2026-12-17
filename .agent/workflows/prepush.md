---
description: Pemeriksaan wajib sebelum push ke GitHub
---

1. Jalankan `pnpm lint`, `pnpm typecheck`, unit test, integration test, dan Playwright.
2. Periksa `git diff` untuk: secret/API key, file `.env`, hardcode warna/spasi, `console.log` sisa, dan kode di luar lingkup tugas.
3. Telusuri butir `docs/SECURITY.md` yang relevan dengan perubahan (auth, upload, data pribadi, endpoint baru).
4. Tampilkan ringkasan diff, hasil test, dan daftar risiko.
5. **Jangan push.** Tunggu persetujuan saya.
