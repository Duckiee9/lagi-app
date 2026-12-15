# LAGI. Sustainable Re-commerce Marketplace

Marketplace barang preloved (fashion, elektronik, lifestyle, buku) berbasis web, dengan **Honest Condition Card**, **Give It Forward** (barang gratis), **Impact Dashboard**, dan catatan transaksi yang rapi. Proyek akhir mata kuliah **DGT1.62.7009 Pengembangan Web**, Program Studi Bisnis Digital, Fakultas Ekonomi dan Bisnis, Universitas Negeri Padang. Dosen pengampu: Randi Proska Sandra, S.Pd, M.Sc. Kelas Rabu (202613670046), **Kelompok E**.

## Tautan dan versi

| Item | Isi |
| --- | --- |
| Situs (live) | https://lagi-app-production.up.railway.app |
| Repositori | https://github.com/Duckiee9/lagi-app |
| Versi yang dinilai | Arsip kode commit `41bcb2e`; pembaruan profil tim sampai `f25d5d7`. Tag rilis: [isi, bila dibuat] |
| Kelas / Kelompok | Rabu (202613670046) / Kelompok E |

Akun uji untuk pengajar **tidak** ditulis di sini. Kredensial disampaikan secara privat dan hanya ada di laporan, bagian 3.12 (Kredensial Evaluasi Pengajar).

## Tim

| Nama | NIM | Peran | GitHub |
| --- | --- | --- | --- |
| Arifin Ilham | 23367061 | Project Lead & Full-Stack Developer | [isi: @username] |
| Halnofikri Adreal | 23367026 | Backend & Database Engineer | [isi: @username] |
| Putri Imanuela | 23367041 | Frontend & UI/UX Designer | imanuela-art |
| Rahadadul Aisy | 23367043 | Product & Data Visualization | [isi: @username] |
| Atqiya Hanina Rahmah | 23367007 | Quality Assurance & Dokumentasi | [isi: @username] |

Profil dan jobdesk anggota juga tampil di halaman `/tim`. Pembagian kontribusi rinci ada di laporan, bagian 3.11.

## Fitur per peran

**Tamu (belum login)**
- Menjelajah katalog barang (`/jelajah`) dan barang gratis (`/gratis`), memfilter kategori dan kondisi, melihat detail barang beserta Honest Condition Card.
- Melihat Impact Dashboard platform (`/dampak`) dan halaman Profil Tim (`/tim`).
- Mendaftar sebagai pembeli atau penjual (kata sandi minimal 6 karakter).

**Pembeli**
- Memesan barang berbayar; harga dicatat saat pesan (snapshot) dan satu barang hanya punya satu pesanan berjalan.
- Meminta barang gratis dengan alasan singkat dan memantau statusnya (`/permintaan-saya`).
- Membatalkan pesanan sebelum siap, lalu menyelesaikan pesanan dengan menilai barang *sesuai* atau *berbeda* dari kartunya (skor kesesuaian).
- Melihat riwayat status pesanan dan Impact Dashboard pribadi.

**Penjual (toko)**
- Mengelola profil toko; toko baru berstatus *menunggu* sampai diverifikasi admin.
- Menambah, mengubah, dan menghapus barang dengan Honest Condition Card terstruktur (tingkat baik, catatan, cacat; bagian bercacat wajib disebut).
- Mengonfirmasi, menolak, menandai siap, atau membatalkan pesanan; memilih satu penerima untuk barang gratis.
- Melihat dashboard toko dan skor kesesuaian.

**Admin**
- Meninjau toko di `/admin` (tab Menunggu, Terverifikasi, Ditolak, Semua), menyetujui, atau menolak dengan alasan minimal 5 karakter.
- Melihat ringkasan jumlah toko per status.

Matriks hak akses lengkap ada di laporan, bagian 3.5.

## Teknologi

| Lapisan | Teknologi |
| --- | --- |
| Frontend | Vue 3, Vue Router, Vite, Lenis, Motion |
| Backend | Node.js 20+, Express, Helmet, express-rate-limit |
| Basis data | PostgreSQL (Neon di produksi) |
| Keamanan | bcryptjs, JSON Web Token (HS256, 15 menit, pencabutan lewat `versi_token`) |
| Hosting | Railway (aplikasi) dan Neon (basis data) |

Alur lapisan backend: `routes → controllers → services → repositories → PostgreSQL`. Aturan bisnis ada di `services` dan `lib`; kunci baris `FOR UPDATE` dan indeks unik parsial menjaga konsistensi saat dua pengguna bertindak bersamaan.

## Struktur folder

```
server.js    titik masuk server Express
src/         kode backend: config, db, lib, middleware, repositories, services, controllers, routes
frontend/    Vue 3 + Vite (lihat frontend/README.md)
database/    01_schema.sql, 02_seed.sql, 03_queries.sql, 04_integrity_tests.sql, 05-06 migrasi
docs/        API.md (kontrak API), DAMPAK.md (rumus dan sumber faktor emisi)
scripts/     atur-sandi-demo, verifikasi-toko, buat-admin, cek-db, uji-api
test/        uji unit (node:test)
public/      halaman uji API di /uji
.env.example contoh konfigurasi (tanpa nilai rahasia)
```

Kode backend berada di `src/` pada akar repositori, bukan di folder `backend/`.

## Konfigurasi lingkungan

Salin `.env.example` menjadi `.env` lalu isi. Berkas `.env` tidak boleh di-commit (sudah ada di `.gitignore`).

| Variabel | Fungsi |
| --- | --- |
| `PORT` | Port server (bawaan 3000) |
| `NODE_ENV` | `development` atau `production` |
| `DATABASE_URL` | String koneksi PostgreSQL |
| `DB_SSL` | `true` bila basis data mewajibkan SSL (mis. Neon) |
| `JWT_SECRET` | 64 karakter hex acak: `node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"` |
| `CORS_ORIGIN` | Asal frontend yang diizinkan, dipisah koma; kosong = same-origin |
| `DEMO_PASSWORD` | Kata sandi akun demo lokal, minimal 6 karakter (dipakai `npm run db:sandi-demo`) |

## Menjalankan secara lokal

Butuh Node 20+ dan PostgreSQL 14+.

```bash
createdb lagi
psql -d lagi -f database/01_schema.sql
psql -d lagi -f database/02_seed.sql        # data contoh (opsional tapi disarankan)

cp .env.example .env                        # isi DATABASE_URL, JWT_SECRET, DEMO_PASSWORD
npm install
npm run db:sandi-demo                       # mengisi kata sandi akun contoh
npm run db:cek
npm start                                   # API di http://localhost:3000

cd frontend && npm install && npm run dev   # http://127.0.0.1:5173
```

Akun contoh lokal (kata sandi = `DEMO_PASSWORD`): pembeli `sari@lagi.test`; penjual `toko@`, `gadget@`, `rumah@`, `maya@` dengan domain `lagi.test`. Toko baru diverifikasi lewat panel admin, atau `npm run toko:verifikasi -- email@penjual.test`.

Admin dibuat dengan `npm run admin:buat`. Pada basis data yang sudah berjalan, jalankan sekali `database/05_migrasi_admin.sql` lalu `database/06_migrasi_dampak.sql`.

Peringatan: `01_schema.sql` memuat `DROP TABLE`, jangan dijalankan pada data produksi; pakai berkas migrasi.

Produksi: `cd frontend && npm run build`, lalu `NODE_ENV=production npm start`. Express menyajikan `frontend/dist`. Di Railway, deploy berjalan otomatis setiap `git push` ke cabang utama.

## Pengujian

```bash
npm run uji          # uji unit validator (tanpa database)
npm run uji:api      # uji asap ke server yang berjalan
psql -d lagi -f database/04_integrity_tests.sql   # uji integritas, semuanya dalam ROLLBACK
```

Skenario dan hasil pengujian (17 unit test lulus, build frontend berhasil, uji antarmuka, serta audit) ada di laporan, bagian 3.9.

## Dampak lingkungan

CO2e dihindari = jejak karbon barang baru × 64,6% (tingkat displacement WRAP 2025 untuk jual beli pakaian bekas antar-orang, dipakai sebagai asumsi untuk semua kategori). Faktor bersumber (Apple, MIT, MDPI, WRAP) dan faktor turunan dijelaskan di `docs/DAMPAK.md`; jenis tanpa sumber (kamera, rumah, hobi) tidak dihitung. Berat barang untuk perhitungan limbah masih asumsi.

## Batasan

- Pembayaran disimulasikan: status `dibayar` dicatat saat pesanan selesai. Belum ada payment gateway, kurir, atau chat.
- Foto disimpan sebagai BYTEA (maks 2 MiB); untuk skala besar pindahkan ke object storage.
- Token akses berlaku 15 menit tanpa refresh token. `POST /auth/logout` mencabut semua token pengguna.
- Penghapusan barang saat ini bersifat hapus permanen, bukan soft delete.

## Pernyataan penggunaan AI

| Alat | Cakupan bantuan | Verifikasi |
| --- | --- | --- |
| Claude (Anthropic) | Struktur proyek, kode frontend dan backend, SQL, pengujian, dokumentasi | Audit kode, unit test, build frontend, pengujian browser |
| ChatGPT (OpenAI) | Panduan Git, perubahan profil tim, draf laporan, audit sumber kode dan referensi | Tampilan profil lokal, pemeriksaan kode SQL/API, unit test 17/17 |

Seluruh keluaran AI diverifikasi anggota tim sebelum dipakai. Berkas `.env` asli dikecualikan lewat `.gitignore` dan konfigurasi rahasia ditempatkan di lingkungan hosting, bukan di repositori. Rincian ada di laporan, bagian 3.11.1.

## Lisensi dan atribusi

- Kode proyek ini: [isi: lisensi, mis. MIT, atau "hanya untuk keperluan akademik"].
- Pustaka pihak ketiga: Vue, Vue Router, Vite, Express, pg, bcryptjs, jsonwebtoken, Helmet, express-rate-limit, Lenis, dan Motion. Lisensi tiap versi belum diaudit tim; periksa `package.json` dan `LICENSE` masing-masing paket.
- Font Poppins dan Libre Baskerville berasal dari Google Fonts.
- Templat "Foodily" (Envato) hanya dicatat sebagai inspirasi tata letak; bukti izin aset visual belum ada.
- Foto barang dan galeri: [isi: sumber dan lisensi tiap aset].
- Data faktor emisi: bersumber dari publikasi di `docs/DAMPAK.md` dan daftar pustaka laporan.
