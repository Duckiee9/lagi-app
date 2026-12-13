# Dasar perhitungan dampak

Rumus: `CO2e dihindari = jejak karbon barang baru x tingkat penggantian`.

- Tingkat penggantian 64,6%: WRAP, *Displacement Rates Untangled* (2025), untuk jual-beli pakaian bekas antarorang. Angka ini diterapkan ke semua kategori sebagai asumsi.
- Satu pesanan selesai dihitung sekali.

| Jenis | Jejak karbon barang baru | Sumber | Hasil (kg CO2e) | Status |
|---|---|---|---|---|
| Atasan, jaket, celana | 23,2 kg CO2e per kg pakaian x berat asumsi (0,25 / 0,8 / 0,6 kg) | WRAP, *Valuing Our Clothes* (2017) | 3,75 / 11,99 / 8,99 | turunan |
| Sepatu | 13,6 kg (30 lb) | MIT, Olivetti dkk., J. Cleaner Production (2013) | 8,79 | resmi |
| Tas | 23,2 kg/kg x 0,7 kg (faktor tekstil dipakai untuk tas) | WRAP 2017 | 10,49 | turunan |
| Ponsel | 72 kg, produksi 79% | Apple iPhone 11 PER | 36,74 | resmi |
| Laptop | 120 kg, produksi 71% | Apple MacBook Air 13" M4 PER (Mar 2025) | 55,04 | resmi |
| Audio | 13 kg | Apple AirPods Pro 3 PER (Sep 2025) | 8,40 | resmi |
| Buku | 0,777 kg | Sustainability (MDPI) 2025, cetak Tiongkok | 0,50 | resmi |
| Kamera, rumah tangga, hobi | belum ada sumber | - | 0 (tidak dihitung) | belum |

Batasan: faktor produsen memakai satu model (mis. iPhone 11, MacBook Air); barang lain dalam jenis yang sama bisa jauh berbeda. Berat barang (kolom limbah) masih asumsi LAGI. "turunan" = angka sumber dikalikan asumsi LAGI.
Untuk database yang sudah berjalan, jalankan `database/06_migrasi_dampak.sql` sekali.
