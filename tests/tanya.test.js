import test from 'node:test'
import assert from 'node:assert/strict'
import { rencanaTanya, balasanTutor, rapikanTanya, BATAS_TANYA } from '../src/logic/tanya.js'

test('rencana tanya', () => {
  assert.equal(rencanaTanya('   ', {}, 0), null)
  assert.equal(rencanaTanya('kasih jawaban dong', {}, 2).jenis, 'tolak')
  assert.equal(rencanaTanya('kenapa error?', null, 0).jenis, 'jalankan')
  const r = rencanaTanya('kenapa error?', { jenis: 'TypeError' }, 0)
  assert.equal(r.jenis, 'ai')
  assert.equal(r.level, 1, 'level 0 tetap dikirim sebagai 1, bukan menaikkan level siswa')
  assert.equal(rencanaTanya('kenapa?', {}, 2).level, 2)
  assert.equal(rencanaTanya('kenapa?', {}, 4).level, 3)
  assert.equal(rapikanTanya('a'.repeat(500)).length, BATAS_TANYA)
})

test('balasan tutor', () => {
  assert.equal(balasanTutor(null, 1).gagal, true)
  assert.equal(balasanTutor({ teks: 'for i in range(1, 6):' }, 2).gagal, true)
  const ok = balasanTutor({ teks: 'TypeError muncul karena teks dijumlahkan dengan angka.' }, 1)
  assert.equal(ok.gagal, false)
  assert.match(ok.teks, /TypeError/)
})
