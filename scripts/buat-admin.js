// Membuat akun admin (atau mengganti kata sandi admin yang sudah ada).
// Pakai (PowerShell): $env:ADMIN_PASSWORD="kata-sandi-15-karakter+"; npm run admin:buat -- admin@situs.com "Nama Admin"
// Pakai (bash):       ADMIN_PASSWORD="..." npm run admin:buat -- admin@situs.com "Nama Admin"
import bcrypt from 'bcryptjs';
import { authConfig } from '../src/config/auth.js';
import { pool } from './_koneksi.js';

const [email, nama = 'Admin LAGI.'] = process.argv.slice(2);
const sandi = process.env.ADMIN_PASSWORD || '';
if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email) || sandi.length < authConfig.sandiMin) {
  console.error(`Pakai: ADMIN_PASSWORD=<min ${authConfig.sandiMin} karakter> npm run admin:buat -- <email> ["Nama"]`);
  process.exit(1);
}
const hash = await bcrypt.hash(sandi, authConfig.bcryptCost);
const ada = (await pool.query('SELECT id, peran FROM pengguna WHERE email = lower($1)', [email])).rows[0];
if (ada && ada.peran !== 'admin') {
  console.error(`Email itu sudah dipakai akun ${ada.peran}. Pakai email lain untuk admin.`);
  process.exit(1);
}
if (ada) {
  await pool.query('UPDATE pengguna SET kata_sandi_hash = $2, versi_token = versi_token + 1 WHERE id = $1', [ada.id, hash]);
  console.log(`Kata sandi admin ${email} diperbarui.`);
} else {
  await pool.query("INSERT INTO pengguna (nama_lengkap, email, peran, kata_sandi_hash) VALUES ($1, lower($2), 'admin', $3)", [nama, email, hash]);
  console.log(`Admin ${email} dibuat.`);
}
await pool.end();
