<script setup>
import { reactive, ref } from "vue";
import { RouterLink, useRouter } from "vue-router";
import { kirim } from "../lib/api.js";
import PilihPeran from "../components/PilihPeran.vue";
import { masuk } from "../lib/session.js";

const router = useRouter();
const f = reactive({ namaLengkap: "", email: "", kataSandi: "", namaToko: "", kota: "", nomorTelepon: "", bio: "" });
const galat = ref("");
const proses = ref(false);
const lihatSandi = ref(false);
const emailValid = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) && v.trim().length <= 254;

async function daftar() {
  galat.value = "";
  if (f.namaLengkap.trim().replace(/\s+/g, " ").length < 2 || f.namaLengkap.trim().length > 100) { galat.value = "Nama lengkap harus 2–100 karakter."; return; }
  if (!emailValid(f.email)) { galat.value = "Format email tidak valid."; return; }
  if (f.kataSandi.length < 6 || f.kataSandi.length > 128) { galat.value = "Kata sandi harus 6–128 karakter."; return; }
  if (f.namaToko.trim().length < 3 || f.namaToko.trim().length > 80) { galat.value = "Nama toko harus 3–80 karakter."; return; }
  if (f.kota.trim().length < 2 || f.kota.trim().length > 60) { galat.value = "Kota harus 2–60 karakter."; return; }
  if (!/^(\+62|0)8\d{7,12}$/.test(f.nomorTelepon.trim().replace(/[\s-]/g, ""))) { galat.value = "Gunakan nomor HP 08 atau +628 yang valid."; return; }
  if (f.bio.trim().length > 500) { galat.value = "Bio maksimal 500 karakter."; return; }
  proses.value = true;
  try {
    await kirim("/auth/registrasi-penjual", { ...f });
    await masuk(f.email.trim(), f.kataSandi);
    router.push("/toko/profil");
  } catch (e) {
    galat.value = e.message;
  } finally {
    proses.value = false;
  }
}
</script>

<template>
  <div class="container">
    <div class="auth" style="max-width: 640px">
      <div class="auth-card">
        <div>
          <PilihPeran aktif="penjual" />
          <p class="eyebrow" style="margin-top: 18px">Daftar sebagai <b>penjual</b></p>
          <h1 style="font-size: 2rem; margin-top: 8px">Mulai berjualan atau memberi</h1>
          <p class="muted">Toko baru perlu diverifikasi admin sebelum bisa menerbitkan barang.</p>
        </div>
        <form novalidate style="display: grid; gap: 14px" @submit.prevent="daftar">
          <div class="grid-2">
            <div class="field"><label for="p-nama">Nama lengkap</label><input id="p-nama" v-model="f.namaLengkap" type="text" autocomplete="name" required /></div>
            <div class="field"><label for="p-email">Email</label><input id="p-email" v-model="f.email" type="email" autocomplete="email" required /></div>
          </div>
          <div class="field">
            <label for="p-sandi">Kata sandi</label>
            <div class="sandi-field"><input id="p-sandi" v-model="f.kataSandi" :type="lihatSandi ? 'text' : 'password'" autocomplete="new-password" minlength="6" required /><button type="button" class="sandi-toggle" :aria-pressed="lihatSandi" @click="lihatSandi = !lihatSandi">{{ lihatSandi ? "Sembunyikan" : "Lihat" }}</button></div>
            <span class="hint">Minimal 6 karakter.</span>
          </div>
          <div class="grid-2">
            <div class="field"><label for="p-toko">Nama toko</label><input id="p-toko" v-model="f.namaToko" type="text" required /></div>
            <div class="field"><label for="p-kota">Kota</label><input id="p-kota" v-model="f.kota" type="text" required /></div>
          </div>
          <div class="field"><label for="p-telp">Nomor telepon</label><input id="p-telp" v-model="f.nomorTelepon" type="tel" inputmode="tel" placeholder="081234567890" autocomplete="tel" required /></div>
          <div class="field"><label for="p-bio">Tentang toko (opsional)</label><textarea id="p-bio" v-model="f.bio" maxlength="500" placeholder="Ceritakan singkat barang yang Anda jual atau berikan"></textarea></div>
          <p v-if="galat" role="alert" style="color: var(--bad); font-weight: 600">{{ galat }}</p>
          <button class="btn btn-wide" type="submit" :disabled="proses">{{ proses ? "Memproses…" : "Daftar sebagai penjual" }}</button>
        </form>
        <p class="muted">Sudah punya akun? <RouterLink to="/masuk">Masuk</RouterLink>.</p>
      </div>
    </div>
  </div>
</template>

<style scoped>
.sandi-field { display: flex; gap: 6px; align-items: center; }
.sandi-field input { min-width: 0; flex: 1; }
.sandi-toggle { min-height: 44px; padding: 0 10px; border: 1px solid var(--line); border-radius: 8px; color: var(--brand); background: var(--surface); font: inherit; font-size: .82rem; cursor: pointer; }
</style>
