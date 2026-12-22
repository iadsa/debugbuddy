import { useCallback, useEffect, useMemo, useState } from 'react'
import { Download, LoaderCircle, RefreshCw } from 'lucide-react'
import { ambilStatsServer, bacaLog, eksporServer, MODE_DEMO } from '../api'
import {
  buatCsvInteraksi,
  buatCsvKuis,
  buatCsvRingkasan,
  ringkasSiswa,
  saringBaris,
  topikDariSoal,
} from '../logic/csv'

const hitung = (a, k) => Object.entries(a.reduce((m, r) => (r[k] && (m[r[k]] = (m[r[k]] || 0) + 1), m), {})).sort((x, y) => y[1] - x[1])

function unduhTeks(isi, namaFile) {
  const a = document.createElement('a')
  a.href = URL.createObjectURL(new Blob([isi], { type: 'text/csv;charset=utf-8' }))
  a.download = namaFile
  a.click()
  setTimeout(() => URL.revokeObjectURL(a.href), 1000)
}

function Batang({ judul, data }) {
  return (
    <section className="kartu p-4 sm:p-5">
      <h2 className="mb-3 text-base font-semibold">{judul}</h2>
      {data.length ? data.map(([n, v], i) => (
        <div className="mb-2 flex items-center gap-3 text-sm last:mb-0" key={n}>
          <span className="w-28 shrink-0 truncate text-redup sm:w-40">{n}</span>
          <div className="h-2.5 flex-1 overflow-hidden rounded-full bg-kartu2">
            <i className="anim-batang block h-full rounded-full bg-aksen" style={{ width: `${v / data[0][1] * 100}%`, animationDelay: `${i * 60}ms` }} />
          </div>
          <b className="w-6 text-right font-mono">{v}</b>
        </div>
      )) : <p className="text-sm text-redup">Belum ada data.</p>}
    </section>
  )
}

export default function TeacherDashboard({ modeDemo = MODE_DEMO }) {
  const [filter, setFilter] = useState({ kelas: '', topik: '', dari: '', sampai: '' })
  const [pemisah, setPemisah] = useState(';')
  const [muat, setMuat] = useState(!modeDemo)
  const [galat, setGalat] = useState('')
  const [eksporSibuk, setEksporSibuk] = useState('')
  const [dataServer, setDataServer] = useState({ kelasList: [], interaksi: [], kuis: [], siswa: [] })

  const muatData = useCallback(async () => {
    if (modeDemo) return
    setMuat(true)
    setGalat('')
    const j = await ambilStatsServer(filter)
    setMuat(false)
    if (!j?.ok) {
      setGalat(j?.pesan || 'Gagal memuat data dari Google Sheets.')
      return
    }
    setDataServer({
      kelasList: j.kelasList || [],
      interaksi: j.interaksi || [],
      kuis: j.kuis || [],
      siswa: j.siswa || [],
    })
  }, [modeDemo, filter])

  useEffect(() => {
    if (!modeDemo) muatData()
  }, [modeDemo, muatData])

  const logLokal = useMemo(() => (modeDemo ? bacaLog() : []), [modeDemo])
  const rawInter = useMemo(() => (modeDemo ? logLokal.filter(r => r.sheet === 'log_interaksi') : dataServer.interaksi), [modeDemo, logLokal, dataServer.interaksi])
  const rawKuis = useMemo(() => (modeDemo ? logLokal.filter(r => r.sheet === 'log_kuis') : dataServer.kuis), [modeDemo, logLokal, dataServer.kuis])

  const inter = useMemo(() => (modeDemo ? saringBaris(rawInter, filter) : rawInter), [modeDemo, rawInter, filter])
  const kuis = useMemo(() => (modeDemo ? saringBaris(rawKuis, filter) : rawKuis), [modeDemo, rawKuis, filter])
  const siswa = useMemo(() => (modeDemo ? ringkasSiswa(inter) : dataServer.siswa), [modeDemo, inter, dataServer.siswa])

  const opsiKelas = useMemo(() => {
    const s = new Set(modeDemo ? rawInter.map(r => r.kelas || r.kode_kelas).filter(Boolean) : dataServer.kelasList)
    return [...s].sort()
  }, [modeDemo, rawInter, dataServer.kelasList])

  const opsiTopik = useMemo(() => {
    const s = new Set(rawInter.map(r => r.topik || topikDariSoal(r.soal_id)).filter(Boolean))
    return [...s].sort()
  }, [rawInter])

  const salah = inter.filter(r => r.hasil === 'salah')
  const sulit = hitung(salah, 'konsep')
  const petunjukUser = hitung(
    inter.filter(r => r.hasil === 'petunjuk').map(r => ({ label: r.nama || r.user_id || r.profil_id })),
    'label'
  )

  async function unduh(jenis) {
    if (!modeDemo) {
      setEksporSibuk(jenis)
      const j = await eksporServer(jenis, filter, pemisah)
      setEksporSibuk('')
      if (j?.ok && j.csv) {
        unduhTeks(j.csv, j.namaFile || `debugbuddy-${jenis}.csv`)
        return
      }
      setGalat(j?.pesan || 'Gagal membuat CSV dari server.')
      return
    }
    if (jenis === 'kuis') unduhTeks(buatCsvKuis(kuis, pemisah), 'debugbuddy-kuis.csv')
    else if (jenis === 'ringkasan') unduhTeks(buatCsvRingkasan(siswa, pemisah), 'debugbuddy-ringkasan-siswa.csv')
    else unduhTeks(buatCsvInteraksi(inter, pemisah), 'debugbuddy-interaksi.csv')
  }

  return (
    <div className="space-y-5">
      {modeDemo && (
        <p className="kartu border-l-4 border-l-aksen bg-aksenLembut/50 p-3.5 text-sm">
          Mode demo aktif: data dibaca dari browser ini. Hubungkan Google Client ID dan Apps Script untuk membaca data kelas dari Google Sheets.
        </p>
      )}

      <section className="kartu p-4 sm:p-5" aria-label="Filter dashboard guru">
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <label htmlFor="f-kelas" className="mb-1 block text-xs font-semibold text-redup">Kelas</label>
            <select id="f-kelas" className="pilih" value={filter.kelas} onChange={e => setFilter(f => ({ ...f, kelas: e.target.value }))}>
              <option value="">Semua kelas</option>
              {opsiKelas.map(k => <option key={k} value={k}>{k}</option>)}
            </select>
          </div>
          <div>
            <label htmlFor="f-topik" className="mb-1 block text-xs font-semibold text-redup">Topik</label>
            <select id="f-topik" className="pilih" value={filter.topik} onChange={e => setFilter(f => ({ ...f, topik: e.target.value }))}>
              <option value="">Semua topik</option>
              {opsiTopik.map(t => <option key={t} value={t}>{t}</option>)}
            </select>
          </div>
          <div>
            <label htmlFor="f-dari" className="mb-1 block text-xs font-semibold text-redup">Dari tanggal</label>
            <input id="f-dari" type="date" className="pilih" value={filter.dari} onChange={e => setFilter(f => ({ ...f, dari: e.target.value }))} />
          </div>
          <div>
            <label htmlFor="f-sampai" className="mb-1 block text-xs font-semibold text-redup">Sampai tanggal</label>
            <input id="f-sampai" type="date" className="pilih" value={filter.sampai} onChange={e => setFilter(f => ({ ...f, sampai: e.target.value }))} />
          </div>
        </div>
        <div className="mt-3 flex flex-wrap items-center gap-2">
          <button type="button" className="btn" onClick={() => setFilter({ kelas: '', topik: '', dari: '', sampai: '' })}>Reset filter</button>
          {!modeDemo && (
            <button type="button" className="btn" onClick={muatData} disabled={muat}>
              <RefreshCw size={15} className={muat ? 'animate-spin' : ''} aria-hidden="true" /> Muat ulang
            </button>
          )}
        </div>
      </section>

      {galat && (
        <div role="alert" className="kartu flex flex-wrap items-center justify-between gap-3 border-bahaya/40 bg-bahayaLembut/70 p-4 text-sm text-bahaya">
          <span>{galat}</span>
          {!modeDemo && <button type="button" className="btn" onClick={muatData}>Coba lagi</button>}
        </div>
      )}

      {muat ? (
        <div className="kartu flex items-center justify-center gap-2 p-10 text-sm text-redup">
          <LoaderCircle size={18} className="animate-spin" aria-hidden="true" /> Memuat data kelas dari Google Sheets...
        </div>
      ) : (
        <>
          <p className="kartu anim-naik border-l-4 border-l-kuningGaris bg-kuningLembut/70 p-4 text-sm">
            {sulit[0] ? `Konsep tersulit: ${sulit[0][0]}. Bahas ulang dengan contoh penelusuran sebelum praktikum berikutnya.` : 'Belum ada data kesalahan sesuai filter ini.'}
          </p>

          <div className="grid gap-5 md:grid-cols-2">
            <Batang judul="Jenis error" data={hitung(salah, 'jenis_error')} />
            <Batang judul="Konsep sulit" data={sulit} />
            <div className="md:col-span-2">
              <Batang judul="Petunjuk per siswa" data={petunjukUser} />
            </div>
          </div>

          <section className="kartu overflow-hidden p-4 sm:p-5" aria-labelledby="tabel-siswa">
            <h2 id="tabel-siswa" className="mb-3 text-base font-semibold">Ringkasan siswa</h2>
            {siswa.length ? (
              <div className="overflow-x-auto">
                <table className="w-full min-w-[34rem] border-collapse text-left text-sm">
                  <thead>
                    <tr className="border-b border-garis text-xs font-semibold text-redup">
                      <th className="py-2 pr-4">Nama</th>
                      <th className="py-2 pr-4">Kelas</th>
                      <th className="py-2 pr-4">Soal selesai</th>
                      <th className="py-2 pr-4">Rata-rata petunjuk</th>
                      <th className="py-2">Konsep tersulit</th>
                    </tr>
                  </thead>
                  <tbody>
                    {siswa.map(s => (
                      <tr key={s.user_id || s.nama} className="border-b border-garis/60 last:border-b-0">
                        <td className="py-2.5 pr-4 font-medium">{s.nama}</td>
                        <td className="py-2.5 pr-4 text-redup">{s.kelas}</td>
                        <td className="py-2.5 pr-4 font-mono">{s.soal_selesai}</td>
                        <td className="py-2.5 pr-4 font-mono">{s.rata_petunjuk}</td>
                        <td className="py-2.5">{s.konsep_tersulit}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <p className="text-sm text-redup">Belum ada siswa yang tercatat sesuai filter ini.</p>
            )}
          </section>

          <section className="kartu space-y-3 p-4 sm:p-5" aria-labelledby="judul-ekspor">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 id="judul-ekspor" className="text-base font-semibold">Unduh CSV (sesuai filter)</h2>
              <div className="flex items-center gap-2 text-xs">
                <label htmlFor="pemisah-csv" className="text-redup">Pemisah:</label>
                <select id="pemisah-csv" className="pilih min-h-9 w-auto py-1 text-xs" value={pemisah} onChange={e => setPemisah(e.target.value)}>
                  <option value=";">Titik koma (;) — Excel Indonesia</option>
                  <option value=",">Koma (,)</option>
                </select>
              </div>
            </div>
            <div className="flex flex-wrap gap-2.5">
              <button type="button" className="btn btn-utama" onClick={() => unduh('interaksi')} disabled={!inter.length || Boolean(eksporSibuk)}>
                {eksporSibuk === 'interaksi' ? <LoaderCircle size={16} className="animate-spin" aria-hidden="true" /> : <Download size={16} aria-hidden="true" />} Interaksi
              </button>
              <button type="button" className="btn" onClick={() => unduh('kuis')} disabled={!kuis.length || Boolean(eksporSibuk)}>
                {eksporSibuk === 'kuis' ? <LoaderCircle size={16} className="animate-spin" aria-hidden="true" /> : <Download size={16} aria-hidden="true" />} Kuis
              </button>
              <button type="button" className="btn" onClick={() => unduh('ringkasan')} disabled={!siswa.length || Boolean(eksporSibuk)}>
                {eksporSibuk === 'ringkasan' ? <LoaderCircle size={16} className="animate-spin" aria-hidden="true" /> : <Download size={16} aria-hidden="true" />} Ringkasan siswa
              </button>
            </div>
            <p className="text-xs text-redup">Format UTF-8 BOM + CRLF dengan judul kolom berbahasa Indonesia dan perlindungan formula.</p>
          </section>
        </>
      )}
    </div>
  )
}
