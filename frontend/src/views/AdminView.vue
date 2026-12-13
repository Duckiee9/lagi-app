<script setup>
import { ref } from "vue";
import StatusKosong from "../components/StatusKosong.vue";
import StatusMuat from "../components/StatusMuat.vue";
import { api, ambil, kirim } from "../lib/api.js";
import { num, tgl } from "../lib/format.js";
import { useMuat } from "../composables/useMuat.js";

const TAB = [
  { kode: "menunggu", label: "Menunggu" },
  { kode: "terverifikasi", label: "Terverifikasi" },
  { kode: "ditolak", label: "Ditolak" },
  { kode: "", label: "Semua" },
];
const LABEL = { menunggu: "Menunggu", terverifikasi: "Terverifikasi", ditolak: "Ditolak" };
const KELAS = { menunggu: "ok", terverifikasi: "good", ditolak: "bad" };

const ring = ref(null);
const toko = ref([]);
const meta = ref({ jumlah: 0, page: 1, totalPages: 1 });
const tab = ref("menunggu");
const halaman = ref(1);
const tolakId = ref("");
const alasan = ref("");
const galatAksi = ref("");
const proses = ref("");

const { memuat, galat, jalankan } = useMuat(async () => {
  const [r, d] = await Promise.all([
    ambil("/admin/ringkasan"),
    api("/admin/toko", { query: { status: tab.value, page: halaman.value } }),
  ]);
  ring.value = r;
  toko.value = d.data;
  meta.value = d.meta;
});
jalankan();

function pilihTab(k) {
  tab.value = k;
  halaman.value = 1;
  tolakId.value = "";
  jalankan();
}
function ke(h) {
  halaman.value = h;
  jalankan();
}
async function putuskan(t, status) {
  galatAksi.value = "";
  proses.value = t.id;
  try {
    await kirim(`/admin/toko/${t.id}/verifikasi`, { status, catatan: status === "ditolak" ? alasan.value : undefined });
    tolakId.value = "";
    alasan.value = "";
    await jalankan();
  } catch (e) {
    galatAksi.value = e.message;
  } finally {
    proses.value = "";
  }
}
</script>

<template>
  <div class="container">
    <div class="page-head">
      <div>
        <p class="eyebrow">Admin</p>
        <h1 style="font-size: clamp(2rem, 4vw, 3rem); margin-top: 8px">Panel admin</h1>
        <p class="muted">Periksa toko penjual baru. Penjual hanya bisa menerbitkan barang setelah Anda menyetujui tokonya.</p>
      </div>
    </div>

    <StatusMuat :memuat="memuat && !ring" :galat="galat" @ulang="jalankan">
      <template v-if="ring">
        <dl class="metrics" style="margin-bottom: 20px">
          <div class="metric" :class="{ hi: ring.toko.menunggu > 0 }"><dt>Menunggu verifikasi</dt><dd><strong>{{ num(ring.toko.menunggu) }}</strong></dd></div>
          <div class="metric"><dt>Toko terverifikasi</dt><dd><strong>{{ num(ring.toko.terverifikasi) }}</strong></dd></div>
          <div class="metric"><dt>Pengguna</dt><dd><strong>{{ num(ring.pengguna.pembeli + ring.pengguna.penjual + ring.pengguna.admin) }}</strong></dd></div>
          <div class="metric"><dt>Barang aktif</dt><dd><strong>{{ num(ring.barang.aktif) }}</strong></dd></div>
        </dl>
      </template>

      <div class="tabs" role="tablist" aria-label="Status verifikasi">
        <button v-for="t in TAB" :key="t.kode" class="tab-admin" :class="{ on: tab === t.kode }" type="button" role="tab" :aria-selected="tab === t.kode" @click="pilihTab(t.kode)">
          {{ t.label }}<template v-if="ring && t.kode"> ({{ ring.toko[t.kode] }})</template>
        </button>
      </div>
      <p v-if="galatAksi" role="alert" style="color: var(--bad); font-weight: 600; margin-bottom: 12px">{{ galatAksi }}</p>

      <StatusKosong v-if="!toko.length" ikon="shield" judul="Tidak ada toko" pesan="Belum ada toko pada status ini." />
      <div v-else class="panel" style="display: grid; gap: 4px">
        <div v-for="t in toko" :key="t.id" class="req" style="align-items: flex-start; flex-wrap: wrap">
          <div style="min-width: 0; flex: 1 1 320px">
            <b>{{ t.namaToko }}</b>
            <span class="pill" :class="KELAS[t.statusVerifikasi]" style="margin-left: 8px">{{ LABEL[t.statusVerifikasi] }}</span>
            <div class="note-small">{{ t.pemilik.namaLengkap }} · {{ t.pemilik.email }} · {{ t.nomorTelepon }}</div>
            <div class="note-small">{{ t.kota }} · {{ num(t.jumlahBarang) }} barang · daftar {{ tgl(t.dibuatPada) }}</div>
            <q v-if="t.bio">{{ t.bio }}</q>
            <div v-if="t.statusVerifikasi === 'ditolak' && t.catatanVerifikasi" class="note-small" style="color: var(--bad)">Alasan penolakan: {{ t.catatanVerifikasi }}</div>
          </div>
          <div style="display: grid; gap: 8px; min-width: 240px">
            <template v-if="tolakId === t.id">
              <label class="note-small" :for="`al-${t.id}`">Alasan penolakan (min. 5 huruf)</label>
              <textarea :id="`al-${t.id}`" v-model="alasan" maxlength="300" rows="3"></textarea>
              <span class="inline-confirm">
                <button class="btn btn-tag btn-sm" type="button" :disabled="proses === t.id || alasan.trim().length < 5" @click="putuskan(t, 'ditolak')">Kirim penolakan</button>
                <button class="btn btn-quiet btn-sm" type="button" @click="tolakId = ''">Batal</button>
              </span>
            </template>
            <span v-else class="inline-confirm">
              <button v-if="t.statusVerifikasi !== 'terverifikasi'" class="btn btn-sm" type="button" :disabled="proses === t.id" @click="putuskan(t, 'terverifikasi')">Setujui</button>
              <button v-if="t.statusVerifikasi !== 'ditolak'" class="btn btn-quiet btn-sm" type="button" @click="(tolakId = t.id), (alasan = '')">Tolak</button>
            </span>
          </div>
        </div>
      </div>

      <div v-if="meta.totalPages > 1" class="tabs" style="margin-top: 16px; justify-content: center">
        <button class="btn btn-quiet btn-sm" type="button" :disabled="halaman <= 1" @click="ke(halaman - 1)">Sebelumnya</button>
        <span class="note-small" style="align-self: center">Halaman {{ meta.page }} dari {{ meta.totalPages }}</span>
        <button class="btn btn-quiet btn-sm" type="button" :disabled="halaman >= meta.totalPages" @click="ke(halaman + 1)">Berikutnya</button>
      </div>
    </StatusMuat>
  </div>
</template>
