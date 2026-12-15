<script setup>
import { computed, onMounted, onUnmounted, ref } from "vue";
import { RouterLink } from "vue-router";
import Ikon from "../components/Ikon.vue";
import HonestCard from "../components/HonestCard.vue";
import KartuBarang from "../components/KartuBarang.vue";
import JudulBagian from "../components/JudulBagian.vue";
import TepiSobek from "../components/TepiSobek.vue";
import VisualBarang from "../components/VisualBarang.vue";
import { ambil } from "../lib/api.js";
import { num, rp } from "../lib/format.js";
import { useKategori, muatKategori } from "../composables/useKategori.js";
import StatusKosong from "../components/StatusKosong.vue";

const { data: kategori } = useKategori();

const terbaru = ref([]);
const gratis = ref([]);
const heroJual = ref([]); // barang untuk hero: yang berfoto didahulukan
const heroGratis = ref([]);
const utamakanFoto = (daftar) => [...daftar.filter((b) => b.adaFoto), ...daftar.filter((b) => !b.adaFoto)].slice(0, 3);
const platform = ref(null);
const slide = ref(0);
const tabAktif = ref("");
const contoh = ref({}); // kode kategori -> detail barang (kartu contoh)
const memuatContoh = ref(false);
const memuatBeranda = ref(true);
const galatJual = ref(false);
const galatGratis = ref(false);
const galatDampak = ref(false);
const galatContoh = ref(false);

async function muatBeranda() {
  if (memuatBeranda.value && sudahMemuat) return;
  sudahMemuat = true;
  memuatBeranda.value = true;
  muatKategori().catch(() => {});
  const [a, b, c] = await Promise.allSettled([
    ambil("/barang", { jenis: "jual", limit: 24, urut: "baru" }),
    ambil("/barang", { jenis: "gratis", limit: 12, urut: "baru" }),
    ambil("/dashboard/platform"),
  ]);
  galatJual.value = a.status === "rejected";
  galatGratis.value = b.status === "rejected";
  galatDampak.value = c.status === "rejected";
  const jual = (a.value || []).filter((x) => x.status === "aktif");
  const beri = (b.value || []).filter((x) => x.status === "aktif");
  terbaru.value = jual.slice(0, 4);
  gratis.value = beri.slice(0, 3);
  heroJual.value = utamakanFoto(jual);
  heroGratis.value = utamakanFoto(beri);
  platform.value = c.value || null;
  // Kartu contoh pertama: dari barang terbaru bila ada.
  const awal = terbaru.value[0] || gratis.value[0];
  if (awal) await pilihTab(awal.kategori);
  memuatBeranda.value = false;
}
let sudahMemuat = false;
onMounted(muatBeranda);

async function pilihTab(kode) {
  tabAktif.value = kode;
  if (contoh.value[kode]) return;
  memuatContoh.value = true;
  galatContoh.value = false;
  try {
    const daftar = await ambil("/barang", { kategori: kode, limit: 1, urut: "baru" });
    if (daftar[0]) contoh.value = { ...contoh.value, [kode]: await ambil(`/barang/${daftar[0].id}`) };
  } catch {
    galatContoh.value = true;
  } finally {
    memuatContoh.value = false;
  }
}
const kartuContoh = computed(() => contoh.value[tabAktif.value] || null);

// Kartu 3D: miring mengikuti kursor. Di layar sentuh kartu hanya melayang pelan (CSS).
function miring(e) {
  if (e.pointerType === "touch") return;
  const el = e.currentTarget;
  const r = el.getBoundingClientRect();
  const x = (e.clientX - r.left) / r.width - 0.5;
  const y = (e.clientY - r.top) / r.height - 0.5;
  el.style.setProperty("--ry", `${(x * 12).toFixed(2)}deg`);
  el.style.setProperty("--rx", `${(-y * 9).toFixed(2)}deg`);
  el.style.setProperty("--gx", `${((x + 0.5) * 100).toFixed(0)}%`);
  el.classList.add("aktif");
}
function lurus(e) {
  const el = e.currentTarget;
  el.style.setProperty("--ry", "0deg");
  el.style.setProperty("--rx", "0deg");
  el.classList.remove("aktif");
}


// Tiga slide hero; slide ber-data hanya ditampilkan bila datanya ada.
const slides = computed(() => {
  const daftar = [];
  daftar.push({ judul: ["Barang Lama,", "Cerita Baru"], teks: "Temukan fashion, elektronik, dan barang rumah tangga preloved dengan kondisi yang ditulis apa adanya.", cta: { label: "Jelajahi Barang", to: "/jelajah", ikon: "tag" }, jenis: "produk", item: heroJual.value });
  daftar.push({ judul: ["Kondisi Jelas,", "Tanpa Tebak"], teks: "Setiap barang punya Honest Condition Card: atribut kondisi, bagian yang bercacat, dan skor kesesuaian penjual.", cta: { label: "Lihat Contoh Kartu", to: terbaru.value[0] ? `/barang/${terbaru.value[0].id}` : "/jelajah", ikon: "shield" }, jenis: "kartu", item: kartuContoh.value ? [kartuContoh.value] : [] });
  daftar.push({ judul: ["Beri Lagi,", "Berbagi Lagi"], teks: "Punya barang yang masih layak? Berikan gratis lewat Give It Forward dan pilih sendiri penerimanya.", cta: { label: "Lihat Barang Gratis", to: "/gratis", ikon: "gift" }, jenis: "produk", item: heroGratis.value });
  return daftar;
});
const s = computed(() => slides.value[slide.value]);
const JEDA_SLIDE = 4000;
const hero = ref(null);
const sedangBerputar = ref(false);
const siklusPutaran = ref(0);
let timer;
let preferensiGerak;

function aturPutaran() {
  clearTimeout(timer);
  sedangBerputar.value = !document.hidden &&
    !preferensiGerak?.matches &&
    !hero.value?.querySelector(":focus-visible");

  if (sedangBerputar.value) {
    siklusPutaran.value++;
    timer = setTimeout(() => geser(1), JEDA_SLIDE);
  }
}

function aturPutaranSetelahFokus(event) {
  if (!hero.value.contains(event.relatedTarget)) queueMicrotask(() => {
    if (hero.value) aturPutaran();
  });
}

function pilihSlide(indeks) {
  slide.value = indeks;
  aturPutaran();
}

function geser(arah) {
  pilihSlide((slide.value + arah + slides.value.length) % slides.value.length);
}

onMounted(() => {
  preferensiGerak = window.matchMedia("(prefers-reduced-motion: reduce)");
  preferensiGerak.addEventListener("change", aturPutaran);
  document.addEventListener("visibilitychange", aturPutaran);
  aturPutaran();
});

onUnmounted(() => {
  clearTimeout(timer);
  preferensiGerak?.removeEventListener("change", aturPutaran);
  document.removeEventListener("visibilitychange", aturPutaran);
});
</script>

<template>
  <section
    ref="hero"
    class="hero2"
    aria-roledescription="carousel"
    aria-label="Sorotan LAGI."
    @focusin="aturPutaran"
    @focusout="aturPutaranSetelahFokus"
  >
    <svg class="hero-leaf" viewBox="0 0 120 120" aria-hidden="true">
      <path d="M60 8c30 14 44 40 30 72-8 18-22 28-30 32-8-4-22-14-30-32C16 48 30 22 60 8Z" fill="#b8651f" />
      <path d="M60 22v88M60 48l-18-12M60 66l22-14M60 84l-20-12" stroke="#7d3f0f" stroke-width="2" fill="none" opacity=".7" />
    </svg>
    <button class="hero-arrow l" type="button" aria-label="Slide sebelumnya" @click="geser(-1)"><Ikon nama="back" /></button>
    <button class="hero-arrow r" type="button" aria-label="Slide berikutnya" @click="geser(1)"><Ikon nama="arrow" /></button>
    <div class="container">
      <div class="hero-stage" :aria-live="sedangBerputar ? 'off' : 'polite'">
        <div :key="`copy-${slide}`" class="hero-copy hero-slide-content">
          <h1>{{ s.judul[0] }}<br />{{ s.judul[1] }}</h1>
          <p>{{ s.teks }}</p>
          <RouterLink class="btn-lead" :to="s.cta.to"><span class="ic-c"><Ikon :nama="s.cta.ikon" /></span>{{ s.cta.label }}</RouterLink>
        </div>
        <div :key="`art-${slide}`" class="hero-art2 hero-slide-content" :class="{ 'hero-art-empty': !s.item.length }">
          <div v-if="!s.item.length" class="hero-fallback"><Ikon nama="bag" /><strong>Temukan barang layak pakai</strong><span>{{ memuatBeranda ? "Memuat pilihan barang…" : "Jelajahi katalog untuk menemukan pilihan lainnya." }}</span></div>
          <div v-if="s.jenis === 'kartu' && s.item[0]" class="hero-tag2">
            <HonestCard :barang="s.item[0]" ringkas>
              <template #visual><VisualBarang :barang="s.item[0]" /></template>
            </HonestCard>
          </div>
          <template v-else>
            <!-- Gambar sama persis dengan kartu katalog: foto bila ada, gambar barang bila belum. -->
            <RouterLink v-for="(b, n) in s.item" :key="b.id" class="art-item foto" :class="`a${n + 1}`" :to="`/barang/${b.id}`" :aria-label="`${b.nama}, buka halaman barang`">
              <VisualBarang :barang="b" />
              <span class="art-cap"><span>{{ b.nama }}</span><b>{{ b.jenisTransaksi === "gratis" ? "Gratis" : rp(b.hargaJual) }}</b></span>
            </RouterLink>
          </template>
        </div>
        <div class="hero-count" role="group" aria-label="Pilih slide">
          <template v-for="(_, n) in slides" :key="n">
            <button
              type="button"
              :class="{ on: n === slide }"
              :aria-label="`Slide ${n + 1}`"
              :aria-current="n === slide ? 'true' : undefined"
              @click="pilihSlide(n)"
            >0{{ n + 1 }}</button>
            <i v-if="n < slides.length - 1" aria-hidden="true">/</i>
          </template>
          <div class="hero-progress" aria-hidden="true">
            <span
              v-if="sedangBerputar"
              :key="siklusPutaran"
              :style="{ animationDuration: JEDA_SLIDE + 'ms' }"
            ></span>
          </div>
        </div>
      </div>
    </div>
    <TepiSobek :seed="3" />
  </section>

  <div class="container" style="margin-top: -8px">
    <div class="value-bar">
      <div><Ikon nama="bag" /><span><b>Harga lebih terjangkau</b><small>Hemat dari harga barang baru.</small></span></div>
      <div><Ikon nama="store" /><span><b>Barang lama jadi pemasukan</b><small>Jual yang tidak terpakai.</small></span></div>
      <div><Ikon nama="loop" /><span><b>Dipakai lagi, bukan dibuang</b><small>Kurangi limbah dan emisi.</small></span></div>
    </div>
  </div>

  <section class="section container">
    <JudulBagian sub="Cara kerja" judul="Tiga langkah sampai " deskripsi="Dari mengisi kartu kondisi sampai dampaknya tercatat.">
      <template #hl><span class="hl">pindah tangan</span></template>
    </JudulBagian>
    <div class="steps">
      <div class="step"><h3>Penjual mengisi kartu kondisi</h3><p>Pilih kategori, lalu isi atribut yang relevan: ukuran dan noda untuk pakaian, kesehatan baterai untuk elektronik. Cacat wajib ditulis.</p></div>
      <div class="step"><h3>Pembeli membaca, lalu memesan</h3><p>Pembeli membandingkan kartu antar barang, memilih serah terima, dan memesan. Penjual menerima atau menolak.</p></div>
      <div class="step"><h3>Barang pindah, dampak tercatat</h3><p>Pembeli menyatakan apakah barang sesuai kartu. Jawabannya membentuk skor kesesuaian penjual dan masuk ke Impact Dashboard.</p></div>
    </div>
  </section>

  <section class="section container">
    <div class="split wm">
      <div>
        <p class="eyebrow">Honest Condition Card</p>
        <h2 style="margin-top: 6px">Kondisi ditulis sesuai <span class="hl">jenis barangnya</span></h2>
        <svg class="leafd left" viewBox="0 0 70 20" aria-hidden="true"><path d="M0 14h26M44 14h26" fill="none" stroke="currentColor" stroke-width="1.5" /><path d="M35 15c-7-2-7-10 0-13 7 3 7 11 0 13Z" fill="currentColor" /></svg>
        <p class="muted" style="margin-top: 6px">Atribut berubah menurut kategori. Titik di sisi kanan menandai apakah bagian itu baik, ada catatan, atau cacat berarti.</p>
        <ul class="checks">
          <li><Ikon nama="check" /><span>Grade yang dipilih tidak boleh lebih tinggi dari hasil isian kondisi.</span></li>
          <li><Ikon nama="check" /><span>Bagian yang bercacat harus ditulis, dengan foto bila ada.</span></li>
          <li><Ikon nama="check" /><span>Skor kesesuaian penjual dihitung dari konfirmasi pembeli.</span></li>
        </ul>
      </div>
      <div>
        <div v-if="kartuContoh" class="kartu-3d" @pointermove="miring" @pointerleave="lurus">
          <div class="kartu-3d-in"><HonestCard :barang="kartuContoh" /></div>
        </div>
        <p v-else-if="memuatBeranda || memuatContoh" role="status">Memuat contoh kartu…</p>
        <StatusKosong v-else-if="galatContoh || galatJual || galatGratis" ikon="alert" judul="Contoh kartu belum dapat dimuat" pesan="Coba muat ulang data."><button class="btn btn-2" type="button" @click="tabAktif && galatContoh ? pilihTab(tabAktif) : muatBeranda()">Coba lagi</button></StatusKosong>
        <p v-else class="note-small">Belum ada barang untuk dijadikan contoh kartu.</p>
      </div>
    </div>
  </section>

  <section class="section container">
    <JudulBagian sub="Baru masuk" judul="Barang " deskripsi="Preloved pilihan dari penjual terverifikasi.">
      <template #hl><span class="hl">terbaru</span></template>
    </JudulBagian>
    <p v-if="memuatBeranda" role="status" class="loading">Memuat barang…</p>
    <StatusKosong v-else-if="galatJual" ikon="alert" judul="Barang terbaru gagal dimuat" pesan="Periksa koneksi, lalu coba kembali."><button class="btn btn-2" type="button" @click="muatBeranda">Coba lagi</button></StatusKosong>
    <StatusKosong v-else-if="!terbaru.length" judul="Belum ada barang jual" />
    <div v-else class="catalog"><KartuBarang v-for="b in terbaru" :key="b.id" :barang="b" /></div>
    <p style="text-align: center; margin-top: 28px"><RouterLink class="btn-lead out" to="/jelajah"><span class="ic-c"><Ikon nama="arrow" /></span>Lihat semua barang</RouterLink></p>
  </section>

  <section class="section container">
    <div class="band">
      <div>
        <p class="eyebrow">Give It Forward</p>
        <h2 style="margin-top: 6px">Tidak dipakai lagi? Beri ke yang butuh.</h2>
        <p>Berikan barang secara gratis. Calon penerima mengajukan permintaan dengan alasan singkat, lalu Anda memilih siapa yang menerima.</p>
        <RouterLink class="btn-lead" to="/gratis"><span class="ic-c"><Ikon nama="gift" /></span>Lihat barang gratis</RouterLink>
      </div>
      <p v-if="memuatBeranda" role="status">Memuat barang gratis…</p>
      <StatusKosong v-else-if="galatGratis" ikon="alert" judul="Barang gratis gagal dimuat"><button class="btn btn-2" type="button" @click="muatBeranda">Coba lagi</button></StatusKosong>
      <p v-else-if="!gratis.length">Belum ada barang gratis yang tersedia.</p>
      <div v-else class="catalog"><KartuBarang v-for="b in gratis" :key="b.id" :barang="b" /></div>
    </div>
  </section>

  <section class="section container">
    <JudulBagian sub="Impact Dashboard" judul="Yang sudah dipakai " deskripsi="Angka seluruh platform dari pesanan yang sudah selesai.">
      <template #hl><span class="hl">lagi</span> lewat LAGI.</template>
    </JudulBagian>
    <p v-if="memuatBeranda" role="status" class="loading">Memuat data dampak…</p>
    <StatusKosong v-else-if="galatDampak || !platform" ikon="alert" judul="Data dampak gagal dimuat"><button class="btn btn-2" type="button" @click="muatBeranda">Coba lagi</button></StatusKosong>
    <div v-else class="impact-strip">
      <div><b>{{ num(platform.ringkas.barangBerpindah) }}</b><small>barang berpindah tangan</small></div>
      <div><b>{{ num(platform.ringkas.digratiskan) }}</b><small>diberikan gratis</small></div>
      <div><b>{{ num(platform.dampak.beratKg, 1) }} kg</b><small>limbah dihindari (estimasi)</small></div>
      <div><b>{{ num(platform.dampak.emisiKgCo2e / 1000, 1) }} ton</b><small>CO₂e dihindari (estimasi)</small></div>
    </div>
    <p style="text-align: center; margin-top: 28px"><RouterLink class="btn-lead out" to="/dampak"><span class="ic-c"><Ikon nama="chart" /></span>Buka dashboard</RouterLink></p>
  </section>
</template>
