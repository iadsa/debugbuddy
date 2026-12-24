import { useCallback, useEffect, useMemo, useState } from 'react'
import { BarChart3, BookOpen, Check, Copy, Download, LoaderCircle, RefreshCw, X } from 'lucide-react'
import { ambilStatsServer, bacaLog, eksporServer, MODE_DEMO } from '../api'
import { semuaTopik } from '../data/topik'
import PustakaGuru from './PustakaGuru'
import {
  buatCsvInteraksi,
  buatCsvKuis,
  buatCsvRingkasan,
  ringkasSiswa,
  saringBaris,
  topikDariSoal,
} from '../logic/csv'

const TOTAL_SOAL = semuaTopik.reduce((n, t) => n + t.soal.length, 0)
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
  const [subTab, setSubTab] = useState('ringkasan')
  const [filter, setFilter] = useState({ kelas: '', topik: '', dari: '', sampai: '' })
  const [pemisah, setPemisah] = useState(';')
  const [muat, setMuat] = useState(!modeDemo)
  const [galat, setGalat] = useState('')
  const [eksporSibuk, setEksporSibuk] = useState('')
  const [salinKode, setSalinKode] = useState('')
  const [siswaAktif, setSiswaAktif] = useState(null)
  const [dataServer, setDataServer] = useState({ kelasList: [], interaksi: [], kuis: [], siswa: [], infoGuru: null })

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
      infoGuru: j.infoGuru || null,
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
    const s = new Set(semuaTopik.map(t => t.id.toUpperCase()))
    rawInter.forEach(r => {
      const t = r.topik || topikDariSoal(r.soal_id)
      if (t) s.add(String(t).toUpperCase())
    })
    return [...s].sort()
  }, [rawInter])

  const salah = inter.filter(r => r.hasil === 'salah')
  const sulit = hitung(salah, 'konsep')
  const topikSulit = hitung(salah.map(r => ({ topik: r.topik || topikDariSoal(r.soal_id) })), 'topik')
  const salahPerTopik = useMemo(() => Object.fromEntries(topikSulit.map(([k, v]) => [String(k).toUpperCase(), v])), [topikSulit])
  const petunjukUser = hitung(
    inter.filter(r => r.hasil === 'petunjuk').map(r => ({ label: r.nama || r.user_id || r.profil_id })),
    'label'
  )

  const rataSelesai = siswa.length
    ? (siswa.reduce((n, s) => n + Number(s.soal_selesai || 0), 0) / siswa.length).toFixed(1)
    : '0'
  const totalPercobaan = siswa.reduce((n, s) => n + Number(s.total_percobaan || 0), 0)

  const salin = async kode => {
    try {
      await navigator.clipboard.writeText(kode)
      setSalinKode(kode)
      setTimeout(() => setSalinKode(''), 1800)
    } catch {}
  }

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
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex gap-1 rounded-full border border-garis bg-kartu p-1" role="tablist" aria-label="Menu dashboard guru">
          <button
            type="button"
            role="tab"
            aria-selected={subTab === 'ringkasan'}
            className={`tab gap-1.5 ${subTab === 'ringkasan' ? 'tab-aktif' : ''}`}
            onClick={() => setSubTab('ringkasan')}
          >
            <BarChart3 size={15} aria-hidden="true" /> Ringkasan kelas
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={subTab === 'ruang'}
            className={`tab gap-1.5 ${subTab === 'ruang' ? 'tab-aktif' : ''}`}
            onClick={() => setSubTab('ruang')}
          >
            <BookOpen size={15} aria-hidden="true" /> Ruang mengajar
          </button>
        </div>

        {!modeDemo && opsiKelas.length > 0 && (
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="text-redup">Kode kelas Anda:</span>
            {opsiKelas.map(k => (
              <button
                key={k}
                type="button"
                onClick={() => salin(k)}
                className="inline-flex min-h-8 items-center gap-1.5 rounded-full border border-garis bg-kartu px-3 font-mono font-semibold hover:border-aksen hover:text-aksen"
                title={`Salin kode kelas ${k}`}
              >
                {k}
                {salinKode === k ? <Check size={13} className="text-ok" aria-hidden="true" /> : <Copy size={13} aria-hidden="true" />}
              </button>
            ))}
          </div>
        )}
      </div>

      {subTab === 'ruang' ? (
        <PustakaGuru modeDemo={modeDemo} filter={filter} salahPerTopik={salahPerTopik} />
      ) : (
        <>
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
              <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
                <div className="kartu p-4">
                  <p className="text-xs text-redup">Siswa tercatat</p>
                  <p className="mt-1 text-2xl font-extrabold">{siswa.length}</p>
                </div>
                <div className="kartu p-4">
                  <p className="text-xs text-redup">Rata-rata selesai</p>
                  <p className="mt-1 text-2xl font-extrabold">{rataSelesai} <span className="text-sm font-normal text-redup">/ {TOTAL_SOAL}</span></p>
                </div>
                <div className="kartu p-4">
                  <p className="text-xs text-redup">Total percobaan</p>
                  <p className="mt-1 text-2xl font-extrabold">{totalPercobaan}</p>
                </div>
                <div className="kartu p-4">
                  <p className="text-xs text-redup">Topik tersulit</p>
                  <p className="mt-1 truncate text-xl font-extrabold">{topikSulit[0]?.[0] || '-'}</p>
                </div>
              </div>

              <p className="kartu anim-naik border-l-4 border-l-kuningGaris bg-kuningLembut/70 p-4 text-sm">
                {sulit[0] ? `Konsep tersulit: ${sulit[0][0]}. Bahas ulang dengan contoh penelusuran sebelum praktikum berikutnya.` : 'Belum ada data kesalahan sesuai filter ini.'}
              </p>

              <div className="grid gap-5 md:grid-cols-2">
                <Batang judul="Jenis error" data={hitung(salah, 'jenis_error')} />
                <Batang judul="Konsep sulit" data={sulit} />
                <Batang judul="Topik dengan salah terbanyak" data={topikSulit} />
                <Batang judul="Petunjuk per siswa" data={petunjukUser} />
              </div>

              <section className="kartu overflow-hidden p-4 sm:p-5" aria-labelledby="tabel-siswa">
                <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                  <h2 id="tabel-siswa" className="text-base font-semibold">Ringkasan siswa</h2>
                  {siswa.length > 0 && <span className="text-xs text-redup">Pilih baris siswa untuk melihat rincian.</span>}
                </div>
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
                        {siswa.map(s => {
                          const aktif = siswaAktif?.user_id === s.user_id && siswaAktif?.nama === s.nama
                          return (
                            <tr
                              key={s.user_id || s.nama}
                              onClick={() => setSiswaAktif(aktif ? null : s)}
                              className={`cursor-pointer border-b border-garis/60 transition last:border-b-0 hover:bg-latar ${aktif ? 'bg-aksenLembut/40' : ''}`}
                            >
                              <td className="py-2.5 pr-4 font-medium">{s.nama}</td>
                              <td className="py-2.5 pr-4 text-redup">{s.kelas}</td>
                              <td className="py-2.5 pr-4 font-mono">{s.soal_selesai}</td>
                              <td className="py-2.5 pr-4 font-mono">{s.rata_petunjuk}</td>
                              <td className="py-2.5">{s.konsep_tersulit}</td>
                            </tr>
                          )
                        })}
                      </tbody>
                    </table>
                  </div>
                ) : (
                  <div className="space-y-2 rounded-2xl border-l-4 border-l-kuningGaris bg-kuningLembut/70 p-3.5 text-sm">
                    <p className="font-semibold">Belum ada siswa yang tercatat sesuai filter ini.</p>
                    {!modeDemo && dataServer.infoGuru && (
                      <ul className="list-disc space-y-1 pl-5 text-xs">
                        {dataServer.infoGuru.peran !== 'dev' && !dataServer.infoGuru.mode_semua_siswa && dataServer.infoGuru.jml_kelas_guru > 0 && dataServer.infoGuru.jml_siswa_cocok === 0 && (
                          <li>Kelas Anda sudah terdaftar ({opsiKelas.join(', ') || `${dataServer.infoGuru.jml_kelas_guru} kelas`}), tetapi belum ada siswa di sheet <code>pengguna</code> yang memakai <code>kode_kelas</code> tersebut. Minta siswa menekan tombol <b>Isi kode kelas</b> di header.</li>
                        )}
                        {dataServer.infoGuru.mode_semua_siswa && dataServer.infoGuru.jml_siswa_cocok === 0 && (
                          <li>Belum ada akun berperan <code>siswa</code> di sheet <code>pengguna</code> yang cocok dengan filter aktif.</li>
                        )}
                        <li>Total baris di sheet <code>pengguna</code>: <b>{dataServer.infoGuru.jml_pengguna}</b> · Peran aktif: <b>{dataServer.infoGuru.peran}</b>.</li>
                      </ul>
                    )}
                    {!modeDemo && !dataServer.infoGuru && (
                      <p className="text-xs">Pastikan email guru terdaftar di sheet <code>kelas</code>, siswa sudah memasukkan <code>kode_kelas</code> yang sama, dan versi terbaru <code>apps-script/Code.gs</code> sudah di-deploy.</p>
                    )}
                  </div>
                )}

                {siswaAktif && (
                  <div className="anim-naik mt-4 rounded-2xl border border-aksen/25 bg-latar p-4 text-sm">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h3 className="font-bold">{siswaAktif.nama}</h3>
                        <p className="text-xs text-redup">{siswaAktif.kelas}{siswaAktif.kode_kelas ? ` · Kode ${siswaAktif.kode_kelas}` : ''}</p>
                      </div>
                      <button type="button" className="btn-ikon h-8 w-8" aria-label="Tutup rincian siswa" onClick={() => setSiswaAktif(null)}>
                        <X size={15} aria-hidden="true" />
                      </button>
                    </div>
                    <div className="mt-3">
                      <div className="flex justify-between text-xs text-redup">
                        <span>Kemajuan soal</span>
                        <span className="font-mono font-semibold text-teks">{siswaAktif.soal_selesai} / {TOTAL_SOAL}</span>
                      </div>
                      <div className="mt-1.5 h-2.5 overflow-hidden rounded-full bg-kartu2">
                        <div className="h-full rounded-full bg-aksen" style={{ width: `${Math.min(100, Math.round((Number(siswaAktif.soal_selesai || 0) / TOTAL_SOAL) * 100))}%` }} />
                      </div>
                    </div>
                    {Array.isArray(siswaAktif.daftar_selesai) && siswaAktif.daftar_selesai.length > 0 && (
                      <div className="mt-3">
                        <p className="text-xs font-semibold text-redup">Soal selesai</p>
                        <div className="mt-1.5 flex flex-wrap gap-1.5">
                          {siswaAktif.daftar_selesai.map(id => (
                            <span key={id} className="rounded-full bg-aksenLembut px-2.5 py-0.5 font-mono text-xs font-semibold text-aksen">{id}</span>
                          ))}
                        </div>
                      </div>
                    )}
                    {siswaAktif.salah_konsep && Object.keys(siswaAktif.salah_konsep).length > 0 && (
                      <div className="mt-3">
                        <p className="text-xs font-semibold text-redup">Konsep yang perlu dibantu</p>
                        <div className="mt-1.5 flex flex-wrap gap-1.5">
                          {Object.entries(siswaAktif.salah_konsep)
                            .sort((a, b) => b[1] - a[1])
                            .map(([k, v]) => (
                              <span key={k} className="rounded-full bg-kuningLembut px-2.5 py-0.5 text-xs font-semibold text-kuningTeks">
                                {k} ({v}×)
                              </span>
                            ))}
                        </div>
                      </div>
                    )}
                  </div>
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
        </>
      )}
    </div>
  )
}
