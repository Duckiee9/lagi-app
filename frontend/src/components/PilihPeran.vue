<script setup>
import { RouterLink } from "vue-router";
import Ikon from "./Ikon.vue";
defineProps({ aktif: { type: String, required: true } });
</script>

<template>
  <nav class="peran-pilih" aria-label="Jenis akun">
    <RouterLink to="/daftar" class="peran" :class="{ on: aktif === 'pembeli' }" :aria-current="aktif === 'pembeli' ? 'page' : undefined">
      <Ikon nama="bag" /><span><b>Pembeli</b><small>Belanja dan minta barang gratis</small></span>
    </RouterLink>
    <RouterLink to="/daftar-penjual" class="peran" :class="{ on: aktif === 'penjual' }" :aria-current="aktif === 'penjual' ? 'page' : undefined">
      <Ikon nama="store" /><span><b>Penjual</b><small>Jual atau berikan barang</small></span>
    </RouterLink>
  </nav>
</template>
