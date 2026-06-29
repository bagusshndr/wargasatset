# Draft Kebutuhan Awal Aplikasi SIPAKAR

## 1. Overview Aplikasi

SIPAKAR adalah aplikasi untuk monitoring timeline dan task internal pegawai pada lingkungan Inspektur Layanan Pembantu Sub Tata Usaha.

Aplikasi ini dibuat untuk membantu Kepala Sub Bagian Tata Usaha atau KASUBAG dalam melakukan monitoring pekerjaan, timeline kegiatan, dan aktivitas internal pegawai secara lebih terpusat.

Saat ini, proses monitoring masih dilakukan melalui beberapa aplikasi yang berbeda. Hal tersebut membuat alur kerja menjadi kurang efisien karena KASUBAG harus membuka banyak aplikasi untuk melihat perkembangan pekerjaan, aktivitas pegawai, maupun status kegiatan tertentu.

Dengan adanya SIPAKAR, diharapkan KASUBAG dapat melakukan monitoring dari satu aplikasi utama yang terintegrasi dengan sistem lain, sehingga proses pemantauan kegiatan bawahan menjadi lebih cepat, rapi, dan mudah dikontrol.

---

## 2. Tujuan Aplikasi

Tujuan utama SIPAKAR adalah memudahkan KASUBAG dalam melakukan monitoring kegiatan dan pekerjaan bawahannya melalui satu aplikasi yang terpusat.

Dengan SIPAKAR, KASUBAG diharapkan tidak perlu membuka banyak aplikasi untuk melihat perkembangan pekerjaan. Semua informasi penting seperti task, timeline, progress, status, dokumen pendukung, dan laporan dapat dipantau dalam satu sistem.

Secara umum, SIPAKAR bertujuan untuk:

1. Menyediakan satu aplikasi pusat untuk monitoring task dan timeline kegiatan internal.
2. Mempermudah KASUBAG dalam melihat progres pekerjaan pegawai.
3. Mengurangi kebutuhan membuka banyak aplikasi untuk melakukan monitoring.
4. Mendukung integrasi data dari aplikasi lain.
5. Menyediakan input data manual melalui form.
6. Menyediakan import data melalui Excel.
7. Menyediakan upload evidence atau dokumen pendukung.
8. Menyediakan export laporan dalam format Excel dan PDF.
9. Menyimpan data hasil integrasi ke database SIPAKAR sebagai histori/snapshot.

---

## 3. User Aplikasi

Untuk tahap awal, user utama aplikasi adalah:

- Kepala Sub Bagian Tata Usaha atau KASUBAG

Namun untuk mengantisipasi kebutuhan pengembangan ke depan, sistem tetap perlu disiapkan agar dapat mendukung user/role lain seperti:

- Pegawai
- Admin Sistem
- Pimpinan/Viewer

Dengan begitu, apabila ke depannya pegawai perlu login untuk update progress, upload evidence, atau mengisi aktivitas harian, sistem sudah siap untuk dikembangkan tanpa harus mengubah struktur besar dari awal.

---

## 4. Latar Belakang Masalah

Proses monitoring saat ini masih cukup lambat karena KASUBAG perlu membuka beberapa aplikasi berbeda untuk melihat perkembangan kegiatan dan task pegawai.

Kondisi tersebut dapat menyebabkan:

1. Proses monitoring menjadi tidak efisien.
2. Informasi kegiatan tersebar di beberapa aplikasi.
3. KASUBAG membutuhkan waktu lebih lama untuk melihat status pekerjaan bawahan.
4. Proses rekap dan pelaporan menjadi lebih sulit.
5. Data monitoring tidak berada dalam satu tampilan yang terpusat.

SIPAKAR dibuat sebagai solusi agar seluruh informasi monitoring dapat dilihat dalam satu aplikasi, baik data yang berasal dari integrasi API, input manual, maupun import Excel.

---

## 5. Fitur Utama Aplikasi

SIPAKAR memiliki beberapa fitur utama untuk mendukung monitoring kegiatan internal, yaitu:

---

### 5.1 Pelaksanaan Pengawasan Kerja Tahunan PKPT

Fitur ini digunakan untuk melakukan monitoring terhadap kegiatan pengawasan kerja tahunan berdasarkan PKPT atau perintah gubernur.

Jenis kegiatan PKPT terdiri dari:

- Audit Kinerja
- Probity Audit
- Audit Dengan Tujuan Tertentu
- Monitoring dan Evaluasi

Fitur ini menjadi salah satu task utama dalam SIPAKAR dan wajib memiliki informasi monitoring seperti PIC, timeline, deadline, status, progress, serta dokumen pendukung/evidence.

Data PKPT dapat masuk melalui:

1. Input manual melalui form.
2. Import Excel.
3. Integrasi API apabila tersedia dari aplikasi lain.

---

### 5.2 Daily Brief

Fitur Daily Brief digunakan untuk memantau task atau aktivitas harian internal pegawai pada lingkungan Inspektur Layanan Pembantu Sub Tata Usaha.

Fitur ini menjadi salah satu prioritas utama untuk versi awal aplikasi. Daily Brief juga direncanakan menjadi salah satu fitur yang akan terintegrasi dengan API dari aplikasi lain.

Daily Brief dapat digunakan untuk membantu KASUBAG melihat aktivitas harian pegawai, status pekerjaan, progres task, dan tindak lanjut pekerjaan harian.

Data Daily Brief dapat berasal dari:

1. Integrasi API dari aplikasi lain.
2. Input manual.
3. Import Excel jika diperlukan.

---

### 5.3 Disposisi Inspektur

Fitur Disposisi Inspektur digunakan untuk mencatat dan memonitor aktivitas yang sifatnya mendadak atau tidak termasuk dalam agenda utama seperti PKPT dan Daily Brief.

Disposisi Inspektur dapat terdiri dari:

- Agenda Rapat Internal
- Agenda Rapat Eksternal
- Pengawasan

Untuk fitur ini, data dapat diperlakukan sebagai task/activity yang memiliki PIC, deadline, status, dan progress. Namun sifatnya opsional, menyesuaikan kebutuhan detail dari masing-masing disposisi.

---

### 5.4 Monitoring Konsultasi UKPD

Fitur ini digunakan untuk memonitor aktivitas konsultasi dari UKPD atau Unit Kerja Perangkat Daerah.

Data konsultasi dapat digunakan untuk melihat daftar konsultasi, topik konsultasi, pihak yang berkonsultasi, pegawai yang menangani, status tindak lanjut, dan hasil konsultasi.

Untuk tahap awal, fitur ini dapat dibuat sebagai activity monitoring yang dapat memiliki PIC, deadline, status, dan progress apabila dibutuhkan.

---

### 5.5 Laporan Monitoring Pengaduan

Fitur ini digunakan untuk memonitor laporan atau pengaduan yang perlu ditindaklanjuti oleh tim terkait.

Monitoring pengaduan dapat mencakup informasi seperti sumber pengaduan, tanggal masuk, isi pengaduan, PIC tindak lanjut, status penyelesaian, deadline, dan hasil akhir tindak lanjut.

Sama seperti fitur non-utama lainnya, fitur ini dapat diperlakukan sebagai task/activity yang memiliki PIC, deadline, status, dan progress secara opsional.

---

## 6. Konsep Task dan Activity

Secara umum, SIPAKAR akan menggunakan konsep utama berupa Task/Activity Monitoring.

Task utama dalam aplikasi terdiri dari:

1. PKPT
2. Daily Brief

Sedangkan fitur lain seperti Disposisi Inspektur, Monitoring Konsultasi UKPD, dan Laporan Monitoring Pengaduan tetap dapat diperlakukan sebagai activity/task, namun detail PIC, deadline, status, dan progress bersifat opsional sesuai kebutuhan proses bisnis.

Dengan konsep ini, setiap aktivitas dapat dimonitor secara lebih konsisten dalam satu aplikasi, baik berasal dari input manual, import Excel, maupun integrasi API dari sistem lain.

Secara high level, activity/task dapat memiliki data umum seperti:

- Judul kegiatan
- Deskripsi kegiatan
- Jenis kegiatan
- PIC atau pegawai terkait
- Tanggal mulai
- Tanggal selesai
- Deadline
- Status
- Progress
- Prioritas
- Sumber data
- Dokumen pendukung
- Catatan tindak lanjut

---

## 7. Sumber Data

SIPAKAR akan mendukung beberapa sumber data, yaitu:

1. Data dari integrasi API aplikasi lain.
2. Data input manual melalui form.
3. Data dari import Excel.

Data yang berasal dari integrasi API tetap akan disimpan ke database SIPAKAR. Tujuannya agar data hasil integrasi dapat ditampilkan kembali, dimonitor, dan digunakan sebagai histori atau snapshot, meskipun aplikasi sumber sedang tidak dapat diakses.

Untuk tahap awal, integrasi yang menjadi prioritas adalah Daily Brief. Namun detail data, endpoint, dan mekanisme integrasi masih perlu dikonfirmasi lebih lanjut kepada klien.

---

## 8. Kebutuhan Evidence dan Dokumen Pendukung

SIPAKAR wajib mendukung upload dokumen pendukung atau evidence.

Dokumen pendukung dapat digunakan sebagai bukti pelaksanaan aktivitas, laporan hasil kegiatan, notulen, file pendukung, atau dokumen lain yang berkaitan dengan task/activity.

Contoh dokumen pendukung:

- PDF
- Excel
- Word
- Gambar/foto
- Dokumen laporan
- Notulen rapat
- Surat tugas atau surat pendukung lainnya

Dokumen pendukung dapat dikaitkan dengan modul seperti:

- PKPT
- Daily Brief
- Disposisi Inspektur
- Konsultasi UKPD
- Monitoring Pengaduan

---

## 9. Kebutuhan Export Laporan

SIPAKAR wajib mendukung export laporan.

Format export yang dibutuhkan:

- Excel
- PDF

Export laporan dapat digunakan untuk kebutuhan rekap, pelaporan, dokumentasi, dan bahan monitoring KASUBAG.

Contoh laporan yang dapat disediakan:

- Laporan monitoring task
- Laporan PKPT
- Laporan Daily Brief
- Laporan Disposisi
- Laporan Konsultasi UKPD
- Laporan Pengaduan
- Rekap task per pegawai
- Rekap task berdasarkan status
- Rekap task berdasarkan periode

Format laporan akan disesuaikan kembali dengan kebutuhan dan template dari klien.

---

## 10. Dashboard Monitoring

Dashboard menjadi halaman utama yang penting untuk KASUBAG.

Dashboard dapat disiapkan untuk menampilkan ringkasan seperti:

- Total task/activity
- Task selesai
- Task berjalan
- Task terlambat
- Task berdasarkan pegawai
- Task berdasarkan status
- Task berdasarkan jenis kegiatan
- Timeline kegiatan hari ini/minggu ini/bulan ini
- Daily Brief terbaru
- PKPT berjalan
- Disposisi yang belum selesai
- Pengaduan yang perlu tindak lanjut

Detail informasi dashboard masih perlu dikonfirmasi kembali dengan klien.

---

## 11. Rekomendasi Backend dan Tech Stack

Untuk pengembangan SIPAKAR, backend direkomendasikan menggunakan pendekatan **single deployable backend application**. Artinya, aplikasi backend hanya memiliki satu aplikasi utama yang dijalankan dan dideploy, namun struktur internalnya tetap dibuat modular agar mudah dikembangkan.

Backend akan menjadi pusat pengelolaan data SIPAKAR, baik data yang berasal dari input manual, import Excel, upload dokumen, maupun integrasi API dari aplikasi lain.

---

### 11.1 Backend

Backend direkomendasikan menggunakan:

- TypeScript
- NestJS
- Fastify Adapter
- Prisma ORM
- PostgreSQL
- Zod Validation
- JWT Authentication
- Swagger/OpenAPI Documentation
- Docker untuk packaging dan deployment

Backend dibuat dalam satu aplikasi utama, misalnya `apps/api`, dengan pemisahan internal antara controller, service/domain logic, database, authentication, storage, dan module pendukung lainnya.

Secara high level, alur backend adalah sebagai berikut:

```text
HTTP Request
→ Controller
→ DTO & Validation
→ Service / Domain Logic
→ Database / External API / Storage
→ Standardized API Response
```

Dengan pendekatan ini, controller hanya menangani request dan response, sedangkan business logic utama ditempatkan pada service layer. Hal ini membuat struktur backend lebih rapi, mudah dites, dan lebih siap dikembangkan apabila modul SIPAKAR bertambah di kemudian hari.

---

### 11.2 Arsitektur Backend

Backend SIPAKAR akan menggunakan struktur modular dengan pembagian tanggung jawab sebagai berikut:

1. **API Layer**
   - Menyediakan endpoint untuk frontend.
   - Menangani request, response, query parameter, body request, dan authentication guard.
   - Menyediakan endpoint untuk modul PKPT, Daily Brief, Disposisi, Konsultasi UKPD, Pengaduan, Dashboard, Upload, Export, dan Auth.

2. **Service / Domain Layer**
   - Menangani business logic aplikasi.
   - Mengelola proses monitoring task/activity.
   - Mengelola rule status, progress, PIC, deadline, evidence, dan integrasi data.
   - Memisahkan logic setiap domain agar mudah dikembangkan.

3. **Core / Infrastructure Layer**
   - Menyediakan fungsi umum seperti database connection, authentication, logger, validation, file storage, queue/background job, dan standardized response.
   - Digunakan ulang oleh semua modul agar tidak terjadi duplikasi logic.

4. **Database Layer**
   - Menggunakan PostgreSQL dengan Prisma ORM.
   - Menyimpan data task, activity, user, role, pegawai, attachment, status history, data integrasi, dan laporan.

5. **Integration Layer**
   - Disiapkan untuk mengambil data dari API aplikasi lain.
   - Data hasil integrasi akan disimpan ke database SIPAKAR sebagai snapshot/history agar tetap dapat dimonitor meskipun aplikasi sumber sedang tidak tersedia.

---

### 11.3 Authentication dan Authorization

SIPAKAR perlu disiapkan dengan sistem login berbasis JWT.

Untuk tahap awal, user utama adalah KASUBAG. Namun backend tetap perlu disiapkan agar dapat mendukung role lain di masa depan, seperti:

- KASUBAG
- Pegawai
- Admin Sistem
- Pimpinan/Viewer

Model login yang digunakan adalah login biasa menggunakan username/email dan password. Password wajib disimpan dalam bentuk hash, bukan plain text.

Endpoint authentication minimal meliputi:

```text
POST /api/v1/auth/login
POST /api/v1/auth/logout
GET  /api/v1/auth/me
```

Refresh token dapat disiapkan sebagai opsi apabila aplikasi membutuhkan sesi login yang lebih panjang.

---

### 11.4 Standard Response dan Error Handling

Seluruh API SIPAKAR harus menggunakan format response yang konsisten agar mudah digunakan oleh frontend.

Format umum response:

```json
{
  "isSuccess": true,
  "message": "OK",
  "data": {}
}
```

Error handling juga perlu dibuat standar, seperti:

- 400 untuk validation error
- 401 untuk unauthorized
- 403 untuk forbidden
- 404 untuk data tidak ditemukan
- 500 untuk internal server error

Setiap error penting perlu dicatat melalui logger agar memudahkan proses troubleshooting.

---

### 11.5 File Upload dan Storage

SIPAKAR wajib mendukung upload dokumen pendukung atau evidence.

Backend perlu menyediakan mekanisme upload file untuk kebutuhan:

- Evidence task
- Dokumen PKPT
- Dokumen Daily Brief
- Dokumen Disposisi
- Dokumen Konsultasi UKPD
- Dokumen Pengaduan
- File laporan atau notulen

Untuk tahap awal, penyimpanan file dapat menggunakan local storage. Namun untuk production, lebih disarankan menggunakan S3-compatible storage seperti MinIO agar penyimpanan file lebih rapi, scalable, dan mudah dikelola.

---

### 11.6 Export Laporan

Backend SIPAKAR wajib mendukung export laporan dalam format:

- Excel
- PDF

Export laporan dapat digunakan untuk kebutuhan monitoring dan pelaporan KASUBAG, seperti:

- Rekap task berdasarkan periode
- Rekap task berdasarkan pegawai
- Rekap task berdasarkan status
- Laporan PKPT
- Laporan Daily Brief
- Laporan Disposisi
- Laporan Konsultasi UKPD
- Laporan Pengaduan

Format laporan akan disesuaikan kembali dengan kebutuhan dan template dari klien.

---

### 11.7 API Documentation

Backend perlu menyediakan dokumentasi API menggunakan Swagger/OpenAPI.

Swagger digunakan untuk membantu proses development, testing, dan koordinasi antara backend dan frontend.

Swagger sebaiknya hanya diaktifkan pada environment development atau staging, dan dapat dikontrol melalui environment variable.

---

### 11.8 Health Check

Backend perlu menyediakan endpoint health check untuk memastikan aplikasi berjalan dengan baik.

Contoh endpoint:

```text
GET /api/v1/health/check
```

Endpoint ini berguna untuk kebutuhan monitoring server, deployment, Docker, reverse proxy, atau pengecekan oleh tim teknis.

---

### 11.9 Testing Backend

Backend perlu disiapkan dengan unit test dan integration test dasar.

Testing digunakan untuk memastikan logic penting berjalan sesuai requirement, terutama pada bagian:

- Authentication
- Validation
- Task/activity management
- Upload file
- Export laporan
- Integrasi API
- Status dan progress task

Framework testing yang direkomendasikan adalah Vitest.

---

### 11.10 Deployment Backend

Deployment backend direkomendasikan menggunakan Docker.

Dengan Docker, source code tidak perlu diberikan langsung kepada pihak klien. Yang diberikan cukup berupa hasil build atau Docker image yang siap dijalankan di server.

Paket deployment dapat berisi:

```text
- Docker image backend
- Docker compose file
- Environment variable example
- Database migration
- Seed data awal
- Deployment guide
```

Pendekatan ini membuat proses deployment lebih aman, rapi, dan konsisten. Source code tetap berada di sisi pengembang, sedangkan pihak klien cukup menjalankan aplikasi dari package deployment yang sudah disiapkan.

---

## 12. Rekomendasi Frontend dan Tech Stack

Untuk pengembangan SIPAKAR, frontend direkomendasikan menggunakan aplikasi berbasis React yang difokuskan untuk kebutuhan backoffice/admin dashboard.

Frontend akan digunakan oleh KASUBAG dan user lain di masa depan untuk melakukan monitoring task, timeline kegiatan, dashboard, input data, upload evidence, import Excel, export laporan, serta melihat detail aktivitas pegawai dalam satu tampilan aplikasi.

Frontend perlu dibuat modular agar mudah dikembangkan apabila fitur SIPAKAR bertambah, seperti PKPT, Daily Brief, Disposisi Inspektur, Konsultasi UKPD, dan Monitoring Pengaduan.

---

### 12.1 Frontend

Frontend direkomendasikan menggunakan:

- TypeScript
- React.js
- Vite
- React Router
- TailwindCSS
- daisyUI
- MUI Data Grid
- Axios atau Fetch wrapper
- SweetAlert2 atau shared notification component
- Vitest untuk unit test
- Playwright untuk end-to-end test

Frontend menggunakan satu sumber API utama melalui `BaseAPIUrl`, karena backend SIPAKAR dirancang sebagai satu aplikasi API utama.

Secara high level, alur frontend adalah sebagai berikut:

```text
Page Component
→ Layout / Component / Hook
→ Engine / Service
→ HTTP Client
→ Backend API
```

Dengan pendekatan ini, halaman frontend tidak langsung memanggil API. Semua komunikasi ke backend dilakukan melalui service/API client agar struktur aplikasi lebih rapi dan mudah dirawat.

---

### 12.2 Arsitektur Frontend

Frontend SIPAKAR akan menggunakan struktur modular dengan pembagian tanggung jawab sebagai berikut:

1. **Application Layer**
   - Berisi halaman, layout, route, component, context, hook, dan styling aplikasi.
   - Digunakan untuk membangun tampilan utama seperti dashboard, halaman list data, form input, modal, dan report.

2. **Service Layer**
   - Digunakan sebagai API client untuk komunikasi dengan backend.
   - Semua request ke backend melewati service atau HTTP client.
   - Page/component tidak boleh memanggil API secara langsung.

3. **Engine / Orchestration Layer**
   - Digunakan untuk logic ringan yang membutuhkan beberapa service sekaligus.
   - Cocok untuk flow login, dashboard summary, report generation, import/export, atau workflow yang lebih kompleks.

4. **Model Layer**
   - Digunakan untuk mendefinisikan bentuk data frontend seperti response API, form model, table model, auth model, dan option model.

5. **Configuration Layer**
   - Digunakan untuk menyimpan konfigurasi environment seperti `BaseAPIUrl`.
   - Karena backend hanya satu aplikasi utama, frontend cukup menggunakan satu base URL API.

---

### 12.3 Authentication dan Private Route

Frontend SIPAKAR menggunakan login biasa berbasis JWT, bukan MSAL/OAuth.

User akan login menggunakan username/email dan password. Setelah login berhasil, frontend menyimpan informasi session user dan access token sesuai strategi keamanan yang disepakati.

Frontend perlu menyediakan:

```text
/login
/main atau /dashboard
```

Route private hanya dapat diakses oleh user yang sudah login. Jika user belum login, sistem akan mengarahkan ke halaman login.

Auth state juga perlu dapat dipulihkan saat aplikasi di-refresh, misalnya dengan memanggil endpoint:

```text
GET /api/v1/auth/me
```

---

### 12.4 Role dan Access Control

Walaupun tahap awal user utama adalah KASUBAG, frontend tetap perlu disiapkan untuk mendukung role lain ke depannya.

Role yang dapat disiapkan:

- KASUBAG
- Pegawai
- Admin Sistem
- Pimpinan/Viewer

Access control perlu digunakan untuk mengatur:

- Menu yang dapat dilihat user
- Halaman yang dapat diakses user
- Tombol action seperti add, edit, delete, upload, import, export
- Akses terhadap data tertentu sesuai role

Dengan begitu, apabila di masa depan pegawai juga login ke SIPAKAR, frontend sudah siap untuk menampilkan menu dan permission yang berbeda.

---

### 12.5 Layout Aplikasi

Frontend SIPAKAR direkomendasikan menggunakan layout backoffice/admin dashboard.

Layout utama dapat terdiri dari:

- Sidebar menu
- Top navbar
- Area konten utama
- User profile/logout
- Breadcrumb atau page title
- Filter area
- Datatable area
- Modal form/detail

Tampilan aplikasi harus dibuat rapi, padat, dan mudah dipindai karena fokus utama SIPAKAR adalah monitoring.

---

### 12.6 Halaman Utama yang Dibutuhkan

Halaman awal yang direkomendasikan untuk SIPAKAR adalah:

1. **Login Page**
   - Digunakan untuk login user.

2. **Dashboard KASUBAG**
   - Digunakan untuk melihat ringkasan monitoring task dan aktivitas pegawai.

3. **PKPT Page**
   - Digunakan untuk monitoring kegiatan pengawasan kerja tahunan.

4. **Daily Brief Page**
   - Digunakan untuk monitoring aktivitas harian pegawai.

5. **Disposisi Inspektur Page**
   - Digunakan untuk monitoring agenda rapat, pengawasan, dan aktivitas mendadak lainnya.

6. **Konsultasi UKPD Page**
   - Digunakan untuk monitoring aktivitas konsultasi UKPD.

7. **Monitoring Pengaduan Page**
   - Digunakan untuk monitoring laporan pengaduan dan tindak lanjutnya.

8. **Report Page**
   - Digunakan untuk filter data, melihat rekap, dan export laporan.

9. **User / Pegawai Page**
   - Digunakan untuk mengelola atau menampilkan data user/pegawai apabila data sudah tersedia.

10. **Setting / Master Data Page**
   - Digunakan untuk mengatur data referensi seperti status, jenis task, jenis pengawasan, role, atau konfigurasi lainnya.

---

### 12.7 Reusable Component

Frontend SIPAKAR perlu memiliki reusable component agar development lebih cepat dan tampilan aplikasi konsisten.

Component yang direkomendasikan:

- AppInput
- AppSelect
- AppDatePicker
- AppButton
- AppModal
- AppModalForm
- AppDatatable
- AppBadgeStatus
- AppFileUpload
- AppFilterPanel
- ValidationErrors
- InfoMessages
- ConfirmationDialog

Reusable component ini digunakan untuk form input, modal create/edit, filter laporan, datatable, upload evidence, dan action button.

---

### 12.8 Datatable dan CRUD Pattern

Karena SIPAKAR banyak berisi data monitoring, frontend wajib memiliki datatable yang rapi.

Datatable perlu mendukung:

- Search
- Filter
- Pagination
- Sorting
- Loading state
- Empty state
- Action button
- Server-side pagination untuk data besar

Pattern halaman data:

```text
Page
→ Filter
→ Datatable
→ Detail / Modal Form
→ Service API
```

CRUD dapat digunakan untuk data yang diinput manual, seperti task manual, disposisi, konsultasi, pengaduan, master data, atau data pegawai jika belum tersedia dari sistem lain.

---

### 12.9 Report, Import, dan Export

Frontend SIPAKAR wajib mendukung kebutuhan report.

Report page perlu menyediakan:

- Filter periode
- Filter pegawai/PIC
- Filter status
- Filter jenis task/activity
- Generate report
- Preview data dalam datatable
- Export Excel
- Export PDF

Untuk kebutuhan import, frontend perlu menyediakan upload file menggunakan FormData, terutama untuk data yang berasal dari Excel.

Contoh kebutuhan import:

- Import data PKPT
- Import data pegawai jika belum tersedia dari API
- Import data task/activity manual

---

### 12.10 Upload Evidence

Frontend wajib menyediakan fitur upload evidence atau dokumen pendukung.

Upload evidence dapat digunakan pada modul:

- PKPT
- Daily Brief
- Disposisi Inspektur
- Konsultasi UKPD
- Monitoring Pengaduan

Frontend perlu menampilkan daftar dokumen yang sudah diupload, status upload, serta action untuk download atau hapus dokumen jika user memiliki akses.

---

### 12.11 Dashboard Monitoring

Dashboard menjadi halaman penting untuk KASUBAG.

Dashboard dapat disiapkan untuk menampilkan ringkasan seperti:

- Total task/activity
- Task selesai
- Task berjalan
- Task terlambat
- Task berdasarkan pegawai
- Task berdasarkan status
- Task berdasarkan jenis kegiatan
- Timeline kegiatan hari ini/minggu ini/bulan ini
- Daily Brief terbaru
- PKPT berjalan
- Disposisi yang belum selesai
- Pengaduan yang perlu tindak lanjut

Detail informasi dashboard masih perlu dikonfirmasi kembali dengan klien.

---

### 12.12 Styling dan UI

Frontend SIPAKAR direkomendasikan menggunakan TailwindCSS dan daisyUI agar tampilan dapat dibuat cepat, konsisten, dan mudah dikembangkan.

Untuk datatable yang kompleks, dapat menggunakan MUI Data Grid.

Karakter UI yang disarankan:

- Clean
- Formal
- Modern
- Mudah dibaca
- Cocok untuk aplikasi internal pemerintahan
- Fokus pada monitoring dan laporan

---

### 12.13 Testing Frontend

Frontend perlu disiapkan dengan testing dasar.

Testing yang direkomendasikan:

- Unit test menggunakan Vitest
- End-to-end test menggunakan Playwright

Minimal testing yang perlu disiapkan:

- Login flow
- Private route
- Dashboard page
- Satu flow CRUD utama
- Service/API client
- Form validation
- Export/import flow jika sudah tersedia

---

### 12.14 Build dan Deployment Frontend

Frontend SIPAKAR dapat dibuild menjadi static frontend.

Command utama:

```text
npm run dev
npm run build
npm run prod
```

Hasil build frontend berada di folder:

```text
dist
```

Frontend dapat dideploy sebagai static app, baik melalui web server seperti Nginx maupun dikemas ke dalam Docker image.

Untuk kebutuhan menjaga source code agar tidak diberikan langsung ke klien, frontend dapat diberikan dalam bentuk hasil build atau Docker image.

---

## 13. Ringkasan Rekomendasi Tech Stack

Rekomendasi tech stack SIPAKAR adalah sebagai berikut:

```text
Backend        : NestJS + TypeScript
HTTP Adapter   : Fastify
Frontend       : React.js + Vite
Database       : PostgreSQL
ORM            : Prisma
Validation     : Zod
Authentication : JWT
API Docs       : Swagger/OpenAPI
Testing        : Vitest + Playwright
File Storage   : Local Storage / MinIO
Deployment     : Docker
API Base URL   : Single BaseAPIUrl
```

---

## 14. Rekomendasi Deployment

Deployment SIPAKAR direkomendasikan menggunakan Docker agar proses instalasi lebih konsisten dan source code tidak perlu diberikan langsung kepada pihak klien.

Paket deployment yang dapat diberikan kepada klien:

```text
- Docker image backend
- Docker image frontend
- Docker compose file
- Environment variable example
- Database migration
- Seed data awal
- Deployment guide
```

Yang tidak perlu diberikan kepada klien:

```text
- Source code backend
- Source code frontend
- Repository Git
- File environment development
- Secret key asli milik developer
```

Dengan pendekatan ini, pihak klien cukup menjalankan aplikasi dari package deployment, sedangkan source code tetap berada di sisi pengembang.

---

## 15. Catatan yang Masih Perlu Dikonfirmasi ke Klien

Beberapa hal berikut masih perlu dikonfirmasi lebih lanjut kepada klien:

1. **Sumber data pegawai**  
   Data pegawai masih disiapkan oleh klien, sehingga belum dapat dipastikan apakah berasal dari API, database existing, input manual, atau import Excel.

2. **Detail integrasi Daily Brief**  
   Daily Brief menjadi prioritas integrasi untuk versi awal, namun detail data, endpoint API, metode integrasi, dan struktur response masih perlu diminta ke klien.

3. **Dashboard KASUBAG**  
   Informasi yang wajib tampil pada dashboard KASUBAG masih perlu dikonfirmasi, seperti total task aktif, task terlambat, task per pegawai, timeline mingguan/bulanan, dan rekap status pekerjaan.

4. **Detail data untuk masing-masing fitur**  
   Field detail untuk PKPT, Daily Brief, Disposisi Inspektur, Konsultasi UKPD, dan Pengaduan masih perlu dikonfirmasi agar sesuai dengan proses bisnis aktual.

5. **Mekanisme role pegawai ke depan**  
   Sistem akan disiapkan untuk mendukung login pegawai, namun perlu dikonfirmasi apakah pegawai nantinya hanya sebagai viewer, pengisi progress, uploader evidence, atau juga pembuat task.

6. **Mekanisme approval/review**  
   Perlu dikonfirmasi apakah setiap task/activity membutuhkan proses review atau approval dari KASUBAG.

7. **Format laporan Excel/PDF**  
   Perlu dikonfirmasi template atau format laporan yang diinginkan oleh klien.

8. **Daftar aplikasi lain yang akan diintegrasikan**  
   Selain Daily Brief, perlu dikonfirmasi aplikasi apa saja yang akan diintegrasikan ke SIPAKAR pada tahap berikutnya.

9. **Detail deployment environment klien**  
   Perlu dikonfirmasi apakah server klien mendukung Docker, menggunakan database existing, menggunakan reverse proxy, dan bagaimana mekanisme akses network ke API aplikasi lain.

---

## 16. Catatan Lanjutan

Dokumen ini masih berupa draft kebutuhan awal aplikasi SIPAKAR.

Setelah kebutuhan utama dikonfirmasi, dokumen ini dapat dikembangkan menjadi dokumen lanjutan seperti:

1. Spec Driven Design
2. Backend Technical Specification
3. Frontend Technical Specification
4. Database Design
5. API Contract
6. UI/UX Wireframe
7. Test Scenario
8. Deployment Guide
