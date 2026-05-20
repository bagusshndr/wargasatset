# WargaSatSet Backend

Backend API WargaSatSet memakai NestJS, TypeScript, Prisma ORM, MySQL, JWT Authentication, role-based access control, tenant scope, area scope, file upload/download lokal, import/export CSV, dan Jest unit test.

## Struktur

```txt
src/
  modules/
    auth/
    users/
    tenants/
    licenses/
    regions/
    organization/
    citizens/
    households/
    houses/
    dues/
    cash-flow/
    reports/
    announcements/
    letters/
    files/
    audit-logs/
  shared/
    application/
    domain/
    infrastructure/
    presentation/
prisma/
  schema.prisma
  seed.ts
```

Modul memakai pola domain/application/infrastructure/presentation bila relevan. Service menerapkan tenant dan area scope dari active access.

## Setup

```bash
copy .env.example .env
npm install
npm run prisma:generate
npm run prisma:migrate
npm run prisma:seed
npm run start:dev
```

`DATABASE_URL` default:

```env
mysql://root:password@localhost:3306/wargasatset
```

Pastikan database MySQL `wargasatset` sudah dibuat sebelum migration.

## API Overview

- Auth: `POST /api/auth/register`, `POST /api/auth/login`, `GET /api/auth/me`, `GET /api/auth/accesses`, `POST /api/auth/select-access`
- Tenants: `GET/POST /api/tenants`, `GET/PUT /api/tenants/:id`, `PATCH /api/tenants/:id/status`
- Licenses: `GET/POST /api/licenses`, `GET/PUT /api/licenses/:id`, `PATCH /api/licenses/:id/status`
- Regions: `/api/regions/provinces`, `/cities`, `/districts`, `/villages`, `/rws`, `/rts`
- Users/Roles: `/api/users`, `/api/users/:id/accesses`, `/api/roles`
- Organization: `/api/organization/decrees`, `/structures`, `/members`
- Citizens: `/api/citizens`, `/api/citizens/import`, `/api/citizens/export`
- Households: `/api/households`, `/api/households/export`
- Houses: `/api/houses`
- Dues: `/api/dues/due-types`, `/bills`, `/generate-monthly`, `/payments`, `/paid-unpaid`, `/summary`, `/export`
- Cash Flow: `/api/cash-flow/categories`, `/transactions`, `/income`, `/expenses`, `/summary`, `/export`
- Reports: `/api/reports`, `/api/reports/categories`, `/api/reports/:id/status`, `/api/reports/export`
- Announcements: `/api/announcements`
- Letters: `/api/letters/types`, `/requests`, `/export`
- Files: `/api/files/upload`, `/api/files/download/:fileName`
- Audit Logs: `/api/audit-logs`

## Import, Export, dan File

Import warga menerima CSV dengan kolom minimal `fullName`, `nik`, `familyCardNumber`, `gender`, dan `address`. Export tersedia untuk warga, keluarga, iuran, kas, laporan, dan surat dalam format CSV.

Upload file menyimpan metadata ke `FileAsset` dan file lokal ke `BE/uploads/`. Storage dipisah lewat interface agar dapat diganti ke S3 atau provider lain.

## Unit Test

```bash
npm test -- --runInBand
```

Coverage minimum yang sudah ada: auth login, tenant activation dengan lisensi placeholder, region service, citizen create/import validation, due bill generation, due payment, cash transaction, report status, organization member, file validation, role guard, dan area guard.

## Akun Default

Semua password: `password123`.

- SUPER_ADMIN: `superadmin@wargasatset.test`
- VILLAGE_ADMIN: `villageadmin@wargasatset.test`
- RW_ADMIN: `rwadmin@wargasatset.test`
- RT_ADMIN: `rtadmin@wargasatset.test`
- CITIZEN: `warga@wargasatset.test`

## Catatan Super Admin

`SUPER_ADMIN` adalah owner platform, `tenantId = null`, dan tidak dapat dibuat lewat public registration atau API user management. Seed adalah sumber pembuatan awal.
