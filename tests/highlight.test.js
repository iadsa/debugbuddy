import test from 'node:test'
import assert from 'node:assert/strict'
import { tokenKode } from '../src/logic/highlight.js'

const gabung = tok => tok.map(t => t.teks).join('')

test('highlight Python mempertahankan teks asli', () => {
  const kode = 'umur = input()\nprint(umur + 1)  # komentar\ns = "#"'
  const tok = tokenKode(kode, 'python')
  assert.equal(gabung(tok), kode)
  assert.equal(tok.find(t => t.teks === 'input').jenis, 'bawaan')
  assert.equal(tok.find(t => t.teks === 'print').jenis, 'bawaan')
  assert.equal(tok.find(t => t.teks === '=').jenis, 'operator')
  assert.equal(tok.find(t => t.teks === '1').jenis, 'angka')
  assert.equal(tok.find(t => t.teks.startsWith('#')).jenis, 'komentar')
  assert.equal(tok.find(t => t.teks === '"#"').jenis, 'teks', 'tanda # di dalam string bukan komentar')
})

test('highlight C++ mempertahankan teks asli', () => {
  const kode = '#include <iostream>\nint main() { std::cout << "Besar"; }'
  const tok = tokenKode(kode, 'cpp')
  assert.equal(gabung(tok), kode)
  assert.equal(tok.find(t => t.teks.includes('#include')).jenis, 'prepro')
  assert.equal(tok.find(t => t.teks === '<iostream>').jenis, 'header')
  assert.equal(tok.find(t => t.teks === 'int').jenis, 'kata')
  assert.equal(tok.find(t => t.teks === 'main').jenis, 'fungsi')
  assert.equal(tok.find(t => t.teks === 'std').jenis, 'bawaan')
  assert.equal(tok.find(t => t.teks === '"Besar"').jenis, 'teks')
})
