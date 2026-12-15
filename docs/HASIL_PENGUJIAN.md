# Laporan Hasil Pengujian Website LAGI.

- **Tanggal Pengujian:** 15 Desember 2026
- **Target:** Aplikasi web LAGI. (Express + PostgreSQL di backend, Vue 3 + Vite di frontend)
- **Metode Pengujian:**
  1. Eksekusi unit test, pemeriksaan koneksi database, dan build produksi frontend.
  2. Pengujian black-box langsung di browser pada `http://localhost:3000` (viewport desktop 1280×800 dan mobile 375×812).
  3. Audit kode backend (`src/`), database (`database/`), halaman uji (`public/`), dan frontend (`frontend/src/`).

---

## 1. Ringkasan Eksekusi Otomatis & Build

| Pengujian / Perintah | Hasil | Catatan |
|---|---|---|
| `npm run uji` (`node --test test/*.test.js`) | **Lulus (17/17)** | Hanya mencakup validator `src/lib/foto.js`, `src/lib/input.js`, dan `src/lib/kondisi.js`. |
| `cd frontend && npm run build` | **Sukses** | 356 modul ter-build ke `frontend/dist`. |
| `npm run db:cek` (`scripts/cek-db.js`) | **Gagal** | `password authentication failed for user "postgres"`. |
| Pengujian live (`http://localhost:3000`) | **Ditemukan kekurangan** | Tidak ada uncaught console error, namun endpoint berbasis DB mengembalikan `HTTP 500` dan ditemukan beberapa bug UI/UX, validasi, serta aksesibilitas. |

---

## 2. Temuan Kritis: Penanganan Error API & Konfigurasi Database

### 2.1 Autentikasi Database Gagal di Lingkungan Lokal
- **Lokasi:** `.env`, `scripts/cek-db.js`
- **Detail:** Menjalankan `npm run db:cek` gagal dengan galat `password authentication failed for user "postgres"`. Akibatnya seluruh endpoint API yang melakukan query PostgreSQL (`/api/kategori`, `/api/barang`, `/api/dashboard/platform`, `/api/auth/login`, dll.) mengembalikan `HTTP 500 INTERNAL_ERROR` saat server dijalankan.
- **Dampak:** Fitur utama marketplace dan pengujian integrasi (`npm run uji:api`, `database/04_integrity_tests.sql`) tidak dapat berjalan sebelum konfigurasi `DATABASE_URL` disesuaikan.

### 2.2 Beranda Gagal Secara Diam-Diam (*Silent Failure*) Saat API Bermasalah
- **Lokasi:** `frontend/src/views/BerandaView.vue` (baris 27–43, 230–269)
- **Detail:**
  - `Promise.allSettled` mengabaikan kegagalan request API. Saat `/api/barang` dan `/api/dashboard/platform` gagal (`500`), bagian **Barang terbaru** (`v-if="terbaru.length"`) dan **Impact Dashboard** (`v-if="platform"`) menghilang tanpa pesan error atau tombol *Coba lagi*.
  - Bagian **Honest Condition Card** menampilkan teks menyesatkan *"Belum ada barang untuk dijadikan contoh kartu."* padahal server sedang error.
  - Lingkaran spotlight hero di sisi kanan dan area kanan banner *Give It Forward* tampil kosong (pada viewport mobile 375px, lingkaran kosong tersebut memakan ~250px ruang vertikal).

### 2.3 Tombol "Coba lagi" di `/jelajah` dan `/gratis` Tidak Memuat Ulang `/api/kategori`
- **Lokasi:** `frontend/src/views/KatalogView.vue` (baris 34–47), `frontend/src/composables/useKategori.js` (baris 8–21)
- **Detail:** Saat `/api/kategori` gagal pada pemuatan awal, menekan tombol **Coba lagi** hanya memanggil ulang `muat()` (`/api/barang`), tetapi tidak memanggil ulang `/api/kategori`. Akibatnya dropdown kondisi tetap hanya berisi *Semua kondisi*, daftar chip kategori hanya berisi *Semua*, dan kolom *Kategori* di footer tetap kosong.

---

## 3. Bug UI, Tata Letak & Responsif (Terverifikasi di Browser)

### 3.1 Tombol Panah Kiri Hero Menimpa Teks Paragraf di Desktop (1280×800)
- **Lokasi:** `frontend/src/assets/style.css` (baris 533–535), `frontend/src/views/BerandaView.vue` (baris 150–158)
- **Detail:** Posisi `.hero-arrow.l` (`left: 16px`, `top: 50%`) bertumpuk dengan huruf awal paragraf deskripsi hero (misalnya menimpa `"Te"` pada *"Temukan..."* di Slide 1 dan `"Se"` pada *"Setiap..."* di Slide 2).

### 3.2 Masalah Layout & Menu Drawer pada Mobile (375×812)
- **Lokasi:** `frontend/src/components/SiteHeader.vue` (baris 34–53), `frontend/src/assets/style.css`
- **Detail:**
  - Judul hero pada mobile bertabrakan dengan grafis daun dekoratif (`.hero-leaf`) di kanan atas.
  - Saat menu hamburger dibuka di atas hero, bar header tetap transparan sementara drawer menu terbuka di bawahnya.
  - Di dalam drawer mobile, tautan *Cari barang* hanya menampilkan ikon kaca pembesar tanpa teks label dan fungsinya duplikat dengan *Jelajah*.

### 3.3 Grid Filter Tidak Simetris pada Mobile (`/jelajah`)
- **Lokasi:** `frontend/src/assets/style.css` (baris 393–394), `frontend/src/views/KatalogView.vue` (baris 88–118)
- **Detail:** `.toolbar-row` memakai 2 kolom pada layar kecil, sementara ada 3 dropdown (*Semua kondisi*, *Dijual dan gratis*, *Terbaru*). Akibatnya baris kedua menyisakan 1 sel kosong di samping *Terbaru*, dan label yang panjang terbungkus menjadi 2 baris.

### 3.4 Opsi Pengurutan Tidak Relevan di `/gratis`
- **Lokasi:** `frontend/src/views/KatalogView.vue` (baris 110–117)
- **Detail:** Halaman *Give It Forward* (`/gratis`) khusus menampilkan barang gratis, tetapi dropdown urut tetap menampilkan *Harga terendah*, *Harga tertinggi*, dan *Hemat terbanyak*.

### 3.5 Konten Placeholder & Informasi Kontak Kosong
- **Halaman Tim (`/tim`):** `frontend/src/lib/tim.js` masih berisi nama placeholder `"Anggota 2"` s.d. `"Anggota 5"`, `nim` kosong, dan semua anggota memakai foto yang sama (`/tim/ilham.jpg`).
- **Footer:** `KONTAK` (`alamat`, `email`, `telepon`) di `frontend/src/lib/situs.js` seluruhnya kosong, sehingga bagian *Hubungi kami* di `frontend/src/components/SiteFooter.vue` (baris 26–32) hanya menampilkan satu baris tagline tanpa kontak nyata maupun tautan media sosial.

---

## 4. Bug Fungsional & Logika Bisnis (Dari Audit Kode)

### 4.1 Validasi Form Sisi Klien Tidak Konsisten / Tidak Ada
- **Lokasi:** `frontend/src/views/RegistrasiView.vue`, `frontend/src/views/RegistrasiPenjualView.vue`, `frontend/src/views/LoginView.vue`
- **Detail:**
  - `RegistrasiView.vue` dan `RegistrasiPenjualView.vue` memakai `<form novalidate>` tanpa validasi JavaScript sebelum submit. Mengirim form kosong atau kata sandi kurang dari 6 karakter tetap mengirim request `POST` ke server.
  - `LoginView.vue` hanya memeriksa kolom kosong, tidak memvalidasi format email sebelum mengirim `POST /api/auth/login`.
  - Belum ada fitur toggle *lihat/sembunyikan kata sandi*, *lupa kata sandi*, maupun halaman ubah profil/kata sandi untuk akun pembeli dan admin.

### 4.2 Celah Peran `admin` pada Endpoint & Footer Pembeli
- **Lokasi:** `src/routes/index.js` (baris 41–48), `src/repositories/pesanan.js` (baris 32–35), `src/services/dashboard.js` (baris 19–23), `frontend/src/components/SiteFooter.vue` (baris 47–50)
- **Detail:**
  - `SiteFooter.vue` menampilkan tautan `/pesanan` dan `/dashboard` untuk semua pengguna yang login, termasuk `admin`.
  - Di backend, `GET /api/pesanan` dan `GET /api/dashboard` hanya memakai middleware `wajibLogin` (tanpa membatasi peran). Di repository/service, kondisi `user.peran === 'penjual' ? ... : ...` otomatis memperlakukan `admin` sebagai `pembeli`.

### 4.3 Alur *Give It Forward* Saat Pesanan Dibatalkan & Tautan Pesanan Terpilih
- **Lokasi:** `src/services/permintaan.js` (baris 29–48), `src/services/pesanan.js` (baris 97), `src/repositories/permintaan.js` (baris 3–11), `frontend/src/views/PermintaanSayaView.vue`
- **Detail:**
  - Saat penjual memilih 1 penerima, semua permintaan lain langsung diubah statusnya menjadi `'ditolak'`. Jika penerima terpilih kemudian membatalkan pesanan, barang kembali `'aktif'` tetapi permintaan lain tetap `'ditolak'`.
  - Respons `GET /api/permintaan/saya` untuk permintaan berstatus `'dipilih'` tidak mengembalikan `pesananId`, sehingga pembeli tidak memiliki tautan langsung menuju detail pesanan dari `/permintaan-saya`.

### 4.4 Tidak Bisa Menghapus Foto Cacat Saat Mengedit Barang
- **Lokasi:** `frontend/src/views/penjual/FormBarangView.vue` (baris 264–275), `src/repositories/barang.js` (baris 159–162)
- **Detail:** Pada foto utama terdapat tombol hapus (`fotoBaru = null`), namun pada foto bagian cacat yang sudah tersimpan tidak tersedia opsi untuk menghapus fotonya saja tanpa menghapus seluruh baris bagian cacat tersebut.

### 4.5 Sinkronisasi Status Verifikasi Toko Pada Sesi Aktif
- **Lokasi:** `frontend/src/lib/session.js` (baris 24–41)
- **Detail:** `muatSesi()` men-cache satu promise (`if (!janji)`). Jika admin memverifikasi atau menolak toko sementara penjual sudah login di tab aktif, status verifikasi di sisi klien tidak otomatis diperbarui sampai halaman dimuat ulang penuh.

### 4.6 Validasi Nomor Telepon & Aturan Draf Terlalu Kaku
- **Lokasi:** `src/lib/input.js` (baris 40–44), `src/services/barang.js` (baris 89–134)
- **Detail:**
  - `telepon()` hanya menerima pola `/^(\+62|0)8\d{7,12}$/` (nomor HP `08`/`+628`), menolak nomor telepon toko/rumah berkode area (`021...`, `022...`) maupun format `628...`.
  - Menyimpan barang dengan status `'draf'` tetap mewajibkan pengisian penuh seluruh kartu kondisi, `hargaBaru`, dan daftar `cacat`.

### 4.7 Katalog Menampilkan Barang Berstatus `dipesan` & Tanpa Filter Status Verifikasi Toko
- **Lokasi:** `src/repositories/barang.js` (baris 30), `frontend/src/views/DetailBarangView.vue`
- **Detail:** `katalog()` memfilter `b.status IN ('aktif', 'dipesan')` sehingga barang yang sedang dipesan orang lain tetap tampil di pencarian katalog, dan query katalog tidak ikut memastikan `t.status_verifikasi = 'terverifikasi'`.

---

## 5. Keamanan & Arsitektur Backend

1. **Penyimpanan JWT di `localStorage` & Tanpa Refresh Token** (`frontend/src/lib/api.js`, `src/config/auth.js`)
   - Token disimpan di `localStorage` (lebih rentan terhadap XSS dibanding cookie `HttpOnly`).
   - TTL token 15 menit (`ttlDetik: 15 * 60`) tanpa refresh token berisiko membuat pengguna ter-logout di tengah pengisian form panjang seperti `FormBarangView.vue`.
2. **Rate Limiter Hanya pada Auth** (`src/routes/index.js`, `src/middleware/rate.js`)
   - `batasAuth` hanya diterapkan pada `/auth/registrasi`, `/auth/registrasi-penjual`, dan `/auth/login`. Endpoint berat seperti `POST /api/barang` (limit JSON `16mb` di `src/app.js`), `GET /api/barang/:id/foto`, dan `POST /api/pesanan` belum memiliki rate limiter.
3. **`trust proxy` Aktif Tanpa Kondisi** (`src/app.js` baris 25)
   - `app.set('trust proxy', 1)` selalu aktif bahkan saat tidak berada di belakang reverse proxy, sehingga header `X-Forwarded-For` berpotensi dipalsukan untuk melewati rate limiter jika server terekspos langsung.
4. **Halaman Uji `/uji` Terbuka di Produksi** (`src/app.js` baris 36, `public/index.html` baris 16)
   - Route `/uji` disajikan di semua environment (termasuk `NODE_ENV=production`) dengan email demo `sari@lagi.test` terisi otomatis.
5. **Penyimpanan Foto `BYTEA` & Metadata EXIF** (`src/services/barang.js`, `src/controllers/index.js`)
   - Gambar <= 2 MiB yang tidak di-resize klien disimpan mentah ke PostgreSQL tanpa menghapus metadata EXIF (mis. lokasi GPS kamera).
   - `GET /api/barang/:id/foto` mengirim `Cache-Control: public, max-age=300` juga untuk foto barang berstatus `draf` saat diakses pemiliknya.

---

## 6. Aksesibilitas (Accessibility)

1. **Peran ARIA Tombol Tim Tertimpa** (`frontend/src/views/TimView.vue` baris 40–41)
   - `<button ... role="listitem">` menimpa peran semantik tombol menjadi *listitem* pada pembaca layar.
2. **`aria-label` Tombol Menu Mobile Tidak Berubah Saat Dibuka** (`frontend/src/components/SiteHeader.vue` baris 37)
   - Ketika menu terbuka (ikon berubah menjadi `X`), atribut `aria-label` tetap `"Buka menu"`, bukan `"Tutup menu"`.
3. **Halaman 404 Tidak Memiliki `<h1>`** (`frontend/src/views/TidakDitemukanView.vue`, `frontend/src/components/StatusKosong.vue` baris 9)
   - Halaman 404 memakai komponen `StatusKosong` yang merender `<h3>`, sehingga tidak ada heading level 1 di halaman tersebut.
4. **Input Halaman `/uji` Tidak Memiliki Label** (`public/index.html` baris 24–28)
   - `<select name="metode">`, `<input name="path">`, dan `<textarea name="body">` tidak memiliki `<label>` maupun `aria-label`.

---

## 7. Keterbatasan Cakupan Pengujian Otomatis

- `test/*.test.js` baru menguji 3 modul validator (`foto.js`, `input.js`, `kondisi.js`), belum mencakup unit/integration test untuk `services/*`, `repositories/*`, `middleware/*`, transaksi konkuren, maupun pengujian komponen/E2E frontend.
- `scripts/uji-api.js` hanya melakukan smoke test dasar dan belum menguji alur penuh penjual, pesanan (`konfirmasi → siap → selesai`), Give It Forward (`ajukan → pilih → selesai`), dan verifikasi admin.

---

## 8. Rekomendasi Prioritas Perbaikan

1. **Prioritas Tinggi:**
   - Sesuaikan kredensial PostgreSQL di `.env`, lalu jalankan ulang `npm run db:cek`, `database/04_integrity_tests.sql`, dan `npm run uji:api`.
   - Tambahkan tampilan error dan tombol *Coba lagi* pada `BerandaView.vue`, serta pastikan *Coba lagi* di `KatalogView.vue` juga memuat ulang `/api/kategori`.
   - Batasi akses `/api/pesanan` dan `/api/dashboard` agar hanya dapat diakses peran `pembeli` dan `penjual` (bukan `admin`), serta rapikan tautan footer di `SiteFooter.vue`.
2. **Prioritas Menengah:**
   - Perbaiki posisi `.hero-arrow.l`, hero mobile, dan grid filter di `frontend/src/assets/style.css`.
   - Tambahkan validasi form sisi klien di `RegistrasiView.vue`, `RegistrasiPenjualView.vue`, dan `LoginView.vue`.
   - Nonaktifkan `/uji` saat `NODE_ENV=production` dan perbaiki masalah aksesibilitas (`TimView.vue`, `SiteHeader.vue`, `TidakDitemukanView.vue`, `public/index.html`).
3. **Prioritas Lanjutan:**
   - Pertimbangkan mekanisme *refresh token* / cookie `HttpOnly`, pembersihan metadata EXIF foto di server, pembaruan data tim & kontak asli, serta penambahan test integrasi end-to-end.
