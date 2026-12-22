import test from 'node:test'
import assert from 'node:assert/strict'
import { bolehGuru, bolehModeUji, gabungKemajuan, idLogUji, susunPayloadGemini } from '../src/logic/privasi.js'

test('susunPayloadGemini membuang identitas dan field terlarang', () => {
  const payload = susunPayloadGemini({
    kode: 'printf("halo");',
    bahasa: 'c',
    keluaran: 'error: expected ;',
    jenis: 'SyntaxError',
    konsep: 'titik_koma',
    level: 1,
    pertanyaan: 'Kenapa error?',
    riwayat: [{ dari: 'siswa', teks: 'halo', email: 'a@b.com' }],
    nama: 'Budi Rahasia',
    email: 'budi@sekolah.sch.id',
    user_id: 'uuid-rahasia',
    profil_id: 'P1',
    sesi_token: 'token-rahasia',
  })
  const teks = JSON.stringify(payload)
  assert.ok(!teks.includes('Budi Rahasia'))
  assert.ok(!teks.includes('budi@sekolah.sch.id'))
  assert.ok(!teks.includes('uuid-rahasia'))
  assert.ok(!teks.includes('token-rahasia'))
  assert.ok(!('nama' in payload))
  assert.ok(!('email' in payload))
  assert.ok(!('user_id' in payload))
  assert.ok(!('profil_id' in payload))
  assert.ok(!('sesi_token' in payload))
  assert.equal(payload.riwayat.length, 1)
  assert.deepEqual(Object.keys(payload.riwayat[0]), ['dari', 'teks'])
})

test('aturan peran dan idLogUji bekerja sesuai spesifikasi', () => {
  assert.equal(bolehGuru('siswa', false), false)
  assert.equal(bolehGuru('guru', false), true)
  assert.equal(bolehGuru('dev', false), true)
  assert.equal(bolehGuru(null, true), true)

  assert.equal(bolehModeUji('siswa', false), false)
  assert.equal(bolehModeUji('guru', false), false)
  assert.equal(bolehModeUji('dev', false), true)
  assert.equal(bolehModeUji(null, true), true)

  assert.equal(idLogUji('P3'), 'uji-P3')
})

test('gabungKemajuan mempertahankan status selesai dan mengabaikan baris __adapt__', () => {
  const hasil = gabungKemajuan(
    { 'c1-01': 'selesai', 'c1-02': 'dicoba' },
    [
      { soal_id: 'c1-01', status: 'dicoba' },
      { soal_id: 'c1-02', status: 'selesai' },
      { soal_id: 'c1-03', status: 'dicoba' },
      { soal_id: '__adapt__', status: 'level-2' },
    ]
  )
  assert.equal(hasil['c1-01'], 'selesai')
  assert.equal(hasil['c1-02'], 'selesai')
  assert.equal(hasil['c1-03'], 'dicoba')
  assert.equal('__adapt__' in hasil, false)
})
