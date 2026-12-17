# ARCHITECTURE.md

## 1. Gambaran Sistem
```
Browser
  │
  ├── apps/web  (Next.js, port 3000)  ── halaman publik + admin UI
  │       │  fetch (credentials: include)
  │       ▼
  └── apps/api  (Hono, port 4000)     ── REST API + Better Auth
          │
          ├── PostgreSQL (Neon/Supabase)  via Drizzle
          ├── Object storage (R2/S3)      gambar & CV (CV privat)
          ├── Resend                      email
          └── Turnstile                   anti-bot form publik
```
- Frontend dan backend **terpisah** (proses, folder, dan deploy sendiri).
- Skema validasi dan tipe dibagi lewat `packages/shared`.
- Tanpa Docker. Dev: `pnpm dev` dari root (Turborepo menjalankan web + api).

## 2. Struktur Folder
```
.
├─ AGENTS.md  README.md  package.json  pnpm-workspace.yaml  turbo.json
├─ .env.example  .node-version  .gitignore
├─ .agent/workflows/            # workflow Antigravity (slash command)
├─ docs/                        # PRD, design, ARCHITECTURE, SECURITY, TASKS, PROMPTS
├─ apps/
│  ├─ web/                      # FRONTEND
│  │  ├─ src/
│  │  │  ├─ app/[locale]/
│  │  │  │  ├─ (public)/        # home, company, activity, development,
│  │  │  │  │                   # equipment, projects, news, career, contact
│  │  │  │  └─ (admin)/admin/   # projects, news, services, equipment, partners,
│  │  │  │                      # stats, jobs, applications, inquiries, settings, users
│  │  │  ├─ components/
│  │  │  │  ├─ ui/              # shadcn/ui (primitif)
│  │  │  │  └─ features/        # home/ projects/ news/ career/ contact/ admin/
│  │  │  ├─ lib/                # auth-client.ts, api-client.ts, utils.ts
│  │  │  ├─ hooks/
│  │  │  ├─ messages/           # id.json, en.json
│  │  │  ├─ assets/blueprint/   # SVG motif garis
│  │  │  └─ styles/             # tokens.css, globals.css
│  │  ├─ public/                # favicon, OG, aset statis
│  │  └─ tests/                 # Vitest + Testing Library
│  └─ api/                      # BACKEND
│     ├─ src/
│     │  ├─ index.ts            # entry server
│     │  ├─ config/env.ts       # validasi env (Zod), gagal cepat
│     │  ├─ auth/auth.ts        # konfigurasi Better Auth
│     │  ├─ middleware/         # requireAuth, requireRole, rateLimit, cors, errorHandler
│     │  ├─ modules/            # <fitur>/{routes,service,schema}.ts
│     │  │  ├─ services/ projects/ news/ equipment/ partners/ stats/
│     │  │  └─ jobs/ applications/ inquiries/ settings/ uploads/
│     │  ├─ db/{schema,migrations,seed.ts}
│     │  └─ lib/                # email, storage, turnstile, logger
│     └─ tests/                 # unit + integrasi
├─ packages/
│  ├─ shared/                   # skema Zod + tipe (web ↔ api)
│  └─ config/                   # tsconfig, eslint, prettier
├─ e2e/                         # Playwright
├─ scripts/                     # setup, rename proyek, seed
└─ .github/workflows/ci.yml     # lint → typecheck → test → build
```

## 3. Aturan Dependensi Antar Folder
```
apps/web  ──► packages/shared
apps/api  ──► packages/shared
apps/web  ✗─► apps/api   (dilarang)
apps/api  ✗─► apps/web   (dilarang)
```
Frontend berkomunikasi dengan backend **hanya lewat HTTP** (`lib/api-client.ts`).

## 4. Alur Autentikasi (Better Auth)
1. Better Auth dimonte di `apps/api` pada path `/api/auth/*`, memakai adapter Drizzle.
2. Frontend memakai klien Better Auth (`lib/auth-client.ts`) untuk login/logout/sesi.
3. Sesi memakai cookie `httpOnly`, `secure` (produksi), `sameSite` sesuai setup domain.
4. **Dev:** web `localhost:3000`, api `localhost:4000` — CORS dengan `credentials: true`
   dan `trustedOrigins` berisi origin web.
5. **Produksi:** gunakan subdomain situs yang sama (`www.contoh.com` & `api.contoh.com`)
   agar cookie aman; set `trustedOrigins` dan domain cookie dengan benar.
6. Middleware `requireAuth` memeriksa sesi; `requireRole('admin' | 'editor')` memeriksa peran.
   **Penegakan akses ada di API.** Proteksi route di Next.js hanya untuk UX.
7. Peran disimpan di tabel pengguna (plugin admin/role Better Auth). Admin pertama dibuat
   lewat skrip seed (kata sandi dari env, wajib diganti).
8. Aktifkan: verifikasi email, rate limiting auth, 2FA untuk Admin.

## 5. Model Data
Tabel `user`, `session`, `account`, `verification` dikelola **Better Auth** (jangan dibuat manual).

| Tabel | Field utama |
|---|---|
| `services` | id, sector (`downstream`/`midstream`/`infrastructure`), order, icon, status |
| `service_items` | id, service_id, order |
| `projects` | id, slug (unik), sector, client, location, year, status (`ongoing`/`done`), cover_key, featured, published, created_at |
| `project_images` | id, project_id, key, order, alt |
| `news` | id, slug (unik), date, cover_key, published, created_at |
| `equipment_categories` | id, number, order, icon_key |
| `partners` | id, name, logo_key, url, order |
| `stats` | id, value, order |
| `jobs` | id, slug, location, type, deadline, published |
| `job_applications` | id, job_id, name, email, phone, cv_key (privat), status, created_at |
| `inquiries` | id, name, company, email, phone, need_type, message, status, created_at |
| `site_settings` | key, value (JSON) |
| `*_translations` | entity_id, locale (`id`/`en`), title, summary, body — satu tabel per entitas yang bertranslasi |

Catatan: `status` inquiry/pelamar: `new` → `in_review` → `done`. Semua tabel punya
`created_at`/`updated_at`. Indeks pada `slug`, `published`, `sector`, `year`.

## 6. Kontrak API (garis besar)
| Area | Endpoint (prefiks `/api`) | Akses |
|---|---|---|
| Publik | `GET /public/projects`, `/public/projects/:slug`, `/public/news`, `/public/news/:slug`, `/public/services`, `/public/equipment`, `/public/partners`, `/public/stats`, `/public/jobs`, `/public/settings` | publik (hanya `published`) |
| Form | `POST /public/inquiries`, `POST /public/applications` | publik + Turnstile + rate limit |
| Admin | `/admin/<resource>` CRUD (`projects`, `news`, `services`, `equipment`, `partners`, `stats`, `jobs`) | editor/admin |
| Admin-only | `/admin/inquiries`, `/admin/applications`, `/admin/settings`, `/admin/users`, export CSV | admin |
| Upload | `POST /admin/uploads/presign` | editor/admin |
| File privat | `GET /admin/applications/:id/cv` → URL bertanda tangan | admin |

Semua respons memakai bentuk konsisten: `{ data, error }`; error tidak membocorkan detail internal.

## 7. i18n
- `next-intl`; route `/id/...` dan `/en/...`; bahasa default [ID].
- Teks antarmuka di `messages/{id,en}.json`; konten dinamis dari tabel translasi.
- Fallback: jika terjemahan EN kosong, tampilkan ID (dan tandai di admin).

## 8. Environment Variables (`.env.example`)
```
# web
NEXT_PUBLIC_APP_URL=http://localhost:3000
NEXT_PUBLIC_API_URL=http://localhost:4000
NEXT_PUBLIC_TURNSTILE_SITE_KEY=
NEXT_PUBLIC_POSTHOG_KEY=
NEXT_PUBLIC_POSTHOG_HOST=

# api
PORT=4000
DATABASE_URL=
BETTER_AUTH_SECRET=
BETTER_AUTH_URL=http://localhost:4000
TRUSTED_ORIGINS=http://localhost:3000
TURNSTILE_SECRET_KEY=
RESEND_API_KEY=
MAIL_FROM=
ADMIN_NOTIFY_EMAIL=
STORAGE_ENDPOINT=
STORAGE_BUCKET_PUBLIC=
STORAGE_BUCKET_PRIVATE=
STORAGE_ACCESS_KEY_ID=
STORAGE_SECRET_ACCESS_KEY=
SEED_ADMIN_EMAIL=
SEED_ADMIN_PASSWORD=
```
Semua variabel divalidasi di `apps/api/src/config/env.ts` (dan `apps/web/src/env.ts`).

## 9. Deploy (tanpa Docker)
| Bagian | Platform |
|---|---|
| Web | Vercel atau Cloudflare Pages |
| API | Railway / Render / Fly.io (build otomatis dari repo) atau Cloudflare Workers |
| Database | Neon / Supabase (dev dan produksi **terpisah**) |
| Storage | Cloudflare R2 / S3 |
| DNS | `www` → web, `api` → backend (subdomain situs yang sama) |

## 10. Kualitas & CI
`.github/workflows/ci.yml`: install (pnpm, cache) → lint → typecheck → unit/integration test → build.
Hook pre-push (Lefthook/Husky): lint + typecheck + test. E2E Playwright dijalankan pada PR.
