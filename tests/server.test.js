import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'
import vm from 'node:vm'
import { fileURLToPath } from 'node:url'

const akar = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const kodeGs = fs.readFileSync(path.join(akar, 'apps-script', 'Code.gs'), 'utf8')
const KOLOM_KEMAJUAN = ['user_id', 'soal_id', 'status', 'petunjuk_maks', 'percobaan', 'selesai_pada']

function muatServer() {
  const rows = []
  const sheet = {
    getDataRange: () => ({ getValues: () => [KOLOM_KEMAJUAN.slice(), ...rows.map(r => r.slice())] }),
    getRange: (baris, kolom) => ({
      setValues: values => values.forEach((nilai, i) => {
        const target = baris - 2 + i
        rows[target] ||= []
        nilai.forEach((v, j) => { rows[target][kolom - 1 + j] = v })
      }),
    }),
    appendRow: row => rows.push(row.slice()),
    getMaxRows: () => Math.max(2, rows.length + 1),
    getLastRow: () => rows.length + 1,
  }
  const ss = { getSheetByName: nama => (nama === 'kemajuan' ? sheet : null), insertSheet: () => sheet }
  const context = {
    PropertiesService: { getScriptProperties: () => ({ getProperty: k => (k === 'SHEET_ID' ? 'uji' : '') }) },
    SpreadsheetApp: { openById: () => ss },
  }
  vm.runInNewContext(kodeGs, context, { filename: 'Code.gs' })
  return { context, rows }
}

test('simpanKemajuan menyimpan level adaptasi naik/turun dan menjaga status selesai', () => {
  const { context, rows } = muatServer()
  context.simpanKemajuan('u1', { soal_id: 'c1-01', status: 'selesai', petunjuk_maks: 2, percobaan: 1 })
  context.simpanKemajuan('u1', { soal_id: 'c1-01', status: 'dicoba', petunjuk_maks: 1, percobaan: 3 })
  assert.equal(rows[0][2], 'selesai')
  assert.equal(rows[0][3], 2)
  assert.equal(rows[0][4], 3)

  context.simpanKemajuan('u1', { soal_id: '__adapt__', status: 'level-3', petunjuk_maks: 3, percobaan: 0 })
  assert.equal(rows[1][2], 'level-3')
  assert.equal(rows[1][3], 3)
  context.simpanKemajuan('u1', { soal_id: '__adapt__', status: 'level-2', petunjuk_maks: 2, percobaan: 0 })
  assert.equal(rows[1][2], 'level-2')
  assert.equal(rows[1][3], 2)
  assert.equal(rows[1][4], 0)

  assert.throws(() => context.simpanKemajuan('u1', { soal_id: '__adapt__', status: 'selesai' }), /status tidak valid/)
  assert.throws(() => context.simpanKemajuan('u1', { soal_id: 'c1-02', status: 'level-2' }), /status tidak valid/)
})
