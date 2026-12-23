import test from 'node:test'
import assert from 'node:assert/strict'
import { BUNYI_BAWAAN, rapikanPreferensi, volumeAkhir } from '../src/audio.js'

test('rapikanPreferensi memakai nilai bawaan dan membatasi 0-100', () => {
  assert.deepEqual(rapikanPreferensi(), BUNYI_BAWAAN)
  assert.deepEqual(rapikanPreferensi({ utama: -5, musik: 150, efek: 'x', musikBisu: 1 }), {
    utama: 0,
    musik: 100,
    efek: 0,
    musikBisu: true,
    efekBisu: false,
  })
})

test('volumeAkhir menggabungkan volume utama dengan volume jalur', () => {
  assert.ok(Math.abs(volumeAkhir(BUNYI_BAWAAN, 'musik') - 0.2) < 1e-9)
  assert.ok(Math.abs(volumeAkhir(BUNYI_BAWAAN, 'efek') - 0.64) < 1e-9)
  assert.equal(volumeAkhir({ ...BUNYI_BAWAAN, musikBisu: true }, 'musik'), 0)
  assert.equal(volumeAkhir({ ...BUNYI_BAWAAN, efekBisu: true }, 'efek'), 0)
  assert.equal(volumeAkhir({ ...BUNYI_BAWAAN, utama: 0 }, 'musik'), 0)
})
