import { transaksi } from '../db/transaksi.js';
import { galat, meta as buatMeta, paginasi } from '../lib/api.js';
import * as in_ from '../lib/input.js';
import * as repo from '../repositories/admin.js';

const STATUS = ['menunggu', 'terverifikasi', 'ditolak'];

export const ringkasan = () => repo.ringkasan();

export async function daftarToko(query) {
  const hal = paginasi(query, { limitDefault: 10, limitMaks: 50 });
  const status = STATUS.includes(query.status) ? query.status : '';
  const { jumlah, baris } = await repo.daftarToko(status, hal);
  return { data: baris, meta: buatMeta(jumlah, hal) };
}

export async function verifikasi(id, b) {
  const status = in_.pilihan(b.status, 'Status', STATUS);
  const catatan = status === 'ditolak' ? in_.teks(b.catatan, 'Alasan penolakan', { min: 5, maks: 300 }) : null;
  await transaksi(async (db) => {
    const t = await repo.ambilToko(id, db, true);
    if (!t) throw galat.tidakAda('Toko tidak ditemukan.', 'SHOP_NOT_FOUND');
    if (t.statusVerifikasi === status && status !== 'ditolak') {
      throw galat.konflik(`Toko sudah berstatus "${status}".`, 'INVALID_STATE');
    }
    await repo.ubahVerifikasi(db, id, status, catatan);
  });
  return repo.ambilToko(id);
}
