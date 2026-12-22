import test from 'node:test'
import assert from 'node:assert/strict'
import {
  buatCsvInteraksi,
  buatCsvKuis,
  buatCsvRingkasan,
  formatWaktuLokal,
  labelHasil,
  labelYaTidak,
  lindungiRumus,
  ringkasSiswa,
  saringBaris,
} from '../src/logic/csv.js'

test('lindungiRumus mencegah formula injection', () => {
  assert.equal(lindungiRumus('=SUM(A1)'), "'=SUM(A1)")
  assert.equal(lindungiRumus('+cmd'), "'+cmd")
  assert.equal(lindungiRumus('-1'), "'-1")
  assert.equal(lindungiRumus('@evil'), "'@evil")
  assert.equal(lindungiRumus('aman'), 'aman')
})

test('label hasil, boolean, dan format waktu lokal', () => {
  assert.equal(labelHasil('benar'), 'Benar')
  assert.equal(labelHasil('salah'), 'Salah')
  assert.equal(labelHasil('petunjuk'), 'Petunjuk')
  assert.equal(labelHasil('tanya'), 'Tanya')
  assert.equal(labelYaTidak(true), 'Ya')
  assert.equal(labelYaTidak(false), 'Tidak')
  assert.match(formatWaktuLokal('2026-12-22T06:30:00.000Z'), /^\d{2}\/\d{2}\/2026 \d{2}:\d{2}$/)
})

test('buatCsvInteraksi memakai BOM, CRLF, pemisah default titik koma, dan judul Indonesia', () => {
  const csv = buatCsvInteraksi([
    {
      timestamp: '2026-12-22T06:30:00.000Z',
      nama: '=Budi',
      kelas: 'X-IPA-1',
      soal_id: 'c1-01',
      jenis_error: 'SyntaxError',
      konsep: 'titik_koma',
      level_petunjuk: 1,
      jumlah_percobaan: 2,
      hasil: 'salah',
    },
  ])
  assert.ok(csv.startsWith('\uFEFF'))
  assert.ok(csv.includes('\r\n'))
  const [header, baris] = csv.slice(1).split('\r\n')
  assert.equal(header, 'Waktu;Nama;Kelas;Soal;Topik;Jenis error;Konsep;Level petunjuk;Percobaan;Hasil')
  assert.ok(baris.includes("'=Budi"))
  assert.ok(baris.includes(';C1;'))
  assert.ok(baris.endsWith(';Salah'))
})

test('buatCsvKuis mendukung pemisah koma dan label Ya/Tidak', () => {
  const csv = buatCsvKuis([
    {
      timestamp: '2026-12-22T06:30:00.000Z',
      nama: 'Siti, A.',
      kelas: 'X-IPA-1',
      soal_id: 'k1',
      jawaban: '==',
      benar: true,
      miskonsepsi_terpetakan: '',
    },
  ], ',')
  assert.ok(csv.startsWith('\uFEFF'))
  const [header, baris] = csv.slice(1).split('\r\n')
  assert.equal(header, 'Waktu,Nama,Kelas,Soal,Jawaban,Benar,Miskonsepsi')
  assert.ok(baris.includes('"Siti, A."'))
  assert.ok(baris.includes(',Ya,'))
})

test('ringkasSiswa, saringBaris, dan buatCsvRingkasan bekerja konsisten', () => {
  const interaksi = [
    { timestamp: '2026-12-20T05:00:00.000Z', user_id: 'u1', nama: 'Ani', kelas: 'X-1', soal_id: 'c1-01', konsep: 'titik_koma', level_petunjuk: 2, jumlah_percobaan: 1, hasil: 'petunjuk' },
    { timestamp: '2026-12-21T05:00:00.000Z', user_id: 'u1', nama: 'Ani', kelas: 'X-1', soal_id: 'c1-01', konsep: 'titik_koma', level_petunjuk: 0, jumlah_percobaan: 2, hasil: 'salah' },
    { timestamp: '2026-12-22T05:00:00.000Z', user_id: 'u1', nama: 'Ani', kelas: 'X-1', soal_id: 'c1-01', konsep: 'titik_koma', level_petunjuk: 2, jumlah_percobaan: 3, hasil: 'benar' },
    { timestamp: '2026-12-22T05:00:00.000Z', user_id: 'u2', nama: 'Budi', kelas: 'X-2', soal_id: 'py1-01', konsep: 'kutip_teks', level_petunjuk: 1, jumlah_percobaan: 1, hasil: 'salah' },
  ]
  const tersaring = saringBaris(interaksi, { kelas: 'X-1', topik: 'C1', dari: '2026-12-20', sampai: '2026-12-22' })
  assert.equal(tersaring.length, 3)
  const ringkas = ringkasSiswa(tersaring)
  assert.equal(ringkas.length, 1)
  assert.equal(ringkas[0].nama, 'Ani')
  assert.equal(ringkas[0].soal_selesai, 1)
  assert.equal(ringkas[0].rata_petunjuk, 2)
  assert.equal(ringkas[0].konsep_tersulit, 'titik_koma')
  const csv = buatCsvRingkasan(ringkas)
  assert.ok(csv.includes('Nama;Kelas;Soal selesai;Rata-rata petunjuk;Konsep tersulit;Total percobaan'))
  assert.ok(csv.includes('Ani;X-1;1;2;titik_koma;'))
})
