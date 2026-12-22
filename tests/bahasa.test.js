import test from 'node:test'
import assert from 'node:assert/strict'
import { DAFTAR_BAHASA, gabungBahasa } from '../src/data/bahasa.js'

test('gabung daftar bahasa', () => {
  assert.equal(gabungBahasa(['C']), 'C')
  assert.equal(gabungBahasa(['C', 'Python']), 'C dan Python')
  assert.equal(gabungBahasa(['C', 'Python', 'Java']), 'C, Python, dan Java')
  assert.equal(gabungBahasa(DAFTAR_BAHASA), 'C dan Python')
})
