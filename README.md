# WargaSatSet

WargaSatSet adalah platform modern untuk administrasi RT/RW dan kelurahan: data warga, keluarga, rumah, iuran, kas, laporan warga, pengumuman, surat pengantar, SK pengurus, struktur organisasi, petugas keamanan, dan petugas kebersihan.

Tagline: **Urusan warga jadi sat-set.**

## Struktur Proyek

```txt
WargaSatSet/
  BE/  Backend API NestJS + Prisma + MySQL
  FE/  Frontend React + Vite + Tailwind CSS
```

## Tech Stack

- Backend: NestJS, TypeScript, Prisma ORM, MySQL, JWT, Jest, local file storage.
- Frontend: React, TypeScript, Vite, Tailwind CSS, React Router, TanStack Query, React Hook Form, Zod, Axios.

## Jalankan Backend

```bash
cd BE
copy .env.example .env
npm install
npm run prisma:generate
npm run prisma:migrate
npm run prisma:seed
npm run start:dev
```

API berjalan di `http://localhost:3000/api`.

## Jalankan Frontend

```bash
cd FE
copy .env.example .env
npm install
npm run dev
```

Frontend berjalan di `http://localhost:5173`.

## Akun Default

Semua password: `password123`

- `superadmin@wargasatset.test` - SUPER_ADMIN
- `villageadmin@wargasatset.test` - VILLAGE_ADMIN
- `rwadmin@wargasatset.test` - RW_ADMIN
- `rtadmin@wargasatset.test` - RT_ADMIN
- `warga@wargasatset.test` - CITIZEN

## Role dan Tenant

Role aktif hanya `SUPER_ADMIN`, `VILLAGE_ADMIN`, `RW_ADMIN`, `RT_ADMIN`, dan `CITIZEN`. City dan district hanya master wilayah, bukan role aplikasi.

Setiap tenant mewakili satu kelurahan/domain. Entity penting memakai `tenantId`; guard dan service menerapkan isolasi berdasarkan akses aktif. `SUPER_ADMIN` tidak terikat tenant dan hanya dibuat lewat seed/internal CLI.

## Lisensi Placeholder

Tenant hanya dapat diaktifkan jika memiliki license placeholder berstatus `ACTIVE`. Validasi signature lisensi belum diimplementasikan dan sudah disiapkan lewat interface service.

## Verifikasi

```bash
cd BE
npm run build
npm test -- --runInBand

cd ../FE
npm run build
```
