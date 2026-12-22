import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { spawnSync } from 'node:child_process'
import { fileURLToPath } from 'node:url'
import { bocor } from '../src/logic/hintLadder.js'

const akar = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const baca = p => JSON.parse(fs.readFileSync(path.join(akar, p), 'utf8'))
const kurikulum = baca('src/data/kurikulum.json')
const miskonsepsi = baca('src/data/misconceptions.json')

const topik = []
for (const b of kurikulum.bahasa) {
  const dir = path.join(akar, 'src/data/topik', b.id)
  for (const f of fs.readdirSync(dir).filter(x => x.endsWith('.json')).sort()) {
    topik.push(JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8')))
  }
}
const soal = topik.flatMap(t => t.soal.map(s => ({ ...s, bahasa: t.bahasa, topik: t.id })))

const TARGET = { c: [4, 6, 5, 4, 6, 4, 6, 4], python: [4, 6, 6, 5, 5, 4, 3] }

function cariPerintah(kandidat, argumen) {
  for (const cmd of kandidat) {
    const r = spawnSync(cmd, argumen, { encoding: 'utf8', timeout: 10000 })
    if (r.status === 0) return cmd
  }
  return null
}
const python = cariPerintah(['python3', 'python'], ['-c', 'print(1)'])
const gcc = cariPerintah(['gcc'], ['--version'])

const rapi = s => (s || '').replace(/\r\n/g, '\n').trim()

function jalanProses(cmd, args, stdin) {
  const r = spawnSync(cmd, args, { input: stdin, encoding: 'utf8', timeout: 2500 })
  if (r.error?.code === 'ETIMEDOUT' || r.signal === 'SIGTERM') return { timeout: true, output: '', error: 'timeout' }
  return { output: r.stdout || '', error: r.status === 0 ? '' : (r.stderr || r.error?.message || 'gagal') }
}

function jalankanPython(kode, kasus) {
  return kasus.map(([masukan, harapan]) => {
    const r = jalanProses(python, ['-c', kode], masukan)
    return { ...r, lolos: !r.timeout && !r.error && rapi(r.output) === rapi(harapan) }
  })
}

function jalankanC(kode, kasus, nama) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'db-soal-'))
  const src = path.join(dir, `${nama}.c`), exe = path.join(dir, `${nama}.exe`)
  fs.writeFileSync(src, kode)
  try {
    const kompilasi = spawnSync(gcc, ['-w', '-o', exe, src], { encoding: 'utf8', timeout: 20000 })
    if (kompilasi.status !== 0) {
      const pesan = (kompilasi.stderr || kompilasi.error?.message || 'kompilasi gagal').split('\n')[0]
      return kasus.map(() => ({ output: '', error: pesan, lolos: false }))
    }
    return kasus.map(([masukan, harapan]) => {
      const r = jalanProses(exe, [], masukan)
      return { ...r, lolos: !r.timeout && !r.error && rapi(r.output) === rapi(harapan) }
    })
  } finally {
    fs.rmSync(dir, { recursive: true, force: true })
  }
}

test('struktur kurikulum dan materi', () => {
  assert.equal(kurikulum.kelas.find(k => k.id === 'X')?.aktif, true)
  assert.deepEqual(kurikulum.kelas.find(k => k.id === 'X')?.bahasa, ['c', 'python'])
  for (const id of ['XI', 'XII']) assert.equal(kurikulum.kelas.find(k => k.id === id)?.aktif, false)
  assert.deepEqual(kurikulum.bahasa.map(b => b.id), ['c', 'python'])
  for (const b of kurikulum.bahasa) {
    const daftar = topik.filter(t => t.bahasa === b.id)
    assert.equal(daftar.length, TARGET[b.id].length, `${b.id}: jumlah topik`)
    daftar.forEach((t, i) => {
      assert.equal(t.urutan, i + 1, `${t.id}: urutan`)
      assert.equal(t.soal.length, TARGET[b.id][i], `${t.id}: jumlah soal`)
      assert.ok(t.id && t.bahasa === b.id && t.kelas === 'X' && t.judul && t.rujukan, `${t.id}: identitas`)
      const m = t.materi
      assert.ok(m.tujuan.length >= 2 && m.penjelasan.length >= 3, `${t.id}: materi`)
      assert.ok(m.contoh.length >= 1 && m.contoh.every(c => c.judul && c.kode && c.catatan), `${t.id}: contoh`)
      assert.ok(m.salahUmum.length >= 1 && m.salahUmum.every(k => k in miskonsepsi), `${t.id}: salahUmum`)
      assert.equal(m.cekPaham.length, 2, `${t.id}: cek paham`)
      for (const c of m.cekPaham) {
        assert.ok(c.soal && c.penjelasan && c.opsi.length >= 2, `${t.id}: cek paham field`)
        assert.ok(Number.isInteger(c.kunci) && c.kunci >= 0 && c.kunci < c.opsi.length, `${t.id}: kunci`)
      }
    })
  }
})

test('struktur bank soal', () => {
  assert.equal(soal.length, 72)
  assert.equal(soal.filter(s => s.bahasa === 'c').length, 39)
  assert.equal(soal.filter(s => s.bahasa === 'python').length, 33)
  assert.equal(new Set(soal.map(s => s.id)).size, soal.length, 'id harus unik')
  for (const t of topik) {
    assert.ok([0, 1].includes(t.soal[0].level), `${t.id}: soal pertama harus level 0 atau 1`)
  }
  for (const s of soal) {
    assert.ok(s.id && s.judul && s.tugas && s.formatMasukan && s.formatKeluaran && s.kode, `${s.id}: field`)
    assert.ok(Number.isInteger(s.level) && s.level >= 0 && s.level <= 3, `${s.id}: level`)
    assert.ok(s.konsep in miskonsepsi, `${s.id}: konsep ${s.konsep} tidak ada di misconceptions.json`)
    assert.ok(Array.isArray(s.barisSalah) && s.barisSalah.length > 0 && s.barisSalah.every(n => Number.isInteger(n) && n >= 1), `${s.id}: barisSalah`)
    assert.ok(Array.isArray(s.kasus) && s.kasus.length > 0 && s.kasus.every(k => Array.isArray(k) && k.length === 2 && typeof k[0] === 'string' && typeof k[1] === 'string'), `${s.id}: kasus`)
    assert.equal(s.petunjuk.length, 4, `${s.id}: petunjuk harus 4`)
    for (const h of s.petunjuk) assert.ok(typeof h === 'string' && h.trim().length > 0, `${s.id}: petunjuk kosong`)
    for (let i = 1; i <= 3; i++) {
      assert.equal(bocor(s.petunjuk[i - 1], i), false, `${s.id}: petunjuk tingkat ${i} membocorkan kode: ${s.petunjuk[i - 1]}`)
    }
    const solusi = path.join(akar, 'tools/solusi', `${s.id}.${s.bahasa === 'c' ? 'c' : 'py'}`)
    assert.ok(fs.existsSync(solusi), `${s.id}: solusi referensi tidak ditemukan di tools/solusi`)
  }
})

function ujiBahasa(bahasa, jalankan) {
  for (const s of soal.filter(x => x.bahasa === bahasa)) {
    const awal = jalankan(s.kode, s.kasus, `${s.id}-awal`)
    assert.ok(awal.some(h => !h.lolos), `${s.id}: kode awal seharusnya GAGAL`)
    const solusi = fs.readFileSync(path.join(akar, 'tools/solusi', `${s.id}.${bahasa === 'c' ? 'c' : 'py'}`), 'utf8')
    const hasil = jalankan(solusi, s.kasus, `${s.id}-solusi`)
    hasil.forEach((h, i) => {
      assert.ok(h.lolos, `${s.id}: solusi gagal kasus ${i + 1} (masukan ${JSON.stringify(s.kasus[i][0])}, harapan ${JSON.stringify(s.kasus[i][1])}, dapat ${JSON.stringify(h.output)}, error ${JSON.stringify(h.error)})`)
    })
  }
}

test('kode awal gagal dan solusi lolos (Python)', { skip: python ? false : 'python3/python tidak ditemukan' }, () => {
  ujiBahasa('python', jalankanPython)
})

test('kode awal gagal dan solusi lolos (C)', { skip: gcc ? false : 'gcc lokal tidak ditemukan; tes eksekusi C dilewati' }, () => {
  if (!gcc) console.warn('PERINGATAN: gcc lokal tidak ditemukan, tes eksekusi C dilewati.')
  ujiBahasa('c', jalankanC)
})
