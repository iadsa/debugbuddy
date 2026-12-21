import test from 'node:test'
import assert from 'node:assert/strict'
import { classifyError } from '../src/logic/classifyError.js'
import { nextHint, mintaJawaban, bocor } from '../src/logic/hintLadder.js'
import { awal, salah, benar, remedial } from '../src/logic/adaptRules.js'
test('klasifikasi', () => {
  assert.equal(classifyError('if nilai = 80:', { error: 'SyntaxError: x' }, {}).miskonsepsi, 'assign_vs_banding')
  assert.equal(classifyError('for i in range(1,5):', {}, {}).miskonsepsi, 'batas_range')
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
