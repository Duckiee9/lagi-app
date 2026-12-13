-- LAGI. — migrasi untuk database yang SUDAH berisi data (tanpa menghapus apa pun).
-- Menambah peran 'admin' dan kolom catatan verifikasi toko.
-- Jalankan sekali: psql -d lagi -f database/05_migrasi_admin.sql  (atau lewat Query Tool pgAdmin)
-- Database baru tidak perlu ini: 01_schema.sql sudah memuatnya.
BEGIN;

DO $$
DECLARE nama TEXT;
BEGIN
  SELECT conname INTO nama FROM pg_constraint
   WHERE conrelid = 'pengguna'::regclass AND contype = 'c' AND pg_get_constraintdef(oid) LIKE '%peran%';
  IF nama IS NOT NULL THEN EXECUTE format('ALTER TABLE pengguna DROP CONSTRAINT %I', nama); END IF;
END $$;
ALTER TABLE pengguna ADD CONSTRAINT ck_pengguna_peran CHECK (peran IN ('pembeli', 'penjual', 'admin'));

ALTER TABLE toko ADD COLUMN IF NOT EXISTS catatan_verifikasi VARCHAR(300);
ALTER TABLE toko ADD COLUMN IF NOT EXISTS diverifikasi_pada TIMESTAMPTZ;
ALTER TABLE toko DROP CONSTRAINT IF EXISTS ck_toko_ditolak;
ALTER TABLE toko ADD CONSTRAINT ck_toko_ditolak CHECK (
  status_verifikasi <> 'ditolak' OR char_length(btrim(COALESCE(catatan_verifikasi, ''))) >= 5
);

COMMIT;
