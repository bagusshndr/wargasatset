# WargaSatSet Frontend

Frontend WargaSatSet adalah dashboard React modern untuk RT/RW, kelurahan, dan warga. UI memakai label Bahasa Indonesia, sidebar berbasis role, sticky navbar, halaman resource CRUD, import, export, dan integrasi API backend.

## Stack

- React + TypeScript + Vite
- Tailwind CSS
- React Router
- TanStack Query
- React Hook Form + Zod
- Axios
- Lucide React icons

## Struktur

```txt
src/
  app/
    providers/
    router/
  components/
    layout/
    ui/
  features/
    auth/
    dashboard/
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
    profile/
    settings/
    shared/
  lib/
  types/
```

## Setup

```bash
copy .env.example .env
npm install
npm run dev
```

Default API:

```env
VITE_API_BASE_URL="http://localhost:3000"
```

## Build

```bash
npm run build
```

## Halaman Utama

- Auth: Login, Register, Access Selector
- Dashboard
- Super Admin: Tenant, Lisensi, Region, User Management, Settings
- Wilayah & Pengurus: Region, SK Pengurus, Struktur, Anggota/Petugas
- Data Warga: List, Create/Edit, Detail, Import, Verifikasi
- Household dan House
- Iuran & Kas: Jenis iuran, tagihan bulanan, pembayaran, monitoring, pemasukan, pengeluaran, laporan kas
- Laporan Warga
- Pengumuman
- Surat Pengantar
- Profil Saya

## Role-Based Menu

Menu sidebar difilter dari active access yang disimpan setelah login/select access. Role yang didukung: `SUPER_ADMIN`, `VILLAGE_ADMIN`, `RW_ADMIN`, `RT_ADMIN`, dan `CITIZEN`.

## API Integration

Axios instance ada di `src/lib/api.ts`. List/detail/create/update memakai service reusable di `features/shared/services/resourceService.ts`, sedangkan auth memakai service khusus di `features/auth/services/authService.ts`.
