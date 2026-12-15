<script setup>
import { computed, onBeforeUnmount, ref, watch } from "vue";
import { RouterLink, useRoute, useRouter } from "vue-router";
import Ikon from "../components/Ikon.vue";
import KartuBarang from "../components/KartuBarang.vue";
import Paginasi from "../components/Paginasi.vue";
import StatusKosong from "../components/StatusKosong.vue";
import { api } from "../lib/api.js";
import { adalahPenjual, sesi } from "../lib/session.js";
import { useKategori, muatKategori } from "../composables/useKategori.js";

// jenisTetap = "gratis" untuk halaman Give It Forward.
const props = defineProps({ jenisTetap: { type: String, default: "" } });
const route = useRoute();
const router = useRouter();
const { data: kat } = useKategori();

const daftar = ref([]);
const meta = ref(null);
const memuat = ref(true);
const galat = ref("");
const q = ref(String(route.query.q || ""));
let timer = null;
let requestId = 0;
const galatKategori = ref(false);
const gratisHalaman = computed(() => props.jenisTetap === "gratis");
const filterAktif = computed(() => Boolean(filter.value.q || filter.value.kategori || filter.value.grade || (!gratisHalaman.value && filter.value.jenis) || filter.value.urut !== "baru"));

const filter = computed(() => ({
  q: String(route.query.q || ""),
  kategori: String(route.query.kategori || ""),
  grade: String(route.query.grade || ""),
  jenis: props.jenisTetap || String(route.query.jenis || ""),
  urut: gratisHalaman.value ? "baru" : String(route.query.urut || "baru"),
  page: Number(route.query.page) || 1,
}));

async function muat() {
  const id = ++requestId;
  memuat.value = true;
  galat.value = "";
  try {
    const f = filter.value;
    const r = await api("/barang", { query: { q: f.q, kategori: f.kategori, grade: f.grade, jenis: f.jenis, urut: f.urut, page: f.page, limit: 8 } });
    if (id !== requestId) return;
    daftar.value = r.data;
    meta.value = r.meta;
  } catch (e) {
    if (id === requestId) galat.value = e.message;
  } finally {
    if (id === requestId) memuat.value = false;
  }
}
watch(filter, muat, { immediate: true });
async function muatFilter() {
  try { await muatKategori(); galatKategori.value = false; }
  catch { galatKategori.value = true; }
}
muatFilter();
function cobaLagi() { return Promise.all([muat(), muatFilter()]); }

function ubah(perubahan) {
  const query = { ...route.query, ...perubahan };
  for (const k of Object.keys(query)) if (query[k] === "" || query[k] === undefined || query[k] === null) delete query[k];
  if (!("page" in perubahan)) delete query.page;
  router.replace({ query });
}
watch(q, (v) => {
  clearTimeout(timer);
  if (v.trim() !== filter.value.q) timer = setTimeout(() => ubah({ q: v.trim() }), 300);
});
watch(() => filter.value.q, (v) => { if (q.value !== v) q.value = v; });
onBeforeUnmount(() => { clearTimeout(timer); requestId++; });
const reset = () => {
  clearTimeout(timer);
  q.value = "";
  router.replace({ query: {} });
};
</script>

<template>
  <section class="container katalog-page">
    <div class="page-head">
      <div>
        <p v-if="gratisHalaman" class="eyebrow"><Ikon nama="gift" />Give It Forward</p>
        <p v-else class="eyebrow">Jelajah</p>
        <h1 style="font-size: clamp(2rem, 4vw, 3rem); margin-top: 8px">
          {{ gratisHalaman ? "Barang gratis dari orang yang pernah memakainya" : "Barang preloved dengan kondisi jelas" }}
        </h1>
        <p class="muted">
          {{ gratisHalaman ? "Ajukan permintaan dengan alasan singkat. Pemberi memilih satu penerima. Penerima biasanya menanggung ongkir atau mengambil sendiri." : "Baca kartu kondisinya dulu, baru putuskan." }}
        </p>
      </div>
      <template v-if="gratisHalaman">
        <RouterLink v-if="adalahPenjual()" class="btn btn-tag" :to="{ path: '/toko/barang/baru', query: { jenis: 'gratis' } }"><Ikon nama="gift" />Beri barang gratis</RouterLink>
        <RouterLink v-else-if="!sesi.pengguna" class="btn btn-2" to="/daftar-penjual">Saya ingin memberi</RouterLink>
      </template>
    </div>

    <div class="toolbar">
      <div class="toolbar-row" :class="{ 'toolbar-gratis': gratisHalaman }">
        <div class="search">
          <label class="sr-only" for="q">Cari barang</label>
          <Ikon nama="search" />
          <input id="q" v-model="q" type="search" placeholder="Cari nama barang atau toko" />
        </div>
        <div>
          <label class="sr-only" for="f-grade">Kondisi</label>
          <select id="f-grade" :value="filter.grade" @change="ubah({ grade: $event.target.value })">
            <option value="">Semua kondisi</option>
            <option v-for="g in kat?.grade || []" :key="g.nilai" :value="g.nilai">{{ g.nilai }}</option>
          </select>
        </div>
        <div v-if="!gratisHalaman">
          <label class="sr-only" for="f-jenis">Jenis</label>
          <select id="f-jenis" :value="filter.jenis" @change="ubah({ jenis: $event.target.value })">
            <option value="">Dijual dan gratis</option>
            <option value="jual">Dijual</option>
            <option value="gratis">Gratis</option>
          </select>
        </div>
        <div v-if="!gratisHalaman" class="filter-urut">
          <label class="sr-only" for="f-urut">Urutkan</label>
          <select id="f-urut" :value="filter.urut" @change="ubah({ urut: $event.target.value })">
            <option value="baru">Terbaru</option>
            <option value="murah">Harga terendah</option>
            <option value="mahal">Harga tertinggi</option>
            <option value="hemat">Hemat terbanyak</option>
          </select>
        </div>
      </div>
      <p v-if="galatKategori" role="alert" class="filter-error">Kategori belum dapat dimuat. <button type="button" class="btn btn-2 btn-sm" @click="muatFilter">Coba lagi</button></p>
      <div class="chips" role="group" aria-label="Kategori">
        <button type="button" class="chip" :aria-pressed="!filter.kategori" @click="ubah({ kategori: '' })">Semua</button>
        <button v-for="k in kat?.kategori || []" :key="k.kode" type="button" class="chip" :aria-pressed="filter.kategori === k.kode" @click="ubah({ kategori: k.kode })">{{ k.label }}</button>
      </div>
    </div>

    <div aria-live="polite">
      <div v-if="memuat" class="loading" role="status">Memuat barang…</div>
      <StatusKosong v-else-if="galat" ikon="alert" judul="Barang tidak dapat dimuat" :pesan="galat">
        <button class="btn btn-2" type="button" @click="cobaLagi">Coba lagi</button>
      </StatusKosong>
      <template v-else>
        <div class="result-line"><span>{{ meta?.jumlah ?? 0 }} barang ditemukan<span v-if="filter.q"> untuk “{{ filter.q }}”</span></span><button v-if="filterAktif" class="btn btn-2 btn-sm" type="button" @click="reset">Hapus filter</button></div>
        <StatusKosong v-if="!daftar.length" ikon="search" judul="Belum ada barang yang cocok" pesan="Coba kata kunci lain atau hapus filter.">
          <button class="btn btn-2" type="button" @click="reset">Tampilkan semua</button>
        </StatusKosong>
        <template v-else>
          <div class="catalog"><KartuBarang v-for="b in daftar" :key="b.id" :barang="b" /></div>
          <Paginasi :meta="meta" @ubah="(p) => ubah({ page: p })" />
        </template>
      </template>
    </div>
  </section>
</template>


<style scoped>
.katalog-page .toolbar { border-radius: 12px; padding: 14px; }
.toolbar-gratis { grid-template-columns: minmax(0, 2fr) minmax(0, 1fr); }
.filter-error { color: var(--bad); font-size: .85rem; }
.katalog-page :deep(.kartu) { border-radius: 12px; box-shadow: none; }
.katalog-page :deep(.kartu-vis) { aspect-ratio: 1 / 1; }
.katalog-page :deep(.harga) { margin-top: auto; flex-wrap: wrap; gap: 4px 8px; }
.katalog-page :deep(.kartu h3) { overflow-wrap: anywhere; }
.katalog-page :deep(.kartu-top) { flex-wrap: wrap; }
.katalog-page :deep(.kartu-vis .pill.tag) { top: auto; bottom: 8px; right: 8px; left: 8px; width: fit-content; max-width: calc(100% - 16px); white-space: normal; }
.katalog-page :deep(.kartu-vis .art-label) { top: 42px; bottom: auto; }
@media (max-width: 900px) {
  .filter-urut { grid-column: 1 / -1; }
  .toolbar-gratis > div:last-child { grid-column: 1 / -1; }
}
@media (max-width: 640px) {
  .katalog-page .catalog { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10px; }
  .katalog-page :deep(.kartu-body) { padding: 10px; gap: 5px; }
  .katalog-page :deep(.kartu h3) { font-size: .9rem; }
  .katalog-page :deep(.kartu .meta) { font-size: .75rem; overflow-wrap: anywhere; }
  .katalog-page :deep(.kartu-vis .pill) { font-size: .66rem; padding: 4px 7px; }
  .katalog-page :deep(.harga b) { font-size: 1rem; }
  .katalog-page .chips { flex-wrap: nowrap; overflow-x: auto; padding-bottom: 4px; }
  .katalog-page .chip { flex: none; }
}
@media (max-width: 340px) { .katalog-page .catalog { grid-template-columns: 1fr; } }
</style>
