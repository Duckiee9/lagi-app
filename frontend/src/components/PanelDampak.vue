<script setup>
import { computed } from "vue";
import { RouterLink } from "vue-router";
import Ikon from "./Ikon.vue";
import { num, rp0 } from "../lib/format.js";
import { adalahPenjual, sesi } from "../lib/session.js";
import { useKategori } from "../composables/useKategori.js";

// data: respons GET /dashboard atau /dashboard/platform.
const props = defineProps({ data: { type: Object, required: true } });
const { data: kat } = useKategori();

const platform = computed(() => props.data.cakupan === "platform");
const penjual = computed(() => !platform.value && adalahPenjual());
const r = computed(() => props.data.ringkas);

const kartu = computed(() => {
  const d = props.data;
  if (platform.value) {
    return [
      { n: "Barang berpindah tangan", v: num(r.value.barangBerpindah), h: "Dijual ditambah digratiskan.", hi: true, ik: "loop" },
      { n: "Total hemat pembeli", v: rp0(r.value.hemat), h: "Selisih harga baru dan harga bayar.", ik: "bag" },
      { n: "Diberikan gratis", v: num(r.value.digratiskan), h: "Lewat Give It Forward.", ik: "gift" },
      { n: "CO₂e dihindari", v: `${num(d.dampak.emisiKgCo2e / 1000, 1)} ton`, h: "Estimasi, bukan hasil ukur.", ik: "leaf" },
    ];
  }
  if (penjual.value) {
    const s = r.value.skorKesesuaian;
    return [
      { n: "Barang berpindah tangan", v: num(r.value.barangBerpindah), h: "Pesanan yang sudah selesai.", hi: true, ik: "loop" },
      { n: "Pendapatan diterima", v: rp0(r.value.uang), h: "Dari pesanan selesai.", ik: "bag" },
      { n: "Diberikan gratis", v: num(r.value.digratiskan), h: "Barang Give It Forward.", ik: "gift" },
      { n: "Skor kesesuaian kartu", v: s ? `${s.persen}%` : "–", h: s ? `Dari ${s.jumlah} konfirmasi pembeli.` : "Belum ada konfirmasi pembeli.", ik: "shield" },
    ];
  }
  return [
    { n: "Barang dipakai lagi", v: num(r.value.barangBerpindah), h: "Pesanan yang sudah selesai.", hi: true, ik: "loop" },
    { n: "Total hemat", v: rp0(r.value.hemat), h: "Harga barang baru dikurangi harga bayar.", ik: "bag" },
    { n: "Barang gratis diterima", v: num(r.value.digratiskan), h: "Lewat Give It Forward.", ik: "gift" },
    { n: "Uang dibelanjakan", v: rp0(r.value.uang), h: "Total pesanan selesai.", ik: "tag" },
  ];
});

// Diagram batang bertumpuk (ringkas): dijual + digratiskan per bulan.
// Batang hanya membulat di sisi atas; batang bawah membulat bila tidak ada tumpukan di atasnya.
function batangBulat(x, y, w, h, r, bulatAtas) {
  if (h <= 0) return "";
  const rr = bulatAtas ? Math.min(r, h / 2, w / 2) : 0;
  return `M${x} ${y + h}V${y + rr}${rr ? `Q${x} ${y} ${x + rr} ${y}H${x + w - rr}Q${x + w} ${y} ${x + w} ${y + rr}` : `H${x + w}`}V${y + h}Z`;
}

const grafik = computed(() => {
  const data = props.data.perBulan ?? [];
  const W = 520, H = 190, ml = 28, mr = 8, mt = 22, mb = 26;
  const iw = W - ml - mr, ih = H - mt - mb;
  const maks = Math.max(1, ...data.map((d) => d.dijual + d.digratiskan));
  let langkah = Math.pow(10, Math.floor(Math.log10(maks)));
  if (maks / langkah < 2) langkah /= 5;
  else if (maks / langkah < 5) langkah /= 2;
  if (langkah < 1) langkah = 1;
  const atas = Math.ceil(maks / langkah) * langkah;
  const y = (v) => mt + ih - (v / atas) * ih;
  const garis = [];
  for (let v = 0; v <= atas; v += langkah) garis.push({ v, y: y(v) });
  const bw = Math.min(30, (iw / data.length) * 0.5);
  const batang = data.map((d, i) => {
    const cx = ml + (iw / data.length) * (i + 0.5);
    const x = cx - bw / 2;
    const h1 = (d.dijual / atas) * ih;
    const h2 = (d.digratiskan / atas) * ih;
    const total = d.dijual + d.digratiskan;
    return {
      label: d.label, cx, x, bw, h1, h2, total,
      d1: batangBulat(x, y(0) - h1, bw, h1, 6, h2 <= 0),
      d2: batangBulat(x, y(0) - h1 - h2, bw, h2, 6, true),
      yTotal: y(total) - 6,
      kini: i === data.length - 1,
      judul: `${d.label}: ${d.dijual} dijual, ${d.digratiskan} digratiskan`,
      kolomY: mt, kolomH: ih + mb - 4, kolomX: cx - iw / data.length / 2, kolomW: iw / data.length,
    };
  });
  return { W, H, ml, mr, garis, batang };
});

// Diagram lingkaran per kategori (donat), potongan dihitung dari keliling lingkaran.
const WARNA_KATEGORI = ["#bd565e", "#aaa57c", "#4b6b57", "#d9a441"];
const R_DONAT = 56;
const donat = computed(() => {
  const daftar = (props.data.perKategori ?? []).filter((k) => k.jumlah > 0);
  const total = daftar.reduce((a, k) => a + k.jumlah, 0);
  const C = 2 * Math.PI * R_DONAT;
  const celah = daftar.length > 1 ? 3 : 0;
  let mulai = 0;
  const segmen = daftar.map((k, i) => {
    const panjang = (k.jumlah / total) * C;
    const tampil = Math.max(panjang - celah, 0.5);
    const hasil = {
      kode: k.kategori, jumlah: k.jumlah, persen: Math.round((k.jumlah / total) * 100),
      warna: WARNA_KATEGORI[i % WARNA_KATEGORI.length],
      dash: `${tampil} ${C - tampil}`, offset: -mulai,
    };
    mulai += panjang;
    return hasil;
  });
  return { total, segmen, r: R_DONAT };
});

const totalEnamBulan = computed(() => (props.data.perBulan ?? []).reduce((a, b) => a + b.dijual + b.digratiskan, 0));
const labelKategori = (kode) => kat.value?.kategori.find((k) => k.kode === kode)?.label || kode;
const st = computed(() => props.data.status);
</script>

<template>
  <dl class="metrics">
    <div v-for="m in kartu" :key="m.n" class="metric" :class="{ hi: m.hi }">
      <dt><span class="tile"><Ikon :nama="m.ik" /></span>{{ m.n }}</dt>
      <dd><strong>{{ m.v }}</strong><p>{{ m.h }}</p></dd>
    </div>
  </dl>

  <div class="dash-grid charts">
    <section class="panel" style="align-content: start">
      <div class="panel-head">
        <div>
          <h2>Barang berpindah tangan</h2>
          <p class="note-small">Enam bulan terakhir · {{ totalEnamBulan }} barang</p>
        </div>
        <div class="legend"><span><i style="background: var(--brand)"></i>Dijual</span><span><i style="background: var(--sage)"></i>Digratiskan</span></div>
      </div>
      <div class="chart-wrap">
        <svg class="chart-kecil" :viewBox="`0 0 ${grafik.W} ${grafik.H}`" role="img" aria-label="Diagram batang jumlah barang dijual dan digratiskan per bulan">
          <defs>
            <linearGradient id="gr-jual" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#cf6f77" /><stop offset="1" stop-color="#bd565e" /></linearGradient>
            <linearGradient id="gr-gratis" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c3be96" /><stop offset="1" stop-color="#a8a377" /></linearGradient>
          </defs>
          <template v-for="g in grafik.garis" :key="g.v">
            <line class="gl" :x1="grafik.ml" :x2="grafik.W - grafik.mr" :y1="g.y" :y2="g.y" />
            <text :x="grafik.ml - 8" :y="g.y + 3.5" text-anchor="end">{{ g.v }}</text>
          </template>
          <g v-for="b in grafik.batang" :key="b.label + b.cx" class="bar">
            <title>{{ b.judul }}</title>
            <rect class="hit" :x="b.kolomX" :y="b.kolomY" :width="b.kolomW" :height="b.kolomH" />
            <path v-if="b.h1 > 0" class="b1" :d="b.d1" />
            <path v-if="b.h2 > 0" class="b2" :d="b.d2" />
            <text v-if="b.total" class="tot" :x="b.cx" :y="b.yTotal" text-anchor="middle">{{ b.total }}</text>
            <text class="bln" :class="{ kini: b.kini }" :x="b.cx" :y="grafik.H - 8" text-anchor="middle">{{ b.label }}</text>
          </g>
        </svg>
      </div>
    </section>

    <section class="panel donut-panel">
      <div class="panel-head">
        <div>
          <h2>Per kategori</h2>
          <p class="note-small">Pesanan selesai menurut kategori</p>
        </div>
      </div>
      <p v-if="!donat.segmen.length" class="note-small">Belum ada pesanan selesai.</p>
      <div v-else class="donut-box">
        <svg class="donut" viewBox="0 0 160 160" role="img" :aria-label="`Diagram lingkaran ${donat.total} pesanan selesai menurut kategori`">
          <circle class="trk" cx="80" cy="80" :r="donat.r" />
          <circle
            v-for="sg in donat.segmen" :key="sg.kode" class="seg" cx="80" cy="80" :r="donat.r"
            :stroke="sg.warna" :stroke-dasharray="sg.dash" :stroke-dashoffset="sg.offset" transform="rotate(-90 80 80)"
          ><title>{{ labelKategori(sg.kode) }}: {{ sg.jumlah }} pesanan ({{ sg.persen }}%)</title></circle>
          <text class="donut-total" x="80" y="82">{{ donat.total }}</text>
          <text class="donut-sub" x="80" y="98">pesanan</text>
        </svg>
        <ul class="donut-legend">
          <li v-for="sg in donat.segmen" :key="sg.kode">
            <i :style="{ background: sg.warna }"></i><span>{{ labelKategori(sg.kode) }}</span><b>{{ sg.jumlah }}</b><small>{{ sg.persen }}%</small>
          </li>
        </ul>
      </div>
    </section>
  </div>

  <div class="dash-grid sama">
    <section class="panel" style="align-content: start">
      <h2 style="font-size: 1.2rem">Status pesanan</h2>
      <dl class="stat-list" style="margin: 0">
        <div><dt>Menunggu konfirmasi</dt><dd>{{ st.menunggu }}</dd></div>
        <div><dt>Diterima penjual</dt><dd>{{ st.dikonfirmasi }}</dd></div>
        <div><dt>Siap diambil atau dikirim</dt><dd>{{ st.siap }}</dd></div>
        <div><dt>Selesai</dt><dd>{{ st.selesai }}</dd></div>
        <div><dt>Dibatalkan atau ditolak</dt><dd>{{ st.batal }}</dd></div>
      </dl>
      <RouterLink v-if="sesi.pengguna && !platform" class="btn btn-2 btn-sm" to="/pesanan">Buka pesanan<Ikon nama="arrow" /></RouterLink>
    </section>

    <section class="panel" style="align-content: start">
      <h2 style="font-size: 1.2rem">Dampak lingkungan (estimasi)</h2>
      <dl class="stat-list" style="margin: 0">
        <div><dt>Limbah dihindari</dt><dd>{{ num(data.dampak.beratKg, 1) }} kg</dd></div>
        <div><dt>Emisi CO₂e dihindari</dt><dd>{{ num(data.dampak.emisiKgCo2e, 1) }} kg</dd></div>
        <div><dt>Nilai barang diselamatkan</dt><dd>{{ rp0(data.dampak.nilaiDiselamatkan) }}</dd></div>
      </dl>
      <p class="note-small">Cakupan: {{ platform ? "seluruh LAGI." : penjual ? "toko Anda" : "akun Anda" }}.</p>
    </section>
  </div>

  <section class="panel" style="margin-top: 16px">
    <h2 style="font-size: 1.2rem">Cara perhitungan dan asumsi</h2>
    <p>Setiap pesanan yang selesai dihitung sekali. CO₂e dihindari = jejak karbon barang baru × 64,6%, yaitu tingkat penggantian pembelian baru menurut WRAP (2025). Penghematan pembeli adalah harga barang baru dikurangi harga yang dibayar. Barang gratis dihitung sebagai nilai yang diselamatkan.</p>
    <div class="notice"><Ikon nama="alert" /><span>Angka CO₂e berasal dari laporan produsen dan studi yang disebut di tabel. Berat barang (limbah) masih asumsi LAGI. Jenis yang belum punya sumber tidak dihitung.</span></div>
    <div v-if="kat" class="tbl-wrap">
      <table>
        <thead><tr><th>Kategori</th><th>Jenis</th><th>Limbah (kg)</th><th>CO₂e dihindari (kg)</th><th>Sumber</th></tr></thead>
        <tbody>
          <template v-for="k in kat.kategori" :key="k.kode">
            <tr v-for="j in k.jenis" :key="j.kode"><td>{{ k.label }}</td><td>{{ j.nama }}</td><td>{{ num(j.beratKg, 2) }}</td><td>{{ j.statusSumber === "belum" ? "–" : num(j.emisiKgCo2e, 2) }}</td><td class="sumber"><span class="tag-sumber" :class="j.statusSumber">{{ j.statusSumber === "resmi" ? "Sumber resmi" : j.statusSumber === "turunan" ? "Turunan" : "Belum ada" }}</span> {{ j.sumber }}</td></tr>
          </template>
        </tbody>
      </table>
    </div>
  </section>
</template>
