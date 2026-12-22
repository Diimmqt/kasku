# Kasku — Personal & Family Finance Management

Platform manajemen keuangan pribadi dan keluarga dengan pendekatan Hybrid UX (sederhana, cepat digunakan, namun lengkap untuk pencatatan, anggaran, target tabungan, utang/piutang, transaksi berulang, laporan, serta kolaborasi keluarga).

## Tech Stack

- **Frontend:** React, TypeScript, Vite, Tailwind CSS, Recharts, Lucide Icons
- **Backend:** NestJS (Modular Monolith), TypeScript, Prisma ORM, MySQL, Passport (JWT & Google OAuth 2.0), Argon2, Swagger

## Persiapan & Instalasi

1. **Instal dependensi backend dan frontend:**
   ```bash
   npm install
   npm --prefix frontend install
   ```

2. **Siapkan file environment:**
   Salin `.env.example` menjadi `.env`, lalu sesuaikan nilai `DATABASE_URL`, secret JWT, dan kredensial Google OAuth (`GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`, `GOOGLE_CALLBACK_URL`).

3. **Siapkan database MySQL (`kasku`) dan jalankan migrasi Prisma:**
   ```bash
   npx prisma migrate deploy
   npx prisma generate
   ```

## Menjalankan Aplikasi (Development)

Jalankan backend dan frontend di dua terminal terpisah:

```bash
# Terminal 1 — Backend (http://localhost:3000, prefix API /api/v1)
npm run start:dev

# Terminal 2 — Frontend (http://localhost:5173)
npm --prefix frontend run dev
```

Dokumentasi Swagger tersedia di `http://localhost:3000/api/docs`.

## Verifikasi & Pengujian

```bash
# Backend lint, build, unit tests, dan E2E tests
npm run lint
npm run build
npm test
npm run test:e2e

# Frontend typecheck & production build
npm --prefix frontend run build
```
