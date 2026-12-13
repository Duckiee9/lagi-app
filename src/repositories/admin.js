import { pool } from '../db/pool.js';

const bentukToko = (r) => ({
  id: r.id, namaToko: r.nama_toko, kota: r.kota, bio: r.bio, nomorTelepon: r.nomor_telepon,
  statusVerifikasi: r.status_verifikasi, catatanVerifikasi: r.catatan_verifikasi,
  diverifikasiPada: r.diverifikasi_pada, dibuatPada: r.dibuat_pada,
  pemilik: { namaLengkap: r.nama_lengkap, email: r.email }, jumlahBarang: r.jumlah_barang,
});

const KOLOM = `
  t.id, t.nama_toko, t.kota, t.bio, t.nomor_telepon, t.status_verifikasi, t.catatan_verifikasi,
  t.diverifikasi_pada, t.dibuat_pada, p.nama_lengkap, p.email,
  (SELECT COUNT(*)::int FROM barang b WHERE b.toko_id = t.id) AS jumlah_barang`;
const DASAR = 'FROM toko t JOIN pengguna p ON p.id = t.pengguna_id';

export async function daftarToko(status, { limit, offset }) {
  const p = [];
  let where = '';
  if (status) { p.push(status); where = 'WHERE t.status_verifikasi = $1'; }
  const jumlah = (await pool.query(`SELECT COUNT(*)::int AS n ${DASAR} ${where}`, p)).rows[0].n;
  const { rows } = await pool.query(
    `SELECT ${KOLOM} ${DASAR} ${where}
      ORDER BY (t.status_verifikasi = 'menunggu') DESC, t.dibuat_pada DESC, t.id DESC LIMIT ${limit} OFFSET ${offset}`,
    p,
  );
  return { jumlah, baris: rows.map(bentukToko) };
}

export async function ambilToko(id, db = pool, kunci = false) {
  const { rows } = await db.query(`SELECT ${KOLOM} ${DASAR} WHERE t.id = $1 ${kunci ? 'FOR UPDATE OF t' : ''}`, [id]);
  return rows[0] ? bentukToko(rows[0]) : null;
}

// catatan hanya disimpan untuk penolakan; status akhir mencatat waktu keputusan.
export const ubahVerifikasi = (db, id, status, catatan) =>
  db.query(
    `UPDATE toko SET status_verifikasi = $2::text,
            catatan_verifikasi = CASE WHEN $2::text = 'ditolak' THEN $3::text ELSE NULL END,
            diverifikasi_pada = CASE WHEN $2::text = 'menunggu' THEN NULL ELSE CURRENT_TIMESTAMP END
      WHERE id = $1`,
    [id, status, catatan],
  );

export async function ringkasan() {
  const [pg, tk, br, ps] = await Promise.all([
    pool.query(`SELECT COUNT(*) FILTER (WHERE peran = 'pembeli')::int AS pembeli,
                       COUNT(*) FILTER (WHERE peran = 'penjual')::int AS penjual,
                       COUNT(*) FILTER (WHERE peran = 'admin')::int AS admin FROM pengguna`),
    pool.query(`SELECT COUNT(*) FILTER (WHERE status_verifikasi = 'menunggu')::int AS menunggu,
                       COUNT(*) FILTER (WHERE status_verifikasi = 'terverifikasi')::int AS terverifikasi,
                       COUNT(*) FILTER (WHERE status_verifikasi = 'ditolak')::int AS ditolak FROM toko`),
    pool.query(`SELECT COUNT(*) FILTER (WHERE status = 'aktif')::int AS aktif,
                       COUNT(*) FILTER (WHERE status = 'aktif' AND jenis_transaksi = 'gratis')::int AS gratis,
                       COUNT(*)::int AS total FROM barang`),
    pool.query(`SELECT COUNT(*) FILTER (WHERE status IN ('menunggu-konfirmasi','dikonfirmasi','siap'))::int AS berjalan,
                       COUNT(*) FILTER (WHERE status = 'selesai')::int AS selesai,
                       COUNT(*) FILTER (WHERE status IN ('dibatalkan','ditolak'))::int AS batal FROM pesanan`),
  ]);
  return { pengguna: pg.rows[0], toko: tk.rows[0], barang: br.rows[0], pesanan: ps.rows[0] };
}
