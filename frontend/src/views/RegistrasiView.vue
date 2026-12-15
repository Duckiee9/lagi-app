<script setup>
import { reactive, ref } from "vue";
import { RouterLink, useRouter } from "vue-router";
import { kirim } from "../lib/api.js";
import PilihPeran from "../components/PilihPeran.vue";
import { masuk } from "../lib/session.js";

const router = useRouter();
const f = reactive({ namaLengkap: "", email: "", kataSandi: "" });
const galat = ref("");
const proses = ref(false);
const lihatSandi = ref(false);
const emailValid = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) && v.trim().length <= 254;

async function daftar() {
  galat.value = "";
  if (f.namaLengkap.trim().replace(/\s+/g, " ").length < 2 || f.namaLengkap.trim().length > 100) { galat.value = "Nama lengkap harus 2–100 karakter."; return; }
  if (!emailValid(f.email)) { galat.value = "Format email tidak valid."; return; }
  if (f.kataSandi.length < 6 || f.kataSandi.length > 128) { galat.value = "Kata sandi harus 6–128 karakter."; return; }
  proses.value = true;
  try {
    await kirim("/auth/registrasi", { namaLengkap: f.namaLengkap, email: f.email, kataSandi: f.kataSandi });
    await masuk(f.email.trim(), f.kataSandi);
    router.push("/");
  } catch (e) {
    galat.value = e.message;
  } finally {
    proses.value = false;
  }
}
</script>

<template>
  <div class="container">
    <div class="auth">
      <div class="auth-card">
        <div>
          <PilihPeran aktif="pembeli" />
          <p class="eyebrow" style="margin-top: 18px">Daftar sebagai <b>pembeli</b></p><h1 style="font-size: 2rem; margin-top: 8px">Buat akun pembeli</h1>
        </div>
        <form novalidate style="display: grid; gap: 14px" @submit.prevent="daftar">
          <div class="field"><label for="r-nama">Nama lengkap</label><input id="r-nama" v-model="f.namaLengkap" type="text" autocomplete="name" required /></div>
          <div class="field"><label for="r-email">Email</label><input id="r-email" v-model="f.email" type="email" autocomplete="email" required /></div>
          <div class="field">
            <label for="r-sandi">Kata sandi</label>
            <div class="sandi-field"><input id="r-sandi" v-model="f.kataSandi" :type="lihatSandi ? 'text' : 'password'" autocomplete="new-password" minlength="6" aria-describedby="r-sandi-h" required /><button type="button" class="sandi-toggle" :aria-pressed="lihatSandi" @click="lihatSandi = !lihatSandi">{{ lihatSandi ? "Sembunyikan" : "Lihat" }}</button></div>
            <span id="r-sandi-h" class="hint">Minimal 6 karakter.</span>
          </div>
          <p v-if="galat" role="alert" style="color: var(--bad); font-weight: 600">{{ galat }}</p>
          <button class="btn btn-wide" type="submit" :disabled="proses">{{ proses ? "Memproses…" : "Daftar" }}</button>
        </form>
        <p class="muted">Sudah punya akun? <RouterLink to="/masuk">Masuk</RouterLink>. Ingin berjualan? <RouterLink to="/daftar-penjual">Daftar sebagai penjual</RouterLink>.</p>
      </div>
    </div>
  </div>
</template>

<style scoped>
.sandi-field { display: flex; gap: 6px; align-items: center; }
.sandi-field input { min-width: 0; flex: 1; }
.sandi-toggle { min-height: 44px; padding: 0 10px; border: 1px solid var(--line); border-radius: 8px; color: var(--brand); background: var(--surface); font: inherit; font-size: .82rem; cursor: pointer; }
</style>
