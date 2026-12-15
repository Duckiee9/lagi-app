# LAGI. — Sustainable Re-commerce Marketplace

LAGI. adalah marketplace berbasis web untuk penjualan dan pemberian barang bekas layak pakai dalam kategori fesyen, elektronik, lifestyle, dan buku. Aplikasi ini dikembangkan sebagai proyek akhir mata kuliah **DGT1.62.7009 Pengembangan Web**, Program Studi Bisnis Digital, Fakultas Ekonomi dan Bisnis, Universitas Negeri Padang.

- **Dosen pengampu:** Randi Proska Sandra, S.Pd, M.Sc.
- **Kelas:** Rabu (202613670046)
- **Kelompok:** E
- **Tahun:** 2026

## 1. Masalah, target pengguna, dan solusi

Informasi kondisi barang bekas sering kali tidak seragam sehingga pembeli sulit membandingkan kualitas dan harga. Barang yang masih layak pakai juga membutuhkan jalur penyaluran kepada pengguna lain. LAGI. menyediakan informasi kondisi yang terstruktur, alur pesanan yang tercatat, program pemberian barang gratis, dan visualisasi estimasi dampak penggunaan kembali barang.

Target pengguna adalah mahasiswa dan masyarakat umum yang mencari barang terjangkau, individu dan toko kecil yang ingin menjual atau memberikan barang layak pakai, serta admin yang mengelola verifikasi toko. Lingkungan kampus menjadi target awal pengembangan, bukan hasil validasi pasar.

| Pilar | Implementasi dan arah pengembangan |
| --- | --- |
| Teknologi | Vue 3, REST API Express, PostgreSQL, autentikasi JWT, pembatasan akses, Honest Condition Card, dan pencatatan transaksi. |
| Bisnis | Proposisi nilai berupa transparansi kondisi barang dan kemudahan transaksi. Biaya layanan 5% merupakan rencana model pendapatan; ilustrasi transaksi Rp200.000 menghasilkan Rp10.000. Dengan asumsi biaya tetap Rp200.000 per bulan, diperlukan 20 transaksi untuk menutup biaya tetap sebelum biaya variabel. Biaya layanan belum dipungut oleh aplikasi. |
| Sosial | Give It Forward untuk pemberian barang gratis serta Impact Dashboard untuk jumlah barang yang digunakan kembali, penghematan pembeli, dan estimasi dampak lingkungan. Data demonstrasi dan estimasi bukan bukti dampak sosial aktual. |

## 2. Tautan dan versi

| Item | Keterangan |
| --- | --- |
| Aplikasi daring | [lagi-app-production.up.railway.app](https://lagi-app-production.up.railway.app) |
| Repositori | [Duckiee9/lagi-app](https://github.com/Duckiee9/lagi-app) |
| Versi aplikasi | 1.0.0 |
| Commit aplikasi yang diuji | [`a7839c34782258d520c9f466eb42aef7eca21122`](https://github.com/Duckiee9/lagi-app/commit/a7839c34782258d520c9f466eb42aef7eca21122) |
| Tanggal pengujian regresi | 15 Desember 2026 |
| Versi berkas submission | Commit HEAD dari arsip kode yang dikumpulkan. SHA diperoleh dengan `git rev-parse HEAD`; commit dokumentasi setelah pengujian tidak mengubah hasil uji aplikasi apabila kode aplikasi tidak berubah. |

Frontend dan backend dipublikasikan melalui Railway dengan PostgreSQL pada Neon sesuai konfigurasi tim. Versi deployment perlu dicocokkan dengan commit rilis pada Railway. Kredensial akun evaluasi pengajar disampaikan melalui laporan yang dikumpulkan secara privat, bukan melalui README publik.

## 3. Tim pengembang

| Nama | NIM | Username GitHub | Pembagian tugas |
| --- | --- | --- | --- |
| Arifin Ilham | 23367061 | [Duckiee9](https://github.com/Duckiee9) | Project Lead & Full-Stack Developer — arsitektur, integrasi frontend/backend, autentikasi, deployment, koordinasi tim. |
| Halnofikri Adreal | 23367026 | [halnofikriadreal-ctrl](https://github.com/halnofikriadreal-ctrl) | Backend & Database Engineer — skema PostgreSQL, REST API, transaksi, migrasi, dan integritas data. |
| Putri Imanuela | 23367041 | [imanuela-art](https://github.com/imanuela-art) | Frontend & UI/UX Designer — antarmuka, profil tim, navigasi, katalog responsif, validasi formulir, penyempurnaan visual Impact Dashboard, dan perbaikan saat pengujian regresi. |
| Rahadadul Aisy | 23367043 | [aiisyra](https://github.com/aiisyra) | Product & Data Visualization — konsep produk, Give It Forward, faktor dampak, dan visualisasi data. |
| Atqiya Hanina Rahmah | 23367007 | [atqiyahanina](https://github.com/atqiyahanina) | Quality Assurance & Documentation — pengujian alur, dokumentasi API, ERD, dan pemeriksaan bahasa. |

Pembagian di atas adalah pembagian tugas tim. Bukti kontribusi aktual dapat ditelusuri melalui [riwayat commit](https://github.com/Duckiee9/lagi-app/commits/main/) dan laporan akhir. Profil anggota tersedia pada halaman `/tim`.

## 4. Fitur utama berdasarkan peran

### Tamu

- Menjelajahi barang berbayar (`/jelajah`) dan barang gratis (`/gratis`), mencari barang, memfilter kategori dan kondisi, serta melihat detail Honest Condition Card.
- Melihat Impact Dashboard platform (`/dampak`) dan profil tim (`/tim`).
- Mendaftar sebagai pembeli atau penjual dan masuk ke akun.

### Pembeli

- Memesan barang berbayar dengan harga yang dicatat ketika pesanan dibuat.
- Mengajukan permintaan barang gratis melalui Give It Forward beserta alasan dan memantau status permintaan.
- Membatalkan pesanan sebelum status siap sesuai aturan sistem, menyelesaikan pesanan, dan menilai kesesuaian barang dengan Honest Condition Card.
- Melihat riwayat pesanan serta dashboard pribadi.

### Penjual

- Mengelola profil toko dan mengikuti proses verifikasi oleh admin.
- Setelah memenuhi ketentuan akses, menambah, memperbarui, dan menghapus barang serta mengisi atribut kondisi, catatan dan cacat barang.
- Mengonfirmasi, menolak, menandai siap atau membatalkan pesanan sesuai status yang diizinkan.
- Memilih penerima barang gratis dan melihat dashboard toko serta skor kesesuaian.

### Admin

- Meninjau dan memfilter toko menurut status verifikasi melalui `/admin`.
- Menyetujui atau menolak toko; penolakan membutuhkan alasan minimal lima karakter.
- Melihat ringkasan jumlah toko per status.

### Fitur pembeda

- **Honest Condition Card:** atribut kondisi sesuai kategori, catatan cacat, grade kondisi dan penilaian kesesuaian dari pembeli. Skor kesesuaian bukan sertifikasi mutu atau jaminan kejujuran.
- **Give It Forward:** pemberian barang gratis melalui pengajuan, pemilihan penerima, dan pencatatan pesanan bernilai nol.
- **Impact Dashboard:** ringkasan transaksi selesai, grafik batang bertumpuk dan donat dengan efek kedalaman 3D berbasis SVG/CSS, animasi ringan, dan data dinamis dari API. Tidak menggunakan mesin rendering 3D.
- **Antarmuka:** desain responsif, navigasi mobile, pesan kegagalan pemuatan data, pemuatan ulang, dan validasi formulir sisi klien sebagai pelengkap validasi server.

## 5. Teknologi dan arsitektur

| Lapisan | Teknologi |
| --- | --- |
| Frontend | Vue 3, Vue Router, Vite, HTML, CSS, JavaScript, Lenis, Motion |
| Backend | Node.js, Express, Helmet, express-rate-limit |
| Basis data | PostgreSQL 14+ dan pg; Neon pada produksi |
| Autentikasi | bcryptjs dan JWT HS256; token akses 15 menit, pencabutan dengan `versi_token` |
| Deployment | Railway dan Neon |
| Pengendalian versi | Git dan GitHub |

Alur sistem: `Browser → Vue → REST API Express → controllers → services → repositories → PostgreSQL`. Pada pengembangan lokal, Vite meneruskan `/api` ke backend port 3000. Pada produksi, Express melayani hasil build Vue dan API pada satu aplikasi. Query berparameter, constraint, transaksi SQL, penguncian baris `FOR UPDATE` dan indeks unik parsial digunakan untuk mendukung konsistensi transaksi. Hak akses dan kepemilikan data diperiksa di sisi server sesuai implementasi masing-masing endpoint.

## 6. Struktur repositori

```text
lagi-app/
├── server.js              # Titik masuk server Express
├── src/                   # Backend: config, db, lib, middleware,
│                          # routes, controllers, services, repositories
├── frontend/              # Aplikasi Vue 3 + Vite
│   ├── src/               # Views, components, router, lib, assets
│   ├── public/            # Favicon dan foto profil tim
│   ├── package.json
│   └── package-lock.json
├── database/              # Skema, seed, query, uji integritas, migrasi
├── docs/                  # Dokumentasi API, dampak, dan pengujian awal
├── scripts/               # Utilitas database, akun demo, admin, uji API
├── test/                  # Unit test Node.js
├── public/                # Halaman uji API /uji
├── .env.example           # Template konfigurasi tanpa rahasia asli
├── .gitignore
├── package.json
├── package-lock.json
└── README.md
```

Kode backend berada di `src/` pada akar repositori, bukan di folder `backend/`.

## 7. Instalasi dan konfigurasi lokal

### Prasyarat

- Node.js 22.18.0 atau lebih baru dalam seri 22, atau Node.js 24.12.0 ke atas, sesuai `engines` pada `frontend/package.json`. Node.js 22.23.2 digunakan dalam pengujian pengguna.
- npm, Git (opsional jika menggunakan ZIP), dan PostgreSQL 14 atau lebih baru.
- PostgreSQL aktif, dengan akun dan kata sandi yang benar; `psql`/`createdb` tersedia di PATH atau gunakan Query Tool pgAdmin.

### 7.1 Unduh kode

```bash
git clone https://github.com/Duckiee9/lagi-app.git
cd lagi-app
```

Jika menggunakan ZIP, ekstrak dan buka terminal pada folder yang berisi `server.js` dan `package.json`.

### 7.2 Siapkan database lokal baru

Jalankan pada terminal dengan PostgreSQL aktif. Masukkan kata sandi PostgreSQL saat diminta.

```bash
createdb -U postgres -h localhost lagi
psql -U postgres -h localhost -d lagi -v ON_ERROR_STOP=1 -f database/01_schema.sql
psql -U postgres -h localhost -d lagi -v ON_ERROR_STOP=1 -f database/02_seed.sql
```

Ganti `postgres` jika akun database lokal berbeda. Alternatif: buat database `lagi` melalui pgAdmin dan jalankan kedua berkas SQL secara berurutan di Query Tool database tersebut. Seed berisi data contoh, bukan data transaksi riil. Seed disarankan untuk demo dan uji API.

**Peringatan:** `01_schema.sql` memuat `DROP TABLE`. Jalankan hanya pada database lokal baru atau database uji yang boleh direset. Jangan menjalankannya pada database produksi. Untuk database versi lama yang sudah berisi data, periksa kebutuhan migrasi `05_migrasi_admin.sql` dan `06_migrasi_dampak.sql`; database baru dari skema terbaru tidak membutuhkan migrasi ulang. Cadangkan data sebelum migrasi.

### 7.3 Buat `.env`

Windows PowerShell:

```powershell
Copy-Item .env.example .env
```

Linux/macOS:

```bash
cp .env.example .env
```

Edit `.env` dengan editor teks. Contoh struktur (semua nilai rahasia harus diisi sendiri):

```dotenv
PORT=3000
NODE_ENV=development
DATABASE_URL=postgres://postgres:PASSWORD_LOKAL@localhost:5432/lagi
DB_SSL=false
JWT_SECRET=
CORS_ORIGIN=http://127.0.0.1:5173,http://localhost:5173
DEMO_PASSWORD=
```

| Variabel | Keterangan |
| --- | --- |
| `PORT` | Port backend, default 3000. |
| `NODE_ENV` | `development` untuk lokal; `production` untuk produksi. |
| `DATABASE_URL` | URL koneksi PostgreSQL dengan username, password, host, port, dan database yang benar. Karakter khusus pada kredensial harus di-encode untuk URL. |
| `DB_SSL` | `true` jika database membutuhkan SSL, misalnya Neon; `false` untuk PostgreSQL lokal tanpa SSL. |
| `JWT_SECRET` | Kunci acak 64 karakter heksadesimal. |
| `CORS_ORIGIN` | Daftar origin yang diizinkan, dipisahkan koma. Kosong untuk same-origin. |
| `DEMO_PASSWORD` | Kata sandi akun seed lokal; minimal enam karakter. Gunakan kata sandi uji yang kuat. Bukan password PostgreSQL. |

Buat JWT secret secara lokal:

```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

Salin hasilnya ke `JWT_SECRET`. Jangan memasukkan `.env`, kredensial basis data, kunci JWT atau kata sandi akun evaluasi asli ke GitHub maupun ZIP submission.

### 7.4 Instal dependensi dan jalankan backend

Pada folder akar proyek:

```bash
npm ci
npm run db:cek
npm run db:sandi-demo
npm start
```

`db:sandi-demo` mengatur ulang kata sandi **seluruh akun pengguna** pada database yang terhubung dan mencabut sesi lama. Jalankan hanya pada database seed lokal khusus pengujian, bukan pada produksi atau database bersama. Jika tidak menggunakan seed, lewati perintah tersebut.

Backend berjalan di `http://localhost:3000`. Biarkan terminal ini tetap aktif.

### 7.5 Jalankan frontend

Buka terminal kedua pada folder akar proyek:

```bash
cd frontend
npm ci
npm run dev
```

Buka `http://127.0.0.1:5173`. Proxy Vite menggunakan `http://127.0.0.1:3000`. Kedua proses harus aktif. Tidak perlu mengarahkan proxy ke API produksi untuk instalasi normal.

### 7.6 Akun demo lokal

Jika seed telah dimuat dan kata sandi demo telah diatur pada database lokal, gunakan:

| Peran | Email contoh |
| --- | --- |
| Pembeli | `sari@lagi.test` |
| Penjual | `toko@lagi.test` |
| Admin | `admin@lagi.test` |

Kata sandi lokal adalah nilai `DEMO_PASSWORD` yang ditentukan sendiri. Ini bukan kredensial evaluasi produksi. Admin juga dapat dibuat melalui `npm run admin:buat -- email@contoh.test "Nama Admin"` setelah variabel lingkungan proses `ADMIN_PASSWORD` diisi secara privat. Utilitas `npm run toko:verifikasi -- email@penjual.test` tersedia untuk kebutuhan pengembangan lokal.

### 7.7 Build produksi lokal

Hentikan server Vite jika tidak lagi diperlukan. Dari akar proyek:

```bash
cd frontend
npm run build
cd ..
npm start
```

Akses `http://localhost:3000`; Express melayani `frontend/dist`. Untuk produksi sebenarnya, atur `NODE_ENV=production` dan variabel rahasia pada layanan hosting. Build frontend perlu dilakukan sebelum server produksi melayani aplikasi. Jangan menyertakan folder `dist` hasil build lokal dalam ZIP kode sumber.

### 7.8 Pemecahan masalah

| Kendala | Tindakan |
| --- | --- |
| `Cannot find package 'express'` | Jalankan `npm ci` di akar proyek, bukan di `frontend/`. |
| `Missing script: db:cek` | Jalankan perintah pada akar proyek. |
| `password authentication failed` atau SCRAM | Pastikan `DATABASE_URL` memakai password PostgreSQL lokal yang benar, bukan `DEMO_PASSWORD`. |
| `ECONNREFUSED 127.0.0.1:3000` | Pastikan backend aktif dan port sesuai proxy. |
| Data demo kosong | Pastikan seed dimuat pada database lokal yang sama dengan `.env`. |

## 8. Skema database dan dokumentasi

| Berkas | Fungsi |
| --- | --- |
| `database/01_schema.sql` | Skema tabel, relasi, constraint, indeks, dan view. |
| `database/02_seed.sql` | Data awal demonstrasi. |
| `database/03_queries.sql` | Contoh query. |
| `database/04_integrity_tests.sql` | Skenario integritas SQL dalam transaksi yang diakhiri rollback. |
| `database/05_migrasi_admin.sql` | Migrasi admin/verifikasi toko untuk database lama. |
| `database/06_migrasi_dampak.sql` | Migrasi faktor dampak berbasis sumber untuk database lama. |
| [docs/API.md](docs/API.md) | Kontrak dan dokumentasi endpoint REST API. |
| [docs/DAMPAK.md](docs/DAMPAK.md) | Faktor, sumber, asumsi, dan rumus estimasi dampak. |
| [docs/HASIL_PENGUJIAN.md](docs/HASIL_PENGUJIAN.md) | Dokumentasi pengujian terdahulu; bukan hasil regresi terakhir. |

Entitas utama: `pengguna`, `toko`, `jenis_barang`, `barang`, `cacat_barang`, `pesanan`, `permintaan_gratis`, dan `riwayat_pesanan`. ERD dan penjelasan relasi tersedia pada laporan akhir.

## 9. Pengujian

Jalankan unit test dari akar proyek:

```bash
npm run uji
```

Build frontend:

```bash
cd frontend
npm run build
cd ..
```

Pada database uji lokal dengan seed, jalankan pengujian integritas SQL:

```bash
psql -U postgres -h localhost -d lagi -v ON_ERROR_STOP=1 -f database/04_integrity_tests.sql
```

Untuk smoke test API, pastikan backend lokal sedang berjalan dan `DEMO_PASSWORD` tersedia dalam lingkungan proses. Dengan Node.js yang mendukung `--env-file`, perintah berikut memuat `.env` lokal:

```bash
node --env-file=.env scripts/uji-api.js http://localhost:3000
```

Alternatif: set `DEMO_PASSWORD` pada environment terminal secara privat, lalu jalankan `npm run uji:api -- http://localhost:3000`. Jangan menjalankan pengujian login/logout terhadap akun evaluasi produksi tanpa koordinasi karena logout mencabut token pengguna. Pengujian API tanpa kata sandi melewatkan skenario autentikasi tertentu.

### Hasil regresi 15 Desember 2026

| Pemeriksaan | Hasil dan bukti |
| --- | --- |
| Unit test backend (lingkungan pengembang) | 20/20 lulus, 0 gagal; 1.117,93 ms. |
| Production build frontend (lingkungan pengembang) | Berhasil; 366 modul, 3,07 detik. |
| Regresi terhadap dua kegagalan unit test | Dukungan beberapa peran dan validasi nomor telepon diperbaiki; hasil berubah dari 18/20 menjadi 20/20. |
| Pemeriksaan independen terhadap arsip final | 17/17 pengujian validator lulus; pengujian middleware dan build independen terhambat akses dependency npm. |
| Audit source code | Perbaikan beranda, katalog, formulir, profil tim, dan dashboard teridentifikasi; masih ada temuan terbuka. |
| Database lokal | Belum terverifikasi pada pengujian final karena kendala autentikasi PostgreSQL. |
| Integrasi API, integritas SQL, dan E2E final | Belum terverifikasi secara menyeluruh dalam audit final; tidak dinyatakan lulus. |

Hasil awal 17/17 unit test dan build 356 modul merupakan baseline, bukan hasil versi final. Hasil 20/20 tidak membuktikan seluruh alur bisnis telah lulus pengujian end-to-end. Rincian skenario, temuan, dan batasan dicantumkan pada laporan hasil pengujian final dan laporan akhir kelompok.

## 10. Dampak lingkungan dan ekonomi

Satu pesanan selesai dihitung satu kali. Indikator meliputi jumlah barang yang digunakan kembali, jumlah pemberian gratis, penghematan pembeli, estimasi berat limbah yang dihindari, estimasi emisi CO₂e yang dihindari, dan nilai barang yang diselamatkan.

Rumus estimasi emisi: `jejak karbon barang baru × 64,6%`. Tingkat penggantian 64,6% berasal dari WRAP (2025) untuk penjualan kembali pakaian antarindividu dan dipakai sebagai asumsi lintas kategori, bukan hasil pengukuran pengguna LAGI. Faktor emisi per jenis barang telah disimpan dalam basis data; jenis tanpa sumber tidak menyumbang estimasi emisi. Berat barang masih berupa asumsi. Penghematan pembeli dihitung dari selisih harga baru dan harga yang dibayar sesuai data transaksi. Rincian dan keterbatasan terdapat pada [docs/DAMPAK.md](docs/DAMPAK.md).

Data contoh, proyeksi bisnis, dan estimasi dampak tidak diklaim sebagai pendapatan atau dampak yang sudah terealisasi.

## 11. Batasan dan pengembangan lanjutan

- Belum ada payment gateway, integrasi kurir, atau chat; pembayaran disimulasikan melalui status pesanan.
- Penyimpanan foto menggunakan BYTEA dengan batas ukuran 2 MiB per foto; object storage dapat dipertimbangkan untuk skala lebih besar.
- JWT disimpan di sisi klien dengan masa berlaku 15 menit tanpa refresh token; penguatan pengelolaan sesi merupakan pekerjaan lanjutan.
- Audit akhir masih menemukan kebutuhan penyelarasan validasi nomor telepon frontend/backend, pemeriksaan otorisasi endpoint akun, kebijakan cache foto draf, dan penanganan pembatalan Give It Forward. Temuan audit kode tidak otomatis berarti telah terjadi eksploitasi.
- Pengujian integrasi, SQL, E2E, responsivitas menyeluruh, dan verifikasi deployment perlu bukti eksekusi yang sesuai versi rilis.

## 12. Transparansi penggunaan AI

| Alat AI | Ruang lingkup bantuan | Metode verifikasi |
| --- | --- | --- |
| Claude (Anthropic) | Bantuan perancangan struktur proyek, kode frontend/backend, SQL, pengujian, dan dokumentasi sebagaimana dicatat pada README awal. | Review kode, pemeriksaan alur, unit test, build, dan pengujian browser yang telah dilakukan. |
| ChatGPT (OpenAI) | Panduan Git, pembaruan profil tim, penyempurnaan navigasi, katalog, formulir, debugging middleware dan validasi telepon, visualisasi Impact Dashboard, pembuatan aset gambar, audit regresi, serta penyusunan dokumentasi. | Pemeriksaan diff dan commit, hasil unit test 20/20, build 366 modul, pemeriksaan arsip final dan audit kode; hasil yang belum diuji dicatat sebagai keterbatasan. |

AI digunakan sebagai alat bantu, bukan pengganti penguasaan materi. Anggota tim bertanggung jawab memahami, memeriksa, dan mempertanggungjawabkan kode, rumus serta dokumentasi yang dikumpulkan. Verifikasi dilakukan sesuai bukti yang tersedia; tidak diklaim bahwa semua keluaran AI telah diuji secara menyeluruh. Rahasia dan data sensitif tidak boleh dibagikan melalui repositori publik atau platform AI.

## 13. Lisensi dan atribusi

Kode LAGI. disusun untuk proyek akademik. Arsip yang diperiksa belum memiliki berkas LICENSE proyek; karena itu tidak ada klaim bahwa seluruh kode proyek berlisensi MIT. Lisensi distribusi proyek harus ditetapkan oleh tim apabila akan didistribusikan lebih lanjut.

### Pustaka pihak ketiga

Berdasarkan metadata lisensi pada `package-lock.json` dan `frontend/package-lock.json` versi yang diuji, pustaka utama berikut tercatat berlisensi MIT:

| Pustaka | Versi terkunci | Lisensi | Sumber |
| --- | --- | --- | --- |
| Vue | 3.5.43 | MIT | https://github.com/vuejs/core |
| Vue Router | 4.6.4 | MIT | https://github.com/vuejs/router |
| Vite | 8.3.3 | MIT | https://github.com/vitejs/vite |
| @vitejs/plugin-vue | 6.0.9 | MIT | https://github.com/vitejs/vite-plugin-vue |
| Lenis | 1.3.30 | MIT | https://github.com/darkroomengineering/lenis |
| Motion | 12.43.0 | MIT | https://github.com/motiondivision/motion |
| Express | 4.22.3 | MIT | https://github.com/expressjs/express |
| pg | 8.23.1 | MIT | https://github.com/brianc/node-postgres |
| bcryptjs | 2.4.3 | MIT | https://github.com/dcodeIO/bcrypt.js |
| jsonwebtoken | 9.0.3 | MIT | https://github.com/auth0/node-jsonwebtoken |
| Helmet | 8.3.1 | MIT | https://github.com/helmetjs/helmet |
| express-rate-limit | 7.5.1 | MIT | https://github.com/express-rate-limit/express-rate-limit |

Lisensi dependency transitif mengikuti paket masing-masing. Pertahankan pemberitahuan hak cipta dan berkas lisensi dari distribusi asli paket sesuai ketentuannya. Tabel ini bukan audit lisensi seluruh dependency transitif.

### Aset visual, font, dan data

| Aset | Sumber / status atribusi |
| --- | --- |
| Poppins, Courgette, JetBrains Mono | Google Fonts, sebagaimana dimuat pada `frontend/index.html`; rujukan font dan lisensi di https://fonts.google.com/specimen/Poppins, https://fonts.google.com/specimen/Courgette, dan https://fonts.google.com/specimen/JetBrains+Mono. Font tersebut didistribusikan dengan SIL Open Font License 1.1. |
| Keranjang, tas, hadiah, dan daun | Empat aset WebP pada `frontend/src/assets/impact/`, dihasilkan dengan bantuan AI ChatGPT/OpenAI untuk proyek LAGI.; bukan foto produk dari situs stok. |
| Foto anggota tim | `frontend/public/tim/`; disediakan untuk profil anggota. Status kepemilikan/izin penggunaan masing-masing perlu dikonfirmasi oleh tim; tidak diklaim sebagai aset berlisensi bebas. |
| Ikon SVG dan favicon | Tersimpan dalam `frontend/src/components/Ikon.vue` dan `frontend/public/favicon.svg`. Sumber eksternal tidak tercatat pada arsip; atribusi dan izin perlu dikonfirmasi bila berasal dari pihak ketiga. |
| Foodily (Envato) | Dicatat pada README awal sebagai inspirasi tata letak; bukan klaim lisensi atau izin penggunaan aset template. |
| Foto produk/galeri | Sumber dan lisensi individual belum terdokumentasi dalam arsip; tim perlu memastikan hak penggunaan untuk setiap gambar yang tampil, termasuk gambar pada basis data produksi. |
| Faktor dampak lingkungan | Publikasi WRAP, Apple, MIT dan MDPI; rincian rujukan serta asumsi pada [docs/DAMPAK.md](docs/DAMPAK.md) dan daftar pustaka laporan. |

Aset yang sumber dan izinnya belum jelas harus dikonfirmasi, diatribusikan sesuai ketentuan, atau diganti dengan aset yang memiliki izin sebelum distribusi final. Tidak ada klaim lisensi yang dibuat tanpa bukti.

## 14. Pengemasan submission

Gunakan versi repositori yang telah disinkronkan dan di-commit. Cek bahwa arsip berisi frontend, backend, `package.json`, lockfile, `.env.example`, `README.md`, dan script database. Jangan memasukkan `.env`, `node_modules/`, `.git/`, folder cache, log, maupun hasil build sementara.

Contoh perintah dari akar repositori setelah seluruh perubahan disetujui dan di-commit:

```bash
git status -sb
git rev-parse HEAD
git archive --format=zip --output=../PW_202613670046_KelompokE_LAGI_Kode.zip HEAD
```

Pastikan tidak ada berkas rahasia atau hasil build yang pernah terlacak Git sebelum membuat arsip. Catat SHA submission di laporan akhir; kode aplikasi yang berubah setelah pengujian harus diuji kembali. Pastikan tautan live, akun evaluasi, dan dokumentasi dapat digunakan selama masa penilaian.
