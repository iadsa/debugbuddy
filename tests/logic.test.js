import test from 'node:test'
import assert from 'node:assert/strict'
import { classifyError } from '../src/logic/classifyError.js'
import { nextHint, mintaJawaban, bocor } from '../src/logic/hintLadder.js'
import { awal, salah, benar, remedial } from '../src/logic/adaptRules.js'
import soal from '../src/data/soal.json' with { type: 'json' }
test('klasifikasi', () => {
  assert.equal(classifyError('if nilai = 80:', { error: 'SyntaxError: x' }, {}).miskonsepsi, 'assign_vs_banding')
  assert.equal(classifyError('for i in range(1,5):', {}, {}).miskonsepsi, 'batas_range')
})
test('klasifikasi C++', () => {
  const cpp = { bahasa: 'cpp', konsep: 'perulangan' }
  const err = e => ({ error: `prog.cc:2:23: error: ${e}\n    2 | int main(){}` })
  assert.equal(classifyError('', err("'umur' was not declared in this scope"), cpp).jenis, 'NameError')
  assert.equal(classifyError('', err("expected ';' before '}' token"), cpp).miskonsepsi, 'struktur_blok')
  assert.equal(classifyError('', err("no match for 'operator+' (operand types are 'std::string' and 'int')"), cpp).jenis, 'TypeError')
  assert.equal(classifyError('if (nilai = 80) { }', {}, cpp).miskonsepsi, 'assign_vs_banding')
  assert.equal(classifyError('for (int i = 1; i < n; i++) total += i;', {}, cpp).miskonsepsi, 'batas_range')
  assert.equal(classifyError('while (n > 0) { }', { timeout: true }, cpp).miskonsepsi, 'while_tanpa_pembaruan')
})
test('data soal', () => {
  for (const s of soal) {
    assert.ok(s.petunjuk.length === 4, `${s.id}: petunjuk harus 4 tingkat`)
    assert.ok(s.kasus.length > 0 && s.kasus.every(k => Array.isArray(k) && k.length === 2), `${s.id}: kasus`)
    assert.ok(s.id && s.judul && s.tugas && s.kode && s.konsep && s.level, `${s.id}: field`)
  }
  assert.ok(soal.some(s => s.bahasa === 'cpp'), 'ada soal C++')
})
test('A1 A2 A6', () => {
  assert.equal(nextHint({ level: 1, gagal: 1, gagalSaatHint: 1 }), 1)
  assert.equal(nextHint({ level: 3, gagal: 4, gagalSaatHint: 3 }), 4)
  assert.ok(mintaJawaban('kasih jawaban dong'))
  assert.ok(bocor('for i in range(1, 6):', 2))
})
test('A3 A4 A5', () => {
  let s = { ...awal, level: 2 }, r
  for (let i = 0; i < 3; i++) { r = salah(s, 'x'); s = r.state }
  assert.equal(r.materi, 'x'); assert.equal(s.level, 1)
  for (let i = 0; i < 3; i++) { r = benar(s, 0); s = r.state }
  assert.equal(s.level, 2)
  assert.deepEqual(remedial([{ konsep: 'list', benar: false }]), ['list'])
})
