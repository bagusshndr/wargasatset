# Draft Kebutuhan Awal Aplikasi WargaSatSet

## 1. Overview Aplikasi

WargaSatSet adalah aplikasi modern untuk administrasi RT/RW, kelurahan, dan pengelolaan data warga dalam satu platform digital.

Aplikasi ini dibuat untuk membantu pengurus RT/RW, kelurahan, dan warga dalam mengelola data kependudukan lingkungan, data keluarga, rumah, iuran, kas, laporan warga, pengumuman, surat pengantar, SK pengurus, struktur organisasi, petugas keamanan, petugas kebersihan, serta kebutuhan administrasi lingkungan lainnya.

Tagline utama aplikasi:

```text
Urusan warga jadi sat-set.
```

Secara bisnis, WargaSatSet diposisikan sebagai platform digitalisasi administrasi lingkungan untuk:

- Kelurahan
- Kecamatan
- Pemerintah Kota/Kabupaten
- Organisasi RT/RW
- Perumahan atau residential community

Dengan adanya WargaSatSet, proses administrasi yang sebelumnya banyak dilakukan secara manual, tersebar di WhatsApp, Excel, buku kas, atau dokumen terpisah dapat dipusatkan dalam satu aplikasi yang lebih rapi, transparan, dan mudah dipantau.

---

## 2. Tujuan Aplikasi

Tujuan utama WargaSatSet adalah menyediakan satu platform terpadu untuk membantu RT/RW dan kelurahan mengelola administrasi warga secara lebih cepat, transparan, dan terdokumentasi.

Dengan WargaSatSet, pengurus RT/RW dapat mengelola data warga, keluarga, rumah, iuran, kas, laporan warga, pengumuman, dan surat pengantar dari satu sistem. Kelurahan juga dapat memantau ringkasan data wilayah, RW, RT, aktivitas warga, laporan, dan kondisi administrasi lingkungan secara lebih terstruktur.

Secara umum, WargaSatSet bertujuan untuk:

1. Menyediakan database warga digital yang rapi dan terverifikasi.
2. Mempermudah pengurus RT/RW dalam mengelola data keluarga dan rumah.
3. Membantu bendahara RT/RW mencatat iuran, pembayaran, dan kas secara transparan.
4. Mempermudah warga dalam melihat status iuran, pengumuman, laporan, dan permintaan surat.
5. Mempercepat proses pembuatan surat pengantar atau surat keterangan warga.
6. Menyediakan workflow approval surat oleh RT secara lebih mudah diaudit.
7. Menyediakan dashboard monitoring untuk RT, RW, dan kelurahan.
8. Menyimpan SK pengurus dan struktur organisasi RT/RW berdasarkan periode.
9. Mendukung pelaporan warga seperti laporan keamanan, kebersihan, fasilitas umum, dan keadaan darurat.
10. Menyediakan platform yang siap dijual sebagai SaaS, lisensi tahunan, maupun on-premise untuk pemerintah daerah.

---

## 3. Target User Aplikasi

Untuk tahap awal, role aplikasi yang digunakan adalah:

- Super Admin
- Admin Kelurahan
- Admin RW
- Admin RT
- Warga

Detail target user bisnis yang dapat menggunakan WargaSatSet meliputi:

- Platform Owner atau Super Admin
- Admin Kota/Kabupaten sebagai calon stakeholder bisnis
- Admin Kecamatan sebagai calon stakeholder bisnis
- Admin Kelurahan
- Admin RW
- Admin RT
- Ketua RT
- Sekretaris RT
- Bendahara RT
- PIC Keamanan
- PIC Kebersihan
- Satpam
- Petugas Kebersihan
- Warga

Catatan penting:

- Role aktif di sistem repo saat ini hanya `SUPER_ADMIN`, `VILLAGE_ADMIN`, `RW_ADMIN`, `RT_ADMIN`, dan `CITIZEN`.
- Kota dan kecamatan tetap ada sebagai data wilayah, tetapi bukan role aplikasi aktif.
- Setiap tenant mewakili satu kelurahan/domain.
- Super Admin adalah pemilik platform dan tidak boleh dibuat melalui registrasi publik.

---

## 4. Latar Belakang Masalah

Banyak proses administrasi RT/RW dan kelurahan masih berjalan secara manual atau tersebar di banyak media.

Masalah yang umum terjadi antara lain:

1. Data warga masih dicatat di buku, spreadsheet, atau file pribadi pengurus.
2. Data keluarga, rumah, dan status domisili warga tidak selalu sinkron.
3. Sulit mengetahui warga yang sudah membayar atau belum membayar iuran.
4. Laporan kas masuk dan kas keluar tidak terdokumentasi dengan rapi.
5. Bukti pembayaran atau bukti pengeluaran sering tersebar di WhatsApp.
6. Pengurus sulit membuat laporan bulanan yang transparan.
7. SK Pengurus RT/RW dan struktur organisasi tidak terdokumentasi berdasarkan periode.
8. Data satpam, petugas kebersihan, dan honor operasional belum terkelola dengan baik.
9. Laporan warga masih dilakukan manual melalui WhatsApp dan sulit dipantau statusnya.
10. Pengumuman penting mudah tertimbun di grup chat.
11. Permintaan surat warga masih diproses manual.
12. Data warga harus diketik ulang ke dokumen surat.
13. Format surat antar RT/RW tidak konsisten.
14. Warga tidak mudah melacak status permintaan surat.
15. Proses persetujuan dan tanda tangan RT sulit diaudit.
16. Belum ada verifikasi aman untuk surat yang sudah diterbitkan.
17. Kelurahan tidak memiliki dashboard terstruktur untuk memantau kondisi RT/RW.

WargaSatSet dibuat sebagai solusi agar administrasi lingkungan dapat dipusatkan dalam satu sistem, mulai dari data warga sampai laporan, iuran, kas, pengumuman, dan surat digital.

---

## 5. Value Proposition

Nilai utama WargaSatSet adalah membantu pengurus RT/RW dan kelurahan bekerja lebih cepat, rapi, transparan, dan mudah dipantau.

Value proposition utama:

1. **Database warga digital**
   - Data warga, keluarga, rumah, RT/RW, dan status domisili tersimpan rapi.

2. **Iuran lebih transparan**
   - Pengurus dapat melihat tagihan, pembayaran, warga yang sudah bayar, dan warga yang belum bayar.

3. **Kas RT/RW lebih jelas**
   - Pemasukan, pengeluaran, saldo awal, saldo akhir, dan bukti transaksi dapat terdokumentasi.

4. **Administrasi surat lebih cepat**
   - Data warga otomatis diambil dari database sehingga tidak perlu diketik ulang.

5. **Pengumuman lebih terarah**
   - Pengumuman dapat ditargetkan ke level kelurahan, RW, atau RT.

6. **Laporan warga lebih mudah dipantau**
   - Laporan memiliki status, kategori, lokasi, foto, penanggung jawab, dan catatan penyelesaian.

7. **Struktur pengurus terdokumentasi**
   - SK pengurus, periode jabatan, anggota struktur, dan petugas operasional dapat dikelola.

8. **Kepercayaan warga meningkat**
   - Transparansi iuran, kas, dan laporan membuat pengurus lebih mudah dipercaya.

9. **Siap untuk digitalisasi kelurahan**
   - Platform dapat dipakai sebagai pilot RT/RW, skala kelurahan, hingga enterprise/on-premise pemerintah daerah.

---

## 6. Fitur Utama Aplikasi

WargaSatSet memiliki beberapa fitur utama untuk mendukung administrasi RT/RW dan kelurahan.

---

### 6.1 Dashboard

Dashboard menjadi halaman utama untuk melihat ringkasan kondisi lingkungan dan administrasi.

Informasi yang dapat ditampilkan:

- Total warga
- Total keluarga
- Total rumah
- Total iuran bulanan
- Total iuran yang sudah dibayar
- Total iuran yang belum dibayar
- Total pemasukan bulan ini
- Total pengeluaran bulan ini
- Saldo kas RT
- Laporan warga terbaru
- Pengumuman terbaru
- Permintaan surat terbaru
- Ringkasan status surat
- Ringkasan data per RT/RW

Dashboard perlu menyesuaikan role user. Contohnya, Super Admin melihat tenant, Admin Kelurahan melihat wilayah kelurahan, Admin RW melihat RW, Admin RT melihat RT, dan warga melihat data pribadi.

---

### 6.2 Manajemen Tenant dan Kelurahan

Fitur tenant digunakan untuk mendukung konsep multi-tenant.

Setiap tenant merepresentasikan satu kelurahan/domain, misalnya:

```text
Tenant  : Kelurahan Kedung Badak
Domain  : kedungbadak.wargasatset.test
Wilayah : Kedung Badak
```

Fitur tenant mencakup:

- Pembuatan tenant/kelurahan client
- Pengaturan domain tenant
- Pengaturan status tenant
- Pengaitan tenant dengan wilayah administratif
- Isolasi data per tenant
- Validasi license placeholder sebelum tenant dapat aktif

Untuk tahap repo saat ini, license masih berupa placeholder. Tenant hanya dapat diaktifkan jika memiliki license berstatus `ACTIVE`.

---

### 6.3 Manajemen Wilayah

WargaSatSet menggunakan struktur wilayah administratif:

```text
Provinsi -> Kota/Kabupaten -> Kecamatan -> Kelurahan/Desa -> RW -> RT -> Warga
```

Fitur wilayah mencakup:

- Master provinsi
- Master kota/kabupaten
- Master kecamatan
- Master kelurahan/desa
- Master RW
- Master RT
- Relasi wilayah bertingkat
- Endpoint/filter cascading berdasarkan wilayah

Walaupun kota dan kecamatan ada sebagai data referensi, role aplikasi aktif hanya dimulai dari Super Admin, Kelurahan, RW, RT, dan Warga.

---

### 6.4 Struktur Organisasi RT/RW dan SK Pengurus

Fitur ini digunakan untuk mengelola struktur kepengurusan RT/RW berdasarkan periode.

Data yang dapat dikelola:

- SK Pengurus
- Nomor SK
- Judul SK
- Penerbit SK
- Tanggal SK
- Periode mulai
- Periode selesai
- Status aktif/kedaluwarsa
- Upload file SK
- Struktur organisasi
- Anggota organisasi
- Ketua RT
- Sekretaris
- Bendahara
- PIC Keamanan
- PIC Kebersihan
- PIC Sosial
- Satpam
- Petugas Kebersihan
- Petugas operasional lain
- Honor/gaji bulanan petugas operasional

Dengan fitur ini, riwayat kepengurusan RT/RW dapat tersimpan dan ditelusuri berdasarkan periode.

---

### 6.5 Data Warga

Fitur data warga digunakan untuk mengelola profil warga dalam satu database digital.

Data warga dapat mencakup:

- Nama lengkap
- NIK
- Nomor Kartu Keluarga
- Tempat lahir
- Tanggal lahir
- Jenis kelamin
- Agama
- Status perkawinan
- Pekerjaan
- Nomor telepon
- Email
- Alamat
- Nomor rumah/blok
- Status warga: tetap, kontrak, kos, sementara
- Status verifikasi warga
- Status pindah masuk/pindah keluar
- Relasi dengan keluarga
- Relasi dengan akun user warga

Fitur ini penting karena data warga menjadi basis untuk modul lain, terutama iuran, laporan warga, dan administrasi surat.

---

### 6.6 Data Keluarga

Fitur data keluarga digunakan untuk mengelola rumah tangga berdasarkan Kartu Keluarga.

Data yang dapat dikelola:

- Nomor Kartu Keluarga
- Kepala keluarga
- Anggota keluarga
- Alamat
- Nomor rumah
- Blok/gang
- Status hunian
- Jumlah penghuni
- RT/RW terkait

Fitur ini membantu RT mengetahui struktur keluarga dalam wilayahnya dan memudahkan pembuatan tagihan iuran berbasis keluarga atau rumah tangga.

---

### 6.7 Data Rumah

Fitur data rumah digunakan untuk mencatat kondisi hunian di wilayah RT/RW.

Data rumah dapat mencakup:

- Nomor rumah
- Blok/gang
- Alamat
- Status rumah: ditempati, kosong, kontrak, kos, milik sendiri
- Nama pemilik
- Penghuni saat ini
- Jumlah penghuni
- RT/RW terkait

Fitur ini membantu pengurus mengetahui jumlah rumah, rumah kosong, rumah kontrakan, kos, dan kondisi hunian lain di lingkungan.

---

### 6.8 Iuran Warga

Fitur iuran digunakan untuk mengelola tagihan dan pembayaran iuran warga.

Jenis iuran dapat berupa:

- Iuran keamanan
- Iuran kebersihan
- Iuran kas RT/RW
- Iuran bulanan
- Iuran custom sesuai kebutuhan wilayah

Fitur utama iuran:

- Master jenis iuran
- Nominal default iuran
- Siklus tagihan: bulanan, mingguan, tahunan, sekali bayar
- Generate tagihan bulanan
- Tagihan per keluarga atau warga
- Status tagihan: belum bayar, lunas, sebagian, terlambat
- Pencatatan pembayaran
- Upload bukti pembayaran
- Riwayat pembayaran
- Monitoring warga yang sudah dan belum membayar
- Laporan iuran bulanan per RT

Fitur ini menjadi salah satu selling point utama karena berhubungan langsung dengan transparansi keuangan lingkungan.

---

### 6.9 Kas RT/RW

Fitur kas digunakan untuk mencatat pemasukan dan pengeluaran lingkungan.

Data kas dapat mencakup:

- Kategori pemasukan
- Kategori pengeluaran
- Saldo awal
- Pemasukan
- Pengeluaran
- Saldo akhir
- Tanggal transaksi
- Deskripsi transaksi
- Bukti transaksi
- User pencatat
- Wilayah RT/RW terkait

Contoh kategori pemasukan:

- Iuran warga
- Donasi
- Bantuan

Contoh kategori pengeluaran:

- Gaji satpam
- Biaya kebersihan
- Operasional RT
- Perbaikan fasilitas
- Konsumsi rapat

Fitur ini membantu bendahara membuat laporan kas bulanan secara lebih rapi dan dapat dipertanggungjawabkan.

---

### 6.10 Laporan Warga

Fitur laporan warga digunakan agar warga dapat menyampaikan laporan atau keluhan kepada pengurus.

Kategori laporan dapat berupa:

- Keamanan dan ketertiban
- Darurat
- Kebersihan dan lingkungan
- Fasilitas umum
- Lainnya

Data laporan dapat mencakup:

- Judul laporan
- Deskripsi laporan
- Kategori laporan
- Jenis laporan
- Lokasi
- Koordinat lokasi jika diperlukan
- Foto bukti
- Status laporan
- User pelapor
- User penanggung jawab
- Catatan penyelesaian

Status laporan yang disarankan:

- Diajukan
- Diproses
- Selesai
- Ditolak

Dengan fitur ini, laporan yang sebelumnya tersebar di WhatsApp dapat dipantau secara lebih terstruktur.

---

### 6.11 Pengumuman

Fitur pengumuman digunakan untuk menyampaikan informasi resmi dari kelurahan, RW, atau RT kepada warga.

Pengumuman dapat mencakup:

- Pengumuman RT
- Pengumuman RW
- Pengumuman kelurahan
- Jadwal rapat
- Hasil rapat
- Jadwal kerja bakti
- Informasi kegiatan lingkungan
- Informasi iuran
- Informasi keamanan atau kebersihan

Pengumuman dapat ditargetkan berdasarkan level:

- Kelurahan
- RW
- RT

Fitur ini membantu memastikan informasi penting tidak mudah tenggelam di grup chat.

---

### 6.12 Administrasi Surat

Fitur administrasi surat digunakan untuk memproses permintaan surat warga secara digital.

Contoh jenis surat:

- Surat Pengantar RT/RW
- Surat Domisili
- Surat Keterangan Usaha
- Surat Keterangan Tidak Mampu
- Surat Pengantar SKCK
- Surat Pindah/Datang
- Surat Kematian/Kelahiran

Konsep utama fitur surat:

- Warga memilih jenis surat.
- Warga mengisi tujuan atau keperluan surat.
- Sistem mengambil data warga terverifikasi secara otomatis.
- Sistem membuat draft surat berdasarkan template aktif.
- RT menerima notifikasi permintaan surat.
- RT meninjau data, lampiran, dan draft.
- RT dapat meminta revisi, menolak, menyetujui, atau menandatangani.
- Sistem membuat final PDF.
- Final PDF memiliki QR Code tanda tangan RT.
- Sistem menyimpan audit trail, document hash, dan token verifikasi internal.
- Warga mendapatkan link download aman yang dapat digunakan kembali selama surat masih aktif.

Status surat yang digunakan di repo saat ini:

- `SUBMITTED`
- `UNDER_REVIEW`
- `REVISION_REQUIRED`
- `APPROVED`
- `REJECTED`
- `SIGNED`
- `COMPLETED`
- `REVOKED`

Catatan bisnis penting:

- QR Code pada final PDF merepresentasikan tanda tangan/aksi persetujuan RT.
- Verifikasi validitas surat tetap dicatat di server menggunakan token dan document hash.
- Mekanisme awal ini adalah tanda persetujuan digital internal, bukan tanda tangan elektronik tersertifikasi PSrE.
- Jika dibutuhkan legalitas tanda tangan elektronik tersertifikasi, WargaSatSet perlu integrasi dengan penyedia PSrE Indonesia.

---

### 6.13 Upload File dan Dokumen Pendukung

WargaSatSet perlu mendukung upload dan download file untuk modul yang membutuhkan dokumen pendukung.

Contoh file yang didukung:

- File SK Pengurus
- Bukti pembayaran iuran
- Bukti transaksi kas
- Foto laporan warga
- Lampiran pengumuman
- Lampiran permintaan surat
- File final PDF surat
- File tanda tangan atau identitas signer RT

Untuk tahap awal, penyimpanan file dapat menggunakan local storage. Ke depan, storage dapat diganti ke S3-compatible storage seperti MinIO atau layanan cloud storage lain.

---

### 6.14 Notifikasi dan Audit Log

Notifikasi digunakan untuk memberi tahu user ketika ada aktivitas penting.

Contoh notifikasi:

- Permintaan surat baru
- Surat disetujui
- Surat ditolak
- Surat perlu revisi
- Laporan warga diproses
- Pengumuman baru
- Pembayaran tercatat

Audit log digunakan untuk mencatat perubahan penting seperti:

- Perubahan role dan akses user
- Perubahan status tenant
- Perubahan license
- Perubahan data warga
- Pembayaran iuran
- Transaksi kas
- Perubahan status laporan
- Perubahan status surat
- Aksi tanda tangan surat

Audit log penting untuk kebutuhan transparansi, troubleshooting, dan akuntabilitas.

---

## 7. Konsep Tenant, Role, dan Hak Akses

WargaSatSet disiapkan sebagai aplikasi multi-tenant.

Konsep utama:

- Satu tenant merepresentasikan satu kelurahan/domain.
- Data penting memiliki `tenantId`.
- User bekerja berdasarkan akses aktif.
- Data antar tenant harus terisolasi.
- Admin RW hanya melihat RW miliknya.
- Admin RT hanya melihat RT miliknya.
- Warga hanya melihat data dirinya sendiri.

Role utama:

1. **SUPER_ADMIN**
   - Pemilik platform.
   - Mengelola tenant, license placeholder, master wilayah, dan admin kelurahan.
   - Tidak terikat tenant.
   - Dibuat hanya melalui seed/internal CLI.

2. **VILLAGE_ADMIN**
   - Mengelola satu kelurahan/tenant.
   - Memantau RW dan RT di bawah kelurahan.
   - Mengelola admin RW/RT jika diizinkan.

3. **RW_ADMIN**
   - Mengelola satu RW.
   - Memantau RT di bawah RW.
   - Membuat pengumuman level RW.
   - Melihat laporan dan ringkasan warga area RW.

4. **RT_ADMIN**
   - Mengelola satu RT.
   - Mengelola data warga, keluarga, rumah, iuran, kas, laporan, pengumuman, surat, SK, dan petugas operasional.

5. **CITIZEN**
   - Melihat profil sendiri.
   - Melihat keluarga sendiri.
   - Melihat status iuran.
   - Mengirim laporan.
   - Melihat pengumuman.
   - Mengajukan surat.

---

## 8. Konsep Data Administrasi Warga

Secara high level, WargaSatSet mengelola administrasi warga melalui relasi data berikut:

```text
Tenant/Kelurahan
-> RW
-> RT
-> Rumah
-> Keluarga
-> Warga
```

Data warga menjadi pusat untuk banyak modul:

- Verifikasi identitas warga
- Anggota keluarga
- Tagihan iuran
- Pembayaran
- Laporan warga
- Pengajuan surat
- Struktur pengurus
- Petugas operasional

Data rumah dan keluarga membantu pengurus membedakan antara:

- Pemilik rumah
- Penghuni rumah
- Warga tetap
- Warga kontrak
- Anak kos
- Warga sementara
- Rumah kosong

Konsep ini penting agar aplikasi tidak hanya menjadi daftar warga, tetapi menjadi sistem administrasi lingkungan yang utuh.

---

## 9. Workflow Administrasi Surat

Fitur surat menjadi salah satu fitur penting karena langsung menyelesaikan proses administrasi yang sering dilakukan warga.

---

### 9.1 Alur dari Sisi Warga

1. Warga login ke aplikasi.
2. Warga memilih jenis surat yang dibutuhkan.
3. Warga mengisi alasan atau keperluan surat.
4. Sistem mengambil data warga terverifikasi dari database.
5. Sistem menggabungkan jenis surat, data warga, dan keperluan surat ke template aktif.
6. Sistem menghasilkan draft surat untuk dikonfirmasi warga.
7. Warga mengirim permintaan surat.
8. Sistem mengirim notifikasi ke RT.
9. Warga dapat melihat status permintaan.
10. Jika surat disetujui dan ditandatangani, warga mendapat link download final PDF.
11. Warga dapat menggunakan link selama surat masih aktif dan belum dicabut.

---

### 9.2 Alur dari Sisi RT

1. Ketua RT atau admin yang berwenang melengkapi profil signer.
2. RT menerima notifikasi permintaan surat baru.
3. RT meninjau data warga, jenis surat, tujuan surat, lampiran, dan draft.
4. RT dapat meminta revisi, menolak, atau menyetujui.
5. Jika disetujui, Ketua RT melakukan konfirmasi tanda tangan.
6. Sistem mencatat signer, waktu approval, waktu signing, document hash, dan versi dokumen.
7. Sistem membuat final PDF dengan QR Code tanda tangan RT.
8. Sistem menyimpan final PDF dan menyediakan link download untuk warga.

---

### 9.3 Template Surat Universal

Untuk MVP, WargaSatSet dapat menggunakan satu template surat universal untuk semua jenis surat.

Komponen template:

- Kop surat RT/RW
- Judul surat dinamis berdasarkan jenis surat
- Nomor surat
- Identitas pejabat/RT yang menandatangani
- Identitas warga
- Pernyataan administrasi
- Keperluan surat
- Tanggal penerbitan
- Informasi Ketua RT
- QR Code tanda tangan RT

Placeholder yang dapat digunakan:

```text
{{letter_type}}
{{letter_number}}
{{citizen_name}}
{{nik}}
{{family_card_number}}
{{birth_place}}
{{birth_date}}
{{address}}
{{rt_number}}
{{rw_number}}
{{village_name}}
{{request_reason}}
{{issue_date}}
{{signer_name}}
{{signer_position}}
```

Template dapat dikonfigurasi per tenant agar kop surat, redaksi, dan posisi tanda tangan dapat disesuaikan dengan kebutuhan wilayah.

---

## 10. Import, Export, dan Dokumen Pendukung

WargaSatSet perlu mendukung import dan export data untuk memudahkan migrasi data dan pelaporan.

Kebutuhan import:

- Import data warga dari Excel/CSV.
- Validasi kolom wajib.
- Validasi duplikasi NIK.
- Penempatan data ke RT aktif.
- Laporan error untuk data yang tidak valid.

Kebutuhan export:

- Export data warga.
- Export data keluarga.
- Export laporan iuran.
- Export laporan kas.
- Export laporan warga.
- Export riwayat surat.

Format export yang direkomendasikan:

- CSV/Excel untuk data tabular.
- PDF untuk laporan formal atau surat final.

Modul yang membutuhkan dokumen pendukung:

- SK Pengurus
- Iuran
- Kas
- Laporan warga
- Pengumuman
- Surat

---

## 11. Dashboard Monitoring

Dashboard harus disesuaikan berdasarkan role.

Untuk **Super Admin**, dashboard dapat menampilkan:

- Total tenant
- Tenant aktif
- Tenant nonaktif
- License aktif
- Ringkasan pengguna
- Status platform

Untuk **Admin Kelurahan**, dashboard dapat menampilkan:

- Total RW
- Total RT
- Total warga
- Total keluarga
- Total rumah
- Laporan warga per status
- Pengumuman terbaru
- Ringkasan iuran/kas jika permission aktif

Untuk **Admin RW**, dashboard dapat menampilkan:

- Total RT di bawah RW
- Total warga per RT
- Total laporan warga
- Pengumuman RW
- Ringkasan iuran/kas per RT jika permission aktif

Untuk **Admin RT**, dashboard dapat menampilkan:

- Total warga
- Total keluarga
- Total rumah
- Total tagihan bulan ini
- Total sudah bayar
- Total belum bayar
- Total pemasukan
- Total pengeluaran
- Saldo kas
- Laporan warga terbaru
- Permintaan surat terbaru

Untuk **Warga**, dashboard dapat menampilkan:

- Profil singkat
- Status keluarga
- Status iuran pribadi/keluarga
- Pengumuman terbaru
- Laporan yang dibuat
- Status permintaan surat

---

## 12. MVP Scope

MVP WargaSatSet sebaiknya diprioritaskan agar aplikasi cepat dapat didemokan, diuji di lapangan, dan dijual sebagai pilot.

---

### 12.1 Priority 1

Fitur prioritas pertama:

1. Login dan role management.
2. Tenant dan license placeholder.
3. Struktur wilayah provinsi, kota/kabupaten, kecamatan, kelurahan, RW, RT.
4. Struktur RT/RW dan SK Pengurus.
5. Data warga.
6. Data keluarga.
7. Data rumah.
8. Jenis iuran.
9. Generate tagihan iuran.
10. Pencatatan pembayaran iuran.
11. Kas masuk dan kas keluar.
12. Data petugas operasional.
13. Pengumuman.
14. Laporan warga.
15. Permintaan surat.
16. Template surat universal.
17. Review dan approval surat oleh RT.
18. Profil signer RT.
19. Final PDF surat.
20. QR Code tanda tangan RT.
21. Token download aman.
22. Riwayat status surat dan audit trail.

---

### 12.2 Priority 2

Fitur prioritas kedua:

1. Import/export data warga.
2. Export laporan iuran.
3. Export laporan kas.
4. Export laporan warga.
5. Upload/download file yang lebih lengkap.
6. Verifikasi warga.
7. Citizen self-registration.
8. Portal warga yang lebih mobile responsive.
9. Notifikasi email atau in-app.
10. Versioning template surat.
11. Penomoran surat configurable.
12. Revocation surat.
13. Advanced financial report.

---

### 12.3 Priority 3

Fitur pengembangan lanjutan:

1. Panic button.
2. Notifikasi WhatsApp.
3. Payment gateway atau QRIS.
4. Advanced analytics.
5. Integrasi dengan sistem pemerintah.
6. Multi-language support.
7. Certified electronic signature atau integrasi PSrE.
8. Mobile app native jika dibutuhkan.

---

## 13. Model Bisnis dan Paket Penjualan

WargaSatSet dapat dijual dengan beberapa model bisnis.

---

### 13.1 Model Bisnis

Model bisnis yang dapat digunakan:

1. **SaaS subscription**
   - Klien membayar bulanan atau tahunan untuk menggunakan platform cloud.

2. **Annual license**
   - Klien membayar lisensi tahunan untuk penggunaan aplikasi.

3. **On-premise license**
   - Aplikasi dipasang di server klien, cocok untuk pemerintah daerah atau instansi yang membutuhkan kontrol infrastruktur.

4. **Implementation fee**
   - Biaya awal untuk setup tenant, konfigurasi wilayah, migrasi data, dan training.

5. **Maintenance fee**
   - Biaya pemeliharaan, support, update, backup, dan monitoring.

6. **Custom development fee**
   - Biaya tambahan untuk fitur khusus sesuai kebutuhan klien.

7. **Training fee**
   - Biaya pelatihan admin kelurahan, RT/RW, dan operator.

8. **Data migration fee**
   - Biaya migrasi data dari Excel/manual ke sistem.

---

### 13.2 Paket Basic

Paket Basic cocok untuk RT/RW kecil atau pilot project.

Target:

- Satu RT
- Satu RW kecil
- Pilot kelurahan
- Perumahan kecil

Fitur:

- Data warga
- Data keluarga
- Data rumah
- Iuran dasar
- Kas dasar
- Pengumuman
- Laporan warga
- Surat sederhana
- Dashboard RT

Karakter paket:

- User terbatas.
- Jumlah RT/RW terbatas.
- Support standar.
- Cocok untuk validasi awal dan demo lapangan.

---

### 13.3 Paket Pro

Paket Pro cocok untuk kelurahan dengan banyak RW/RT.

Target:

- Kelurahan
- Beberapa RW/RT
- Organisasi RT/RW yang sudah aktif
- Perumahan menengah

Fitur:

- Semua fitur Basic
- Multi RW/RT
- Dashboard kelurahan
- Manajemen SK Pengurus
- Petugas operasional
- Import/export warga
- Laporan iuran dan kas
- Surat dengan approval RT
- Upload dokumen pendukung
- Role Admin Kelurahan, Admin RW, Admin RT, dan Warga

Karakter paket:

- Lebih cocok untuk kebutuhan operasional aktif.
- Support lebih intensif.
- Dapat dijadikan paket utama untuk penjualan ke kelurahan.

---

### 13.4 Paket Enterprise / On-Premise

Paket Enterprise cocok untuk deployment server pemerintah atau skala multi-kelurahan.

Target:

- Pemerintah Kota/Kabupaten
- Kecamatan
- Banyak kelurahan
- Instansi yang membutuhkan deployment private

Fitur:

- Semua fitur Pro
- Deployment on-premise atau private cloud
- Multi tenant lebih luas
- Custom domain
- Custom report
- Custom integrasi
- SLA support
- Training formal
- Dokumentasi deployment
- Paket maintenance tahunan

Karakter paket:

- Cocok untuk pengadaan pemerintah.
- Memiliki nilai kontrak lebih besar.
- Perlu proses discovery, implementasi, training, dan support yang lebih formal.

---

## 14. Strategi Penjualan

Strategi penjualan WargaSatSet sebaiknya dimulai dari pilot yang mudah terlihat manfaatnya.

Langkah yang disarankan:

1. Siapkan demo dashboard RT/RW.
2. Tunjukkan fitur data warga digital.
3. Tunjukkan fitur iuran dan transparansi kas.
4. Tunjukkan contoh laporan kas bulanan.
5. Tunjukkan proses permintaan surat dari warga sampai final PDF.
6. Tunjukkan pengumuman dan laporan warga.
7. Jalankan pilot pada satu RT/RW.
8. Gunakan hasil pilot untuk mendekati kelurahan.
9. Tawarkan paket Pro untuk kelurahan.
10. Tawarkan paket Enterprise/on-premise untuk pemerintah kota/kabupaten.

Key selling points:

- Iuran lebih transparan.
- Kas bulanan lebih mudah dipertanggungjawabkan.
- Data warga lebih rapi.
- Surat warga lebih cepat.
- Pengurus lebih mudah bekerja.
- Warga lebih mudah mendapat layanan.
- Kelurahan mendapat dashboard monitoring.
- Cocok untuk program digitalisasi kelurahan.

---

## 15. Rekomendasi Backend dan Tech Stack

Backend WargaSatSet pada repo ini menggunakan:

- NestJS
- TypeScript
- Prisma ORM
- MySQL
- JWT Authentication
- Jest
- Local file storage
- PDFKit
- QRCode
- Multer
- Class Validator

Struktur backend dibuat modular dengan folder utama:

```text
BE/src/modules
BE/src/shared
BE/prisma
```

Modul backend yang tersedia pada repo:

- Auth
- Users
- Tenants
- Licenses
- Regions
- Organization
- Citizens
- Households
- Houses
- Dues
- Cash Flow
- Reports
- Announcements
- Letters
- Files
- Notifications
- Audit Logs

Format response API yang digunakan:

```json
{
  "success": true,
  "message": "Success message",
  "data": {},
  "errors": null
}
```

Backend harus menjaga beberapa prinsip utama:

1. Business logic berada di service layer.
2. Query penting wajib memperhatikan `tenantId`.
3. Akses data wajib mengikuti role dan active access.
4. Upload file dikelola melalui service agar storage dapat diganti.
5. Import/export tidak diletakkan langsung di controller.
6. Perubahan penting dicatat di audit log.
7. Modul surat harus menyimpan status history, token, hash dokumen, dan final PDF.

---

## 16. Rekomendasi Frontend dan Tech Stack

Frontend WargaSatSet pada repo ini menggunakan:

- React.js
- TypeScript
- Vite
- Tailwind CSS
- React Router
- TanStack Query
- React Hook Form
- Zod
- Axios
- Lucide React

Frontend menggunakan layout dashboard dengan sidebar, navbar, halaman modular, reusable UI component, dan service API per fitur.

Struktur utama frontend:

```text
FE/src/app
FE/src/components
FE/src/features
FE/src/lib
FE/src/types
```

Halaman frontend yang tersedia pada route repo:

- Login
- Register
- Select Access
- Dashboard
- Tenant Management
- License Management
- Region Management
- SK Pengurus
- Struktur Organisasi
- Anggota Organisasi
- Petugas Operasional
- Data Warga
- Detail Warga
- Import Warga
- Verifikasi Warga
- Data Keluarga
- Data Rumah
- Jenis Iuran
- Tagihan Bulanan
- Pembayaran Iuran
- Monitoring Lunas/Belum Lunas
- Kas Masuk
- Kas Keluar
- Laporan Kas
- Laporan Warga
- Detail Laporan
- Update Status Laporan
- Pengumuman
- Jenis Surat
- Permintaan Surat
- Approval Surat
- Riwayat Surat
- Verifikasi Surat
- Verifikasi Tanda Tangan
- User Management
- Role dan Access
- Profile
- Settings

Karakter UI yang disarankan:

- Clean
- Modern
- Formal
- Mudah dipakai warga dan pengurus
- Responsif di desktop, tablet, dan mobile
- Menggunakan label Bahasa Indonesia
- Fokus pada dashboard operasional, bukan landing page

---

## 17. Deployment

WargaSatSet dapat dijalankan sebagai dua aplikasi terpisah:

```text
BE/  Backend API
FE/  Frontend Web App
```

Backend berjalan di:

```text
http://localhost:3000/api
```

Frontend berjalan di:

```text
http://localhost:5173
```

Deployment yang direkomendasikan:

1. **SaaS/cloud**
   - Cocok untuk paket Basic dan Pro.
   - Tenant dipisahkan secara data menggunakan `tenantId`.
   - Pengguna mengakses domain/subdomain masing-masing.

2. **On-premise/private cloud**
   - Cocok untuk pemerintah daerah atau klien enterprise.
   - Backend, frontend, database, storage, dan reverse proxy dijalankan di server klien.

3. **Docker deployment**
   - Direkomendasikan agar setup lebih konsisten.
   - Source code tidak perlu diberikan langsung ke klien.
   - Klien dapat menerima Docker image, compose file, environment example, migration, seed, dan deployment guide.

Paket deployment dapat berisi:

```text
- Docker image backend
- Docker image frontend
- Docker compose file
- Environment variable example
- Database migration
- Seed data awal
- Deployment guide
- User manual singkat
```

---

## 18. Proposal Structure

Untuk menawarkan WargaSatSet ke kelurahan atau pemerintah daerah, proposal dapat menggunakan struktur berikut:

1. Cover proposal.
2. Executive summary.
3. Latar belakang masalah.
4. Solusi yang ditawarkan.
5. Overview WargaSatSet.
6. Fitur utama.
7. Manfaat untuk kelurahan.
8. Manfaat untuk RT/RW.
9. Manfaat untuk warga.
10. Scope implementasi.
11. Timeline implementasi.
12. Paket dan harga.
13. Maintenance dan support.
14. Catatan legal dan lisensi.
15. Penutup.

---

## 19. Timeline Implementasi

Tahapan implementasi yang disarankan:

1. **Discovery dan setup**
   - Konfirmasi kebutuhan klien, wilayah, role, dan data awal.

2. **Data preparation**
   - Persiapan data warga, keluarga, rumah, RT/RW, dan pengurus.

3. **Deployment**
   - Setup backend, frontend, database, domain, storage, dan environment.

4. **Training**
   - Pelatihan Super Admin/Admin Kelurahan/Admin RT/RW/operator.

5. **Pilot**
   - Uji coba pada satu RT/RW atau satu kelurahan kecil.

6. **Go-live**
   - Penggunaan resmi oleh pengurus dan warga.

7. **Support dan maintenance**
   - Monitoring bug, perbaikan data, pendampingan, dan pengembangan lanjutan.

---

## 20. Risiko dan Mitigasi

Beberapa risiko bisnis dan implementasi:

1. **Adopsi digital rendah**
   - Mitigasi: buat UI sederhana, training singkat, dan mulai dari fitur paling terasa manfaatnya.

2. **Resistensi dari pengurus RT/RW**
   - Mitigasi: tunjukkan manfaat langsung seperti iuran, kas, dan surat.

3. **Data awal tidak rapi**
   - Mitigasi: sediakan template import dan proses validasi data.

4. **Kekhawatiran privasi data warga**
   - Mitigasi: gunakan role access, tenant isolation, audit log, dan kebijakan akses data yang jelas.

5. **Proses pengadaan pemerintah panjang**
   - Mitigasi: mulai dari pilot kecil, lalu naik ke paket kelurahan/enterprise.

6. **Keterbatasan infrastruktur**
   - Mitigasi: sediakan opsi SaaS/cloud dan opsi on-premise.

7. **Kebutuhan custom antar wilayah**
   - Mitigasi: buat konfigurasi tenant, template surat, jenis iuran, kategori kas, dan kategori laporan fleksibel.

8. **Tanda tangan digital disalahpahami sebagai legal certified signature**
   - Mitigasi: jelaskan bahwa MVP menggunakan approval digital internal. Untuk legalitas tersertifikasi, perlu integrasi PSrE.

---

## 21. Catatan yang Masih Perlu Dikonfirmasi

Beberapa hal berikut masih perlu dikonfirmasi sebelum finalisasi produk dan proposal:

1. Apakah target awal adalah RT/RW pilot, kelurahan, atau langsung pemerintah kota/kabupaten.
2. Apakah deployment awal menggunakan SaaS/cloud atau on-premise.
3. Apakah data warga awal sudah tersedia dalam format Excel/CSV.
4. Format laporan kas dan iuran yang diinginkan pengurus.
5. Format surat yang biasa digunakan masing-masing RT/RW.
6. Apakah nomor surat perlu mengikuti format tertentu per wilayah.
7. Apakah pembayaran iuran cukup dicatat manual atau perlu integrasi payment gateway/QRIS.
8. Apakah warga wajib memiliki akun sendiri sejak MVP atau cukup admin RT yang mengelola.
9. Apakah pengumuman perlu notifikasi WhatsApp.
10. Apakah tanda tangan surat cukup internal approval atau harus integrasi PSrE.
11. Batasan penyimpanan file dan jenis file yang diizinkan.
12. Kebutuhan laporan untuk kelurahan, kecamatan, dan kota/kabupaten.
13. Kebijakan retensi data warga yang pindah keluar atau tidak aktif.
14. Mekanisme support dan maintenance setelah go-live.

---

## 22. Catatan Lanjutan

Dokumen ini masih berupa draft kebutuhan awal aplikasi WargaSatSet.

Setelah kebutuhan utama dikonfirmasi, dokumen ini dapat dikembangkan menjadi dokumen lanjutan seperti:

1. Business Proposal
2. Product Requirement Document
3. Backend Technical Specification
4. Frontend Technical Specification
5. Database Design
6. API Contract
7. UI/UX Wireframe
8. Test Scenario
9. Deployment Guide
10. Sales Deck
11. User Manual

