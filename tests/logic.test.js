import test from 'node:test'
import assert from 'node:assert/strict'
import { classifyError } from '../src/logic/classifyError.js'
import { nextHint, mintaJawaban, bocor } from '../src/logic/hintLadder.js'
import { awal, salah, benar, remedial } from '../src/logic/adaptRules.js'
import { statusSoal, jumlahSelesai } from '../src/logic/kemajuan.js'

test('klasifikasi Python', () => {
  assert.equal(classifyError('if nilai = 80:', { error: 'SyntaxError: x' }, {}).miskonsepsi, 'assign_vs_banding')
  assert.equal(classifyError('for i in range(1,5):', {}, {}).miskonsepsi, 'batas_range')
  assert.equal(classifyError('x = int(input())', { error: 'NameError: x' }, { konsep: 'dasar' }).miskonsepsi, 'variabel_belum_dibuat')
})

test('klasifikasi C', () => {
  const c = { bahasa: 'c', konsep: 'perulangan' }
  const err = e => ({ error: `prog.c:2:23: error: ${e}\n    2 | int main(){}` })
  assert.equal(classifyError('', err("'umur' undeclared (first use in this function)"), c).jenis, 'NameError')
  assert.equal(classifyError('', err("'umur' undeclared (first use in this function)"), c).miskonsepsi, 'variabel_belum_dibuat')
  assert.equal(classifyError('', err("expected ';' before 'return'"), c).jenis, 'SyntaxError')
  assert.equal(classifyError('', err("expected ';' before 'return'"), c).miskonsepsi, 'titik_koma')
  assert.equal(classifyError('', err("format '%d' expects argument of type 'int', but argument 2 has type 'double'"), c).jenis, 'TypeError')
  assert.equal(classifyError('', err("format '%d' expects argument of type 'int', but argument 2 has type 'double'"), c).miskonsepsi, 'printf_format')
  assert.equal(classifyError('', err("implicit declaration of function 'luasLingkaran'"), c).jenis, 'NameError')
  assert.equal(classifyError('', err("implicit declaration of function 'luasLingkaran'"), c).miskonsepsi, 'prototipe_fungsi')
  assert.equal(classifyError('', err("implicit declaration of function 'printf'"), c).miskonsepsi, 'include_stdio')
  assert.equal(classifyError('', err('missing terminating " character'), c).miskonsepsi, 'kutip_teks')
  assert.equal(classifyError('', err('#include expects "FILENAME" or <FILENAME>'), c).miskonsepsi, 'include_stdio')
  assert.equal(classifyError('', err("void value not ignored as it ought to be"), c).miskonsepsi, 'void_fungsi')
  assert.equal(classifyError('', err("conflicting types for 'luasLingkaran'"), c).miskonsepsi, 'prototipe_fungsi')
  assert.equal(classifyError('if (nilai = 80) { }', {}, c).miskonsepsi, 'assign_vs_banding')
  assert.equal(classifyError('for (i = 1; i < n; i++) total += i;', {}, c).miskonsepsi, 'batas_for')
  assert.equal(classifyError('while (n > 0) { }', { timeout: true }, c).miskonsepsi, 'while_tanpa_pembaruan')
  assert.equal(classifyError('printf("%d", x);', {}, { bahasa: 'c', konsep: 'printf_format' }).miskonsepsi, 'printf_format')
})

test('klasifikasi gangguan jaringan dan runtime C', () => {
  const c = { bahasa: 'c', konsep: 'perulangan' }
  const jaringan = classifyError('', { error: 'Gagal menghubungi server kompilasi C (butuh internet).' }, c)
  assert.equal(jaringan.jenis, 'Jaringan')
  assert.equal(jaringan.miskonsepsi, null)
  assert.equal(jaringan.sistem, true)
  assert.equal(classifyError('', { error: 'Segmentation fault (core dumped)', runtime: true }, c).jenis, 'RuntimeError')
  assert.equal(classifyError('', { error: 'Floating point exception (core dumped)', runtime: true }, c).jenis, 'ZeroDivisionError')
})

test('kemajuan topik', () => {
  const topik = { soal: [{ id: 'a' }, { id: 'b' }] }
  assert.equal(statusSoal({}, 'a'), 'belum')
  assert.equal(statusSoal({ a: 'dicoba' }, 'a'), 'dicoba')
  assert.equal(jumlahSelesai({ a: 'selesai', b: 'dicoba' }, topik), 1)
})

test('A1 A2 A6', () => {
  assert.equal(nextHint({ level: 1, gagal: 1, gagalSaatHint: 1 }), 1)
  assert.equal(nextHint({ level: 3, gagal: 4, gagalSaatHint: 3 }), 4)
  assert.ok(mintaJawaban('kasih jawaban dong'))
  assert.ok(bocor('for i in range(1, 6):', 2))
  assert.ok(bocor('printf("%d\\n", i);', 1))
  assert.ok(!bocor('Periksa akhir baris pernyataan di dalam main.', 2))
})

test('A3 A4 A5', () => {
  let s = { ...awal, level: 2 }, r
  for (let i = 0; i < 3; i++) { r = salah(s, 'x'); s = r.state }
  assert.equal(r.materi, 'x'); assert.equal(s.level, 1)
  for (let i = 0; i < 3; i++) { r = benar(s, 0); s = r.state }
  assert.equal(s.level, 2)
  assert.deepEqual(remedial([{ konsep: 'list', benar: false }]), ['list'])
})
