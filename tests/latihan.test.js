import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { parseLokasiError, nilaiTebakBaris, bandingkanKeluaran, formatBarisSpasi } from '../src/logic/latihan.js'

const errorRamah = JSON.parse(readFileSync(new URL('../src/data/errorRamah.json', import.meta.url), 'utf8'))

test('parseLokasiError Python membaca field baris', () => {
  const loc = parseLokasiError('python', { error: 'SyntaxError: invalid syntax', baris: 3 })
  assert.deepEqual(loc, { baris: 3, kolom: null, pesan: 'SyntaxError: invalid syntax' })
  assert.equal(parseLokasiError('python', { lolos: true, baris: 3 }), null)
  assert.equal(parseLokasiError('python', { timeout: true, baris: 3 }), null)
  assert.equal(parseLokasiError('python', { error: 'NameError: x', baris: null }), null)
})

test('parseLokasiError C membaca pola gcc file:baris:kolom: error', () => {
  const err = "prog.c: In function 'main':\nprog.c:5:12: error: expected ';' before 'return'"
  assert.deepEqual(parseLokasiError('c', { error: err }), {
    baris: 5,
    kolom: 12,
    pesan: "expected ';' before 'return'",
  })
  const errTanpaKolom = 'prog.c:8: fatal error: missing.h: No such file'
  assert.deepEqual(parseLokasiError('c', { error: errTanpaKolom }), {
    baris: 8,
    kolom: null,
    pesan: 'missing.h: No such file',
  })
  assert.equal(parseLokasiError('c', { error: '' }), null)
})

test('nilaiTebakBaris mengembalikan Tepat, Dekat, atau Bukan di sini', () => {
  assert.equal(nilaiTebakBaris(4, [4]).status, 'tepat')
  assert.equal(nilaiTebakBaris(4, [4]).label, 'Tepat')
  assert.equal(nilaiTebakBaris(3, [4]).status, 'dekat')
  assert.equal(nilaiTebakBaris(5, [4]).label, 'Dekat')
  assert.equal(nilaiTebakBaris(1, [4]).status, 'bukan')
  assert.equal(nilaiTebakBaris(1, [4]).label, 'Bukan di sini')
})

test('bandingkanKeluaran dan formatBarisSpasi menandai beda spasi dan baris kosong', () => {
  const rows = bandingkanKeluaran('10 \n\n20', '10\n15\n20')
  assert.equal(rows.length, 3)
  assert.equal(rows[0].sama, false)
  assert.equal(rows[0].catatan, 'beda spasi')
  assert.equal(rows[1].catatan, 'baris kosong')
  assert.equal(rows[2].sama, true)
  assert.equal(formatBarisSpasi('a b'), 'a·b')
  assert.equal(formatBarisSpasi(''), '(baris kosong)')
  assert.equal(formatBarisSpasi(null), '(tidak ada baris)')
})

test('errorRamah memuat jenis error utama tanpa contoh perbaikan', () => {
  for (const k of ['SyntaxError', 'IndentationError', 'NameError', 'TypeError', 'InfiniteLoop', 'CompileError', 'Logika']) {
    assert.ok(typeof errorRamah[k] === 'string' && errorRamah[k].length > 10)
    assert.equal(/```/.test(errorRamah[k]), false)
  }
})
