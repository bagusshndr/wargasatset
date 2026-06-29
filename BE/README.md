# WargaSatSet Backend

Backend API WargaSatSet memakai NestJS, TypeScript, Fastify adapter, Prisma ORM, MySQL, JWT Authentication, role-based access control, tenant scope, area scope, file upload/download lokal, import/export CSV, Swagger opsional, dan Vitest unit test.

## Struktur

```txt
apps/
  api/
    src/
      main.ts
      app-api.module.ts
      controllers/
      dtos/
libs/
  core/
    src/
      auth/
      common/
      database/
      logger/
      queue/
      storage/
  services/
    src/
  test/
    src/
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

`apps/api` adalah satu-satunya app yang dijalankan/deploy. `libs/core` berisi reusable infrastructure. Business service berada di `libs/services/src/<domain>/providers`. Folder `src/modules` dipertahankan sebagai module provider dan compatibility re-export untuk import lama.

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

Swagger dapat diaktifkan dengan:

```env
SHOW_SWAGGER=true
```

Dokumentasi Swagger tersedia di `/api/docs`.

## API Overview

- Health: `GET /api/v1/health/check`
- Auth: `POST /api/v1/auth/register`, `POST /api/v1/auth/login`, `GET /api/v1/auth/me`, `GET /api/v1/auth/accesses`, `POST /api/v1/auth/select-access`
- Tenants: `GET/POST /api/v1/tenants`, `GET/PUT /api/v1/tenants/:id`, `PATCH /api/v1/tenants/:id/status`
- Licenses: `GET/POST /api/v1/licenses`, `GET/PUT /api/v1/licenses/:id`, `PATCH /api/v1/licenses/:id/status`
- Regions: `/api/v1/regions/provinces`, `/cities`, `/districts`, `/villages`, `/rws`, `/rts`
- Users/Roles: `/api/v1/users`, `/api/v1/users/:id/accesses`, `/api/v1/roles`
- Organization: `/api/v1/organization/decrees`, `/structures`, `/members`
- Citizens: `/api/v1/citizens`, `/api/v1/citizens/import`, `/api/v1/citizens/export`
- Households: `/api/v1/households`, `/api/v1/households/export`
- Houses: `/api/v1/houses`
- Dues: `/api/v1/dues/due-types`, `/bills`, `/generate-monthly`, `/payments`, `/paid-unpaid`, `/summary`, `/export`
- Cash Flow: `/api/v1/cash-flow/categories`, `/transactions`, `/income`, `/expenses`, `/summary`, `/export`
- Reports: `/api/v1/reports`, `/api/v1/reports/categories`, `/api/v1/reports/:id/status`, `/api/v1/reports/export`
- Announcements: `/api/v1/announcements`
- Letters: `/api/v1/letters/types`, `/requests`, `/export`
- Files: `/api/v1/files/upload`, `/api/v1/files/download/:fileName`
- Audit Logs: `/api/v1/audit-logs`

Untuk kompatibilitas sementara, versi non-`v1` masih tersedia melalui neutral versioning.

## Import, Export, dan File

Import warga menerima CSV dengan kolom minimal `fullName`, `nik`, `familyCardNumber`, `gender`, dan `address`. Export tersedia untuk warga, keluarga, iuran, kas, laporan, dan surat dalam format CSV.

Upload file menyimpan metadata ke `FileAsset` dan file lokal ke `BE/uploads/`. Storage dipisah lewat interface agar dapat diganti ke S3 atau provider lain.

## Unit Test

```bash
npm test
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
