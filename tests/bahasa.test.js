import test from 'node:test'
import assert from 'node:assert/strict'
import { DAFTAR_BAHASA, SLIDE_HERO, gabungBahasa } from '../src/data/bahasa.js'

test('gabung daftar bahasa', () => {
  assert.equal(gabungBahasa(['C']), 'C')
  assert.equal(gabungBahasa(['C', 'Python']), 'C dan Python')
  assert.equal(gabungBahasa(['C', 'Python', 'Java']), 'C, Python, dan Java')
  assert.equal(gabungBahasa(DAFTAR_BAHASA), 'C dan Python')
})

test('slide hero C dan Python memakai soal yang sama', () => {
  assert.deepEqual(SLIDE_HERO.map(s => s.nama), ['C', 'Python'])
  for (const s of SLIDE_HERO) {
    assert.equal(s.tugas, SLIDE_HERO[0].tugas)
    assert.equal(s.keluaran, '10')
    assert.equal(s.harapan, '15')
    const baris = s.kode.split('\n')[s.barisSalah - 1]
    assert.match(baris, s.id === 'c' ? /for\s*\(/ : /range\(/)
  }
})
