import test from 'node:test';
import assert from 'node:assert/strict';
import { wajibPeran, wajibPenjualTerverifikasi } from '../src/middleware/auth.js';
import * as in_ from '../src/lib/input.js';

function jalankanMiddleware(mw, user) {
  let diteruskan;
  mw({ user }, {}, (err) => {
    diteruskan = err ?? null;
  });
  return diteruskan;
}

test('wajibPeran mendukung satu atau beberapa peran', () => {
  const hanyaPembeli = wajibPeran('pembeli');
  assert.equal(jalankanMiddleware(hanyaPembeli, { peran: 'pembeli' }), null);
  assert.equal(jalankanMiddleware(hanyaPembeli, { peran: 'admin' })?.status, 403);

  const pelaku = wajibPeran('pembeli', 'penjual');
  assert.equal(jalankanMiddleware(pelaku, { peran: 'pembeli' }), null);
  assert.equal(jalankanMiddleware(pelaku, { peran: 'penjual' }), null);
  assert.equal(jalankanMiddleware(pelaku, { peran: 'admin' })?.status, 403);
});

test('wajibPenjualTerverifikasi menolak penjual belum terverifikasi', () => {
  assert.equal(jalankanMiddleware(wajibPenjualTerverifikasi, { peran: 'penjual', statusVerifikasi: 'terverifikasi' }), null);
  assert.equal(jalankanMiddleware(wajibPenjualTerverifikasi, { peran: 'penjual', statusVerifikasi: 'menunggu' })?.code, 'PROVIDER_NOT_VERIFIED');
  assert.equal(jalankanMiddleware(wajibPenjualTerverifikasi, { peran: 'pembeli' })?.status, 403);
});

test('telepon menerima nomor rumah/kode area dan format 62', () => {
  assert.equal(in_.telepon('021-7654-321'), '0217654321');
  assert.equal(in_.telepon('628123456789'), '628123456789');
});
