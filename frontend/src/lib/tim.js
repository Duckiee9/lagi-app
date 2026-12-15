// Data profil tim LAGI.
// Foto anggota disimpan di frontend/public/tim/.

export const TIM = [
  {
    id: "lead",
    nama: "Arifin Ilham",
    nim: "23367061",
    peran: "Project Lead & Full-Stack Developer",
    foto: "/tim/ilham.jpg",
    ringkas: "Merancang arsitektur LAGI. dan memastikan frontend, backend, dan database berjalan sebagai satu sistem.",
    jobdesk: [
      "Merancang arsitektur aplikasi (Vue 3, Express, PostgreSQL)",
      "Mengatur alur login, peran pengguna, dan keamanan API",
      "Menyatukan pekerjaan anggota tim dan mengurus deploy",
    ],
    fokus: ["Arsitektur Full-Stack", "Auth & Peran", "Deploy"],
  },
  {
    id: "backend",
    nama: "Halnofikri Adreal",
    nim: "23367026",
    peran: "Backend & Database Engineer",
    foto: "/tim/halnofikri.png",
    ringkas: "Menyusun skema database dan aturan transaksi supaya data pesanan selalu konsisten.",
    jobdesk: [
      "Merancang tabel, relasi, dan constraint PostgreSQL",
      "Membuat endpoint REST untuk barang, pesanan, dan Give It Forward",
      "Menulis skrip migrasi dan pengujian integritas data",
    ],
    fokus: ["PostgreSQL", "REST API", "Transaksi"],
  },
  {
    id: "frontend",
    nama: "Putri Imanuela",
    nim: "23367041",
    peran: "Frontend & UI/UX Designer",
    foto: "/tim/imanuela.jpg",
    ringkas: "Merancang tampilan yang terang, jelas, dan nyaman dipakai di ponsel maupun komputer.",
    jobdesk: [
      "Membuat desain halaman dan komponen antarmuka",
      "Membangun tampilan Katalog, Detail Barang, dan Honest Condition Card",
      "Memastikan tampilan responsif dan mudah diakses",
    ],
    fokus: ["Vue 3", "UI/UX", "Responsif"],
  },
  {
    id: "dampak",
    nama: "Rahadadul Aisy",
    nim: "23367043",
    peran: "Product & Data Visualization",
    foto: "/tim/aisy.jpeg",
    ringkas: "Menghitung dan menampilkan dampak lingkungan dari barang yang berpindah tangan.",
    jobdesk: [
      "Menyusun rumus dan sumber data dampak (limbah dan CO₂e)",
      "Membuat grafik Impact Dashboard",
      "Merancang fitur Give It Forward dari sisi produk",
    ],
    fokus: ["Impact Dashboard", "Visualisasi Data", "Riset Data"],
  },
  {
    id: "qa",
    nama: "Atqiya Hanina Rahma",
    nim: "23367007",
    peran: "Quality Assurance & Documentation",
    foto: "/tim/atqiya.jpeg",
    ringkas: "Menguji alur dari awal sampai akhir dan menyusun dokumentasi proyek.",
    jobdesk: [
      "Menguji alur beli, jual, dan gratis dari ujung ke ujung",
      "Menyusun dokumentasi API, ERD, dan panduan pengguna",
      "Memeriksa konsistensi bahasa dan pesan galat",
    ],
    fokus: ["Pengujian", "Dokumentasi", "ERD"],
  },
];