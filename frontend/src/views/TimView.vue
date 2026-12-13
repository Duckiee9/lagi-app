<script setup>
import { computed, ref } from "vue";
import Ikon from "../components/Ikon.vue";
import { TIM } from "../lib/tim.js";

const pilihId = ref(TIM[0].id);
const terpilih = computed(() => TIM.find((a) => a.id === pilihId.value) || TIM[0]);
const inisial = (n) => n.split(/\s+/).map((k) => k[0]).slice(0, 2).join("").toUpperCase();
</script>

<template>
  <div class="container tim">
    <div class="page-head">
      <div>
        <p class="eyebrow"><Ikon nama="user" />Tim pengembang</p>
        <h1 style="font-size: clamp(2rem, 4vw, 3rem); margin-top: 8px">Profil tim</h1>
        <p class="muted">Orang-orang di balik perancangan, pengembangan, dan pengujian LAGI.</p>
      </div>
      <div class="tim-jumlah"><strong>{{ TIM.length }}</strong><span>anggota tim</span></div>
    </div>

    <article class="panel tim-utama" aria-live="polite">
      <img class="tim-foto" :src="terpilih.foto" :alt="`Foto ${terpilih.nama}`" loading="lazy" />
      <div class="tim-isi">
        <p class="eyebrow">Profil anggota</p>
        <h2>{{ terpilih.nama }}</h2>
        <p class="tim-tag">
          <span v-if="terpilih.nim" class="pill good">NIM {{ terpilih.nim }}</span>
          <span class="pill tag">{{ terpilih.peran }}</span>
        </p>
        <p class="tim-ringkas">{{ terpilih.ringkas }}</p>
        <h3>Jobdesk</h3>
        <ul class="checks tim-job">
          <li v-for="j in terpilih.jobdesk" :key="j"><Ikon class="ic" nama="check" /><span>{{ j }}</span></li>
        </ul>
        <p class="tim-fokus"><span v-for="f in terpilih.fokus" :key="f" class="pill">{{ f }}</span></p>
      </div>
    </article>

    <div class="tim-grid" role="list">
      <button v-for="a in TIM" :key="a.id" class="panel tim-kartu" :class="{ on: a.id === pilihId }" type="button" role="listitem" :aria-pressed="a.id === pilihId" @click="pilihId = a.id">
        <img class="tim-kecil" :src="a.foto" :alt="`Foto ${a.nama}`" loading="lazy" />
        <span class="tim-nama">{{ a.nama }}</span>
        <span class="tim-peran">{{ a.peran }}</span>
        <span class="tim-ringkas">{{ a.ringkas }}</span>
        <span class="note-small">{{ a.id === pilihId ? "Sedang ditampilkan" : "Klik untuk melihat" }}</span>
      </button>
    </div>
  </div>
</template>
