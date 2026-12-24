import { useCallback, useEffect, useRef, useState } from 'react'
import materi from './data/misconceptions.json'
import errorRamah from './data/errorRamah.json'
import kurikulum from './data/kurikulum.json'
import { semuaTopik } from './data/topik'
import { useRunner, runC } from './components/CodeRunner'
import TutorChat from './components/TutorChat'
import CodeEditor from './components/CodeEditor'
import Pilih from './components/Pilih'
import Quiz from './components/Quiz'
import Panduan from './components/Panduan'
import Hero from './components/Hero'
import TeacherDashboard from './components/TeacherDashboard'
import Belajar from './components/Belajar'
import TracePanel from './components/TracePanel'
import { LoginCard, PersetujuanCard } from './components/LoginGate'
import { IkonBulan, IkonMatahari } from './components/Ikon'
import AudioPanel from './components/AudioPanel'
import { Play, LoaderCircle, Code2, ListChecks, GraduationCap, ArrowLeft, ChevronRight, LogOut, LocateFixed, AlertCircle, Crosshair, Footprints } from 'lucide-react'
import Gita from './components/Gita'
import { classifyError } from './logic/classifyError'
import { nextHint, bocor } from './logic/hintLadder'
import { rencanaTanya, balasanTutor } from './logic/tanya'
import { awal, salah, benar } from './logic/adaptRules'
import { parseLokasiError, nilaiTebakBaris, bandingkanKeluaran, formatBarisSpasi } from './logic/latihan'
import { bacaKemajuan, simpanKemajuan } from './logic/kemajuan'
import { bolehGuru, bolehModeUji, gabungKemajuan, idLogUji, susunPayloadGemini } from './logic/privasi'
import {
  MODE_DEMO,
  aturHandlerSesiHabis,
  bacaDraf,
  bacaKemajuanServer,
  bacaProfilSesi,
  bacaTokenSesi,
  call,
  catat,
  keluarAkun,
  simpanDraf,
  simpanKemajuanServer,
  simpanProfilAkun,
  simpanSesi,
} from './api'
import { bacaPreferensi, mainkan, pasangAudio, terapkanPreferensi } from './audio'

const baru = { level: 0, gagal: 0, gagalSaatHint: 0 }
const ambil = k => { try { return localStorage.getItem(k) } catch { return null } }
const simpan = (k, v) => { try { localStorage.setItem(k, v) } catch {} }

export default function App() {
  const [tab, setTab] = useState('Latihan'), [profil, setProfil] = useState('P1')
  const [hero, setHero] = useState(true)
  const [akun, setAkun] = useState(() => (MODE_DEMO ? null : (bacaTokenSesi() ? bacaProfilSesi() : null)))
  const [pesanSesi, setPesanSesi] = useState('')
  const [bukaKodeKelas, setBukaKodeKelas] = useState(false)
  const [inputKodeKelas, setInputKodeKelas] = useState('')
  const [pesanKodeKelas, setPesanKodeKelas] = useState('')
  const [sibukKodeKelas, setSibukKodeKelas] = useState(false)
  const [galatSimpan, setGalatSimpan] = useState('')
  const [tujuanTab, setTujuanTab] = useState('Latihan')
  const [layar, setLayar] = useState('kelas')
  const [kelasId, setKelasId] = useState(null)
  const [bahasaId, setBahasaId] = useState(null)
  const [topikId, setTopikId] = useState(null)
  const [soalId, setSoalId] = useState(null)
  const [kemajuan, setKemajuan] = useState(() => (MODE_DEMO ? bacaKemajuan() : {}))
  const [kode, setKode] = useState('')
  const [hasil, setHasil] = useState(null), [h, setH] = useState(baru), [ad, setAd] = useState(awal)
  const [pesan, setPesan] = useState([]), [kartu, setKartu] = useState(null), [sibuk, setSibuk] = useState(false)
  const [memuatTanya, setMemuatTanya] = useState(false)
  const [lokasiError, setLokasiError] = useState(null)
  const [modeTandai, setModeTandai] = useState(false)
  const [tebakBaris, setTebakBaris] = useState(null)
  const [trace, setTrace] = useState(null)
  const [indeksTrace, setIndeksTrace] = useState(0)
  const tanyaRef = useRef(false)
  const editorRef = useRef(null)
  const [tema, setTema] = useState(() => ambil('db-tema') || (window.matchMedia?.('(prefers-color-scheme: dark)').matches ? 'gelap' : 'terang'))
  const [audio, setAudio] = useState(bacaPreferensi)
  const { status, run } = useRunner()

  const peran = akun?.peran || null
  const tampilGuru = bolehGuru(peran, MODE_DEMO)
  const tampilModeUji = bolehModeUji(peran, MODE_DEMO)
  const modeUjiAktif = !MODE_DEMO && peran === 'dev'

  const sinkronKemajuanDariServer = useCallback(async () => {
    if (MODE_DEMO || !bacaTokenSesi()) return
    const j = await bacaKemajuanServer()
    if (!j?.ok || !Array.isArray(j.kemajuan)) return
    setKemajuan(prev => gabungKemajuan(prev, j.kemajuan))
    const rowAdapt = j.kemajuan.find(r => r.soal_id === '__adapt__')
    if (rowAdapt && Number(rowAdapt.petunjuk_maks) >= 1) {
      setAd(prev => ({ ...prev, level: Math.min(3, Math.max(1, Number(rowAdapt.petunjuk_maks))) }))
    }
  }, [])

  useEffect(() => {
    aturHandlerSesiHabis(msg => {
      setAkun(null)
      setPesanSesi(msg)
      setHero(false)
    })
    return () => aturHandlerSesiHabis(null)
  }, [])

  useEffect(() => {
    if (!MODE_DEMO && akun && !akun.perlu_persetujuan) sinkronKemajuanDariServer()
  }, [akun, sinkronKemajuanDariServer])

  useEffect(() => { document.documentElement.classList.toggle('dark', tema === 'gelap'); simpan('db-tema', tema) }, [tema])
  useEffect(() => { terapkanPreferensi(audio) }, [audio])
  useEffect(() => { pasangAudio() }, [])
  useEffect(() => { if (soalId) simpanDraf(soalId, kode) }, [soalId, kode])

  const topikAktif = semuaTopik.find(t => t.id === topikId) || null
  const soalAktif = topikAktif?.soal.find(q => q.id === soalId) || null
  const s = soalAktif ? { ...soalAktif, bahasa: topikAktif.bahasa } : null
  const bahasaAktif = kurikulum.bahasa.find(b => b.id === (bahasaId || topikAktif?.bahasa)) || null
  const indeksSoal = topikAktif && s ? topikAktif.soal.findIndex(q => q.id === s.id) : -1
  const soalBerikut = indeksSoal >= 0 ? topikAktif.soal[indeksSoal + 1] || null : null

  const ucap = (dari, teks) => setPesan(p => [...p, { dari, teks }])
  const log = (hasilLog, jenis, level = h.level) => {
    const idUji = modeUjiAktif ? { uji_id: idLogUji(profil), user_id: idLogUji(profil) } : (MODE_DEMO ? { profil_id: profil } : {})
    catat('log_interaksi', { ...idUji, soal_id: s.id, jenis_error: jenis || '', konsep: s.konsep, level_petunjuk: level, jumlah_percobaan: h.gagal, hasil: hasilLog })
  }

  const simpanStatusSoal = async (id, statusBaru, petunjukMaks, percobaan, adaptLevel) => {
    setKemajuan(prev => {
      if (prev[id] === 'selesai' && statusBaru !== 'selesai') return prev
      const next = { ...prev, [id]: statusBaru }
      if (MODE_DEMO) simpanKemajuan(next)
      return next
    })
    if (!MODE_DEMO && bacaTokenSesi()) {
      const r1 = await simpanKemajuanServer({ soal_id: id, status: statusBaru, petunjuk_maks: petunjukMaks, percobaan })
      const r2 = r1 && adaptLevel
        ? await simpanKemajuanServer({ soal_id: '__adapt__', status: `level-${adaptLevel}`, petunjuk_maks: adaptLevel, percobaan: 0 })
        : { ok: true }
      setGalatSimpan(r1 && r2 ? '' : 'Progres belum tersimpan ke server. Periksa koneksi internetmu.')
    }
  }

  const simpanUbahKodeKelas = async e => {
    e.preventDefault()
    if (!akun) return
    setSibukKodeKelas(true)
    setPesanKodeKelas('')
    const j = await simpanProfilAkun({ kelas: akun.kelas || 'Kelas X', kode_kelas: inputKodeKelas.trim() })
    setSibukKodeKelas(false)
    if (!j?.ok) {
      setPesanKodeKelas(j?.pesan || 'Gagal memperbarui kode kelas.')
      return
    }
    simpanSesi(bacaTokenSesi(), j.profil)
    setAkun(j.profil)
    setBukaKodeKelas(false)
    setPesanKodeKelas('')
  }

  const saatMasuk = (token, profilBaru) => {
    simpanSesi(token, profilBaru)
    setAkun(profilBaru)
    setPesanSesi('')
    setHero(false)
    const tujuan = tujuanTab === 'Guru' && !bolehGuru(profilBaru.peran, false) ? 'Latihan' : tujuanTab
    setTab(tujuan)
  }

  const saatPersetujuanSelesai = profilBaru => {
    simpanSesi(bacaTokenSesi(), profilBaru)
    setAkun(profilBaru)
  }

  const keluar = async () => {
    await keluarAkun()
    setAkun(null)
    setKemajuan({})
    setTab('Latihan')
    setHero(true)
    mainkan('klik')
  }
  const pindahLayar = l => { setLayar(l); mainkan('klik') }
  const pilihKelas = id => {
    if (id !== kelasId) { setKelasId(id); setBahasaId(null); setTopikId(null) }
    pindahLayar('bahasa')
  }
  const pilihBahasa = id => { setBahasaId(id); pindahLayar('topik') }
  const pilihTopik = id => { setTopikId(id); pindahLayar('materi') }
  const mulaiSoal = id => {
    const q = topikAktif?.soal.find(x => x.id === id)
    if (!q) return
    const draf = bacaDraf(id)
    setSoalId(id); setKode(draf !== null ? draf : q.kode); setHasil(null); setH(baru); setPesan([]); setKartu(null)
    setLokasiError(null); setModeTandai(false); setTebakBaris(null); setTrace(null); setIndeksTrace(0)
    pindahLayar('latihan')
  }
  const berikutnya = () => { if (soalBerikut) mulaiSoal(soalBerikut.id); else pindahLayar('daftar') }
  const ubahKode = v => { setKode(v); if (lokasiError) setLokasiError(null); if (trace) setTrace(null) }
  async function telusuri() {
    if (!s || s.bahasa === 'c') return
    setSibuk(true)
    const masukanAwal = s.kasus?.[0]?.[0] || ''
    const r = await run(kode, masukanAwal, true)
    setSibuk(false)
    setTrace(r)
    setIndeksTrace(0)
    mainkan('klik')
  }
  const tebakBarisKode = nomor => {
    if (!s || !hasil || hasil.lolos) return
    const nilai = nilaiTebakBaris(nomor, s.barisSalah)
    setTebakBaris({ baris: nomor, ...nilai })
    log('tebak_baris', hasil.jenis, h.level)
    mainkan(nilai.status === 'tepat' ? 'benar' : 'klik')
  }
  const pindahTrace = i => { setIndeksTrace(i); mainkan('baris') }

  async function jalankan() {
    if (!s) return
    setSibuk(true)
    const c = s.bahasa === 'c'
    const run1 = c ? runC : run
    const semua = await Promise.all(s.kasus.map(([masuk]) => run1(kode, masuk)))
    const i = semua.findIndex((x, k) => x.timeout || x.error || x.output.trim() !== s.kasus[k][1])
    const lolos = i === -1
    const r = lolos ? semua[0] : { ...semua[i], masuk: s.kasus[i][0], harap: s.kasus[i][1] }
    setSibuk(false)
    if (lolos) {
      const a = benar(ad, h.level); setAd(a.state); setHasil({ ...r, lolos }); log('benar')
      setLokasiError(null); setModeTandai(false); setTebakBaris(null)
      simpanStatusSoal(s.id, 'selesai', h.level, h.gagal + 1, a.state.level)
      ucap('tutor', `Benar. Programmu lolos semua uji. ${materi[s.konsep]}${a.naik ? ' Kamu naik level, coba soal yang lebih sulit.' : ''}`)
      mainkan('benar')
      if (a.naik) setTimeout(() => mainkan('naik'), 450)
    } else {
      const cErr = classifyError(kode, r, s), lokasi = parseLokasiError(c ? 'c' : 'python', r)
      if (cErr.sistem) {
        setHasil({ ...r, ...cErr }); setLokasiError(null); setModeTandai(false); setTebakBaris(null)
        mainkan('klik')
        return
      }
      const a = salah(ad, cErr.miskonsepsi)
      setAd(a.state); setH({ ...h, gagal: h.gagal + 1 }); setHasil({ ...r, ...cErr }); log('salah', cErr.jenis)
      setLokasiError(lokasi)
      setTebakBaris(null)
      setModeTandai(!lokasi && cErr.jenis === 'Logika')
      simpanStatusSoal(s.id, 'dicoba', h.level, h.gagal + 1, a.state.level)
      if (a.materi) setKartu(materi[a.materi])
      mainkan('salah')
    }
  }
  async function petunjuk() {
    if (!s || !hasil) return
    const level = nextHint(h)
    setSibuk(true)
    const payload = susunPayloadGemini({ kode, bahasa: s.bahasa || 'python', keluaran: `${hasil.output}\n${hasil.error || ''}`, jenis: hasil.jenis, level, konsep: s.konsep, riwayat: pesan.slice(-4) })
    const j = await call('hint', payload)
    setSibuk(false)
    ucap('tutor', j?.teks && !bocor(j.teks, level) ? j.teks : s.petunjuk[level - 1])
    setH({ ...h, level, gagalSaatHint: h.gagal }); log('petunjuk', hasil.jenis, level)
    if (!MODE_DEMO && bacaTokenSesi()) simpanKemajuanServer({ soal_id: s.id, status: kemajuan[s.id] === 'selesai' ? 'selesai' : 'dicoba', petunjuk_maks: level, percobaan: h.gagal })
    if (level === h.level && level < 4) ucap('tutor', 'Ubah dan jalankan kodemu dulu untuk membuka petunjuk berikutnya.')
    mainkan('petunjuk')
  }
  async function tanya(t) {
    if (!s) return
    const r = rencanaTanya(t, hasil, h.level)
    if (!r || tanyaRef.current) return
    ucap('siswa', r.teks)
    if (r.jenis === 'tolak') {
      ucap('tutor', `Aku tidak memberi jawaban jadi. ${h.level ? s.petunjuk[h.level - 1] : 'Jalankan kodemu, lalu minta petunjuk.'}`)
      log('tanya', hasil?.jenis)
      return
    }
    if (r.jenis === 'jalankan') {
      ucap('tutor', 'Jalankan kodemu dulu, lalu tanyakan lagi. Aku perlu melihat keluaran dan errornya.')
      log('tanya', hasil?.jenis)
      return
    }
    tanyaRef.current = true
    setMemuatTanya(true)
    try {
      const payload = susunPayloadGemini({ kode, bahasa: s.bahasa || 'python', keluaran: `${hasil.output}\n${hasil.error || ''}`, jenis: hasil.jenis, konsep: s.konsep, level: r.level, pertanyaan: r.teks, riwayat: pesan.slice(-4) })
      const j = await call('hint', payload)
      ucap('tutor', balasanTutor(j, r.level).teks)
    } finally {
      tanyaRef.current = false
      setMemuatTanya(false)
    }
    log('tanya', hasil.jenis)
  }
  const gantiTema = () => setTema(t => t === 'gelap' ? 'terang' : 'gelap')
  const pindahTab = t => {
    const aman = t === 'Guru' && !tampilGuru ? 'Latihan' : t
    setTujuanTab(t)
    setHero(false)
    setTab(aman)
    mainkan('klik')
  }
  const keHero = () => { setHero(true); mainkan('klik') }
  const gantiProfil = v => {
    setProfil(v); setAd(awal)
    if (s) { setKode(s.kode); setHasil(null); setH(baru); setPesan([]); setKartu(null); setLokasiError(null); setModeTandai(false); setTebakBaris(null) }
  }

  const menuTab = [['Latihan', Code2], ['Kuis', ListChecks], ...(tampilGuru ? [['Guru', GraduationCap]] : [])]
  const perluLogin = !MODE_DEMO && !akun && !hero
  const perluPersetujuan = !MODE_DEMO && akun?.perlu_persetujuan && !hero
  const tabAktif = tab === 'Guru' && !tampilGuru ? 'Latihan' : tab
  const c = s?.bahasa === 'c'

  return (<div className="min-h-screen">
    <header className="relative z-30 border-b border-garis bg-latar/85 backdrop-blur sm:sticky sm:top-0">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-4 gap-y-3 px-4 py-3">
        <div className="flex items-center gap-2.5">
          <span className="grid h-10 w-10 -rotate-3 place-items-center rounded-2xl bg-aksen font-mono text-sm font-bold text-aksenTeks" aria-hidden="true">&gt;_</span>
          <div>
            <h1 className="text-lg leading-none font-extrabold tracking-tight">
              <button type="button" onClick={keHero} className="-mx-1 inline-flex min-h-11 items-center rounded-lg px-1 transition hover:text-aksen" title="Kembali ke halaman pembuka">DebugBuddy</button>
            </h1>
            <p className="mt-1 font-skrip text-[17px] leading-none font-bold text-aksen">tutor debugging yang sabar</p>
          </div>
        </div>
        <nav aria-label="Menu utama" className="order-3 flex w-full gap-1 rounded-full border border-garis bg-kartu p-1 sm:order-none sm:ml-4 sm:w-auto">
          {menuTab.map(([t, Ikon]) => <button key={t} aria-pressed={!hero && tabAktif === t} className={`tab gap-1.5 ${!hero && tabAktif === t ? 'tab-aktif' : ''}`} onClick={() => pindahTab(t)}><Ikon size={16} aria-hidden="true" />{t}</button>)}
        </nav>
        <div className="ml-auto flex flex-wrap items-center gap-2">
          {tampilModeUji && (
            <Pilih
              label={MODE_DEMO ? 'Profil uji' : 'Mode uji'}
              labelClassName="hidden text-xs text-redup sm:inline"
              mode="popover"
              nilai={profil}
              opsi={[1, 2, 3, 4, 5, 6].map(n => ({ nilai: `P${n}`, teks: `P${n}` }))}
              onPilih={gantiProfil}
            />
          )}
          {akun && (
            <div className="flex items-center gap-2 rounded-full border border-garis bg-kartu py-1 pr-1 pl-1.5">
              {akun.foto ? (
                <img src={akun.foto} alt="" referrerPolicy="no-referrer" className="h-7 w-7 rounded-full object-cover" />
              ) : (
                <span className="grid h-7 w-7 place-items-center rounded-full bg-aksenLembut text-xs font-bold text-aksen" aria-hidden="true">{(akun.nama || 'S').slice(0, 1).toUpperCase()}</span>
              )}
              <span className="hidden max-w-28 truncate text-xs font-semibold sm:inline">{akun.nama}</span>
              {akun.peran === 'siswa' && (
                <button
                  type="button"
                  onClick={() => { setInputKodeKelas(akun.kode_kelas || ''); setPesanKodeKelas(''); setBukaKodeKelas(v => !v) }}
                  className={`rounded-full px-2 py-0.5 font-mono text-[11px] font-semibold transition ${akun.kode_kelas ? 'bg-aksenLembut text-aksen' : 'bg-kuning text-kuningTeks'}`}
                  title="Atur kode kelas dari guru"
                >
                  {akun.kode_kelas || 'Isi kode kelas'}
                </button>
              )}
              <button type="button" className="btn-ikon h-8 w-8 border-0" aria-label="Keluar dari akun" title="Keluar" onClick={keluar}>
                <LogOut size={15} aria-hidden="true" />
              </button>
            </div>
          )}
          <button type="button" className="btn-ikon" aria-label={tema === 'gelap' ? 'Ganti ke tema terang' : 'Ganti ke tema gelap'} title={tema === 'gelap' ? 'Tema terang' : 'Tema gelap'} aria-pressed={tema === 'gelap'} onClick={gantiTema}>{tema === 'gelap' ? <IkonMatahari /> : <IkonBulan />}</button>
          <AudioPanel nilai={audio} onUbah={setAudio} />
        </div>
      </div>
    </header>

    {bukaKodeKelas && akun?.peran === 'siswa' && (
      <div className="border-b border-garis bg-kartu px-4 py-3">
        <form onSubmit={simpanUbahKodeKelas} className="mx-auto flex max-w-6xl flex-wrap items-center gap-2.5 text-sm">
          <label htmlFor="ubah-kode-kelas" className="font-semibold">Kode kelas dari guru:</label>
          <input
            id="ubah-kode-kelas"
            type="text"
            className="pilih min-h-9 w-44 py-1 font-mono text-xs"
            placeholder="Mis. X-IPA-1"
            maxLength={40}
            value={inputKodeKelas}
            onChange={e => setInputKodeKelas(e.target.value)}
          />
          <button type="submit" className="btn btn-utama min-h-9 px-4 text-xs" disabled={sibukKodeKelas}>
            {sibukKodeKelas ? 'Menyimpan...' : 'Simpan'}
          </button>
          <button type="button" className="btn min-h-9 px-3 text-xs" onClick={() => setBukaKodeKelas(false)}>Tutup</button>
          {pesanKodeKelas && <span role="alert" className="text-xs font-semibold text-bahaya">{pesanKodeKelas}</span>}
        </form>
      </div>
    )}

    {galatSimpan && (
      <div role="alert" className="border-b border-bahaya/30 bg-bahayaLembut px-4 py-2 text-center text-xs text-bahaya">
        {galatSimpan}
      </div>
    )}

    {MODE_DEMO && (
      <div className="border-b border-garis bg-aksenLembut/60 px-4 py-2 text-center text-xs text-teks">
        Mode demo tanpa login: <code>VITE_GOOGLE_CLIENT_ID</code> belum diatur, kemajuan dan log hanya tersimpan di browser ini.
      </div>
    )}

    <main className={hero ? '' : 'mx-auto max-w-6xl px-4 py-5 sm:py-7'}>
      {hero ? <Hero onMulai={() => pindahTab('Latihan')} onGuru={() => pindahTab('Guru')} /> : perluLogin ? (
        <LoginCard pesanSesi={pesanSesi} onBerhasil={saatMasuk} onBatal={keHero} />
      ) : perluPersetujuan ? (
        <PersetujuanCard profil={akun} onSelesai={saatPersetujuanSelesai} />
      ) : tabAktif === 'Kuis' ? (
        <Quiz key={profil} profil={profil} modeUji={modeUjiAktif} />
      ) : tabAktif === 'Guru' ? (
        <TeacherDashboard modeDemo={MODE_DEMO} />
      ) : layar === 'latihan' && s ? (<>
        <div className="mb-4 flex flex-wrap items-center gap-2">
          <button type="button" className="btn" onClick={() => pindahLayar('daftar')}><ArrowLeft size={16} aria-hidden="true" /> Kembali ke daftar soal</button>
          <span className="chip bg-aksenLembut text-aksen">{topikAktif.judul}</span>
          <span className="chip bg-kartu2 text-redup">{bahasaAktif?.nama || topikAktif.bahasa}</span>
        </div>
        <div className="grid gap-5 lg:grid-cols-[minmax(0,1.55fr)_minmax(0,1fr)]">
          <section className="kartu anim-naik min-w-0 p-4 sm:p-5">
            <div className="mb-3 flex flex-wrap items-center gap-2">
              <h2 className="text-lg font-extrabold tracking-tight">{s.judul}</h2>
              <span className="chip shrink-0 bg-aksenLembut text-aksen">Level {s.level}</span>
              <span className="chip shrink-0 bg-kuning text-kuningTeks">Level kamu: {ad.level}</span>
            </div>
            <p className="mb-2 text-[15px]">{s.tugas}</p>
            <div className="mb-3 grid gap-1.5 rounded-2xl bg-latar p-3 text-xs text-redup sm:grid-cols-2">
              <p><b className="text-teks">Masukan:</b> {s.formatMasukan}</p>
              <p><b className="text-teks">Keluaran:</b> {s.formatKeluaran}</p>
            </div>
            <CodeEditor
              ref={editorRef}
              value={kode}
              onChange={ubahKode}
              bahasa={c ? 'c' : 'python'}
              ariaLabel={`Kode ${c ? 'C' : 'Python'}`}
              barisError={lokasiError?.baris || null}
              barisTandai={trace?.jejak?.[indeksTrace]?.baris || tebakBaris?.baris || null}
              modeTandai={modeTandai}
              onTandaiBaris={tebakBarisKode}
            />
            {lokasiError && (
              <div role="status" className="anim-naik mt-3 flex flex-wrap items-center gap-3 rounded-2xl border border-bahaya/40 bg-bahayaLembut px-3.5 py-2.5 text-sm">
                <AlertCircle size={18} className="shrink-0 text-bahaya" aria-hidden="true" />
                <div className="min-w-0 flex-1">
                  <p className="font-bold text-bahaya">Baris {lokasiError.baris}{lokasiError.kolom ? `, kolom ${lokasiError.kolom}` : ''}</p>
                  <p className="text-xs text-teks">{errorRamah[hasil?.jenis] || errorRamah.CompileError}</p>
                </div>
                <button
                  type="button"
                  className="btn min-h-9 px-3 text-xs"
                  onClick={() => editorRef.current?.lompatKeBaris(lokasiError.baris)}
                >
                  <LocateFixed size={15} aria-hidden="true" /> Lompat ke baris
                </button>
              </div>
            )}
            <div className="mt-3 flex flex-wrap items-center gap-3">
              <button className="btn btn-utama min-h-11 px-5" onClick={jalankan} disabled={sibuk || (!c && status !== 'siap')}>
                {sibuk ? <><LoaderCircle size={18} className="animate-spin" aria-hidden="true" /> Menjalankan...</> : <><Play size={18} aria-hidden="true" /> Jalankan</>}
              </button>
              {!c && (
                <button
                  type="button"
                  className="btn min-h-11 px-4"
                  onClick={telusuri}
                  disabled={sibuk || status !== 'siap'}
                >
                  <Footprints size={16} aria-hidden="true" /> Telusuri kode
                </button>
              )}
              {hasil && !hasil.lolos && hasil.jenis === 'Logika' && (
                <button
                  type="button"
                  aria-pressed={modeTandai}
                  className={`btn min-h-11 px-4 ${modeTandai ? 'border-kuningBatas bg-kuning text-kuningTeks' : ''}`}
                  onClick={() => setModeTandai(m => !m)}
                >
                  <Crosshair size={16} aria-hidden="true" /> {modeTandai ? 'Selesai menandai' : 'Tandai baris curiga'}
                </button>
              )}
              <span className="text-xs text-redup">{c ? 'Dikompilasi lewat wandbox.org, butuh internet. Telusuri kode belum tersedia untuk C.' : status === 'siap' ? 'Python siap di browser.' : status === 'gagal' ? 'Python gagal dimuat, muat ulang halaman.' : 'Memuat Python...'}</span>
            </div>
            {trace && (
              <TracePanel
                trace={trace}
                indeks={indeksTrace}
                onPindah={pindahTrace}
                onTutup={() => setTrace(null)}
              />
            )}
            {modeTandai && hasil && !hasil.lolos && (
              <p className="mt-2 text-xs text-redup">Ketuk nomor baris di sisi kiri editor untuk menebak sumber kesalahan logika. Tebakan tidak menaikkan tingkat petunjuk.</p>
            )}
            {tebakBaris && (
              <div role="status" className={`anim-pop mt-2 rounded-2xl border-l-4 px-3.5 py-2.5 text-sm ${
                tebakBaris.status === 'tepat' ? 'border-ok bg-okLembut/70' : tebakBaris.status === 'dekat' ? 'border-kuningGaris bg-kuningLembut/70' : 'border-garis bg-latar'
              }`}>
                <p><b>Baris {tebakBaris.baris} · {tebakBaris.label}.</b> {tebakBaris.pesan}</p>
              </div>
            )}
            {hasil && <div key={`${s.id}-${h.gagal}-${hasil.lolos}`} className={`anim-pop mt-4 overflow-hidden rounded-2xl border bg-kode text-kodeTeks ${hasil.lolos ? 'border-ok/50' : 'border-bahaya/50'}`}>
              <div className="flex items-center justify-between gap-2 border-b border-kodeGaris px-3.5 py-2 text-xs">
                <span className="font-mono text-kodeTeks/60">keluaran{hasil.jenis ? ` · ${hasil.jenis}` : ''}</span>
                <span className={`chip ${hasil.lolos ? 'bg-ok/20 text-ok' : 'bg-bahaya/20 text-bahaya'}`}>{hasil.lolos ? 'Lolos' : 'Belum lolos'}</span>
              </div>
              {!hasil.lolos && errorRamah[hasil.jenis] && (
                <p className="border-b border-kodeGaris bg-kodeTeks/5 px-3.5 py-2 text-xs text-kodeTeks/90">{errorRamah[hasil.jenis]}</p>
              )}
              {!hasil.lolos && !hasil.error && !hasil.timeout ? (
                <div aria-live="polite" className="p-3.5 text-xs">
                  {hasil.masuk ? <p className="mb-2 text-kodeTeks/70">Untuk masukan: <code className="rounded bg-kodeGaris/70 px-1.5 py-0.5 font-mono text-kodeTeks">{hasil.masuk}</code></p> : null}
                  <div className="overflow-x-auto">
                    <table className="w-full min-w-[320px] border-collapse font-mono text-xs">
                      <thead>
                        <tr className="border-b border-kodeGaris text-left text-kodeTeks/70">
                          <th className="py-1.5 pr-2 font-semibold">#</th>
                          <th className="py-1.5 pr-3 font-semibold">Keluaranmu</th>
                          <th className="py-1.5 pr-3 font-semibold">Seharusnya</th>
                          <th className="py-1.5 font-semibold">Status</th>
                        </tr>
                      </thead>
                      <tbody>
                        {bandingkanKeluaran(hasil.output, hasil.harap).map(row => (
                          <tr key={row.nomor} className={row.sama ? 'border-b border-kodeGaris/40' : 'border-b border-bahaya/40 bg-bahaya/15'}>
                            <td className="py-1.5 pr-2 text-kodeTeks/60">{row.nomor}</td>
                            <td className="py-1.5 pr-3 whitespace-pre">{formatBarisSpasi(row.aktual)}</td>
                            <td className="py-1.5 pr-3 whitespace-pre">{formatBarisSpasi(row.target)}</td>
                            <td className="py-1.5 font-sans">
                              {row.sama ? <span className="text-ok">sama</span> : <span className="text-bahaya">{row.catatan || 'berbeda'}</span>}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              ) : (
                <pre aria-live="polite" className="max-h-64 overflow-auto px-3.5 py-3 font-mono text-sm whitespace-pre-wrap">{hasil.output}{hasil.error && `\n${hasil.error}${hasil.baris ? ` (baris ${hasil.baris})` : ''}`}{hasil.lolos ? '\nLolos' : ''}</pre>
              )}
            </div>}
            {kartu && <aside key={kartu} className="anim-naik mt-4 flex items-start gap-3 rounded-2xl border-l-4 border-kuningGaris bg-kuningLembut/70 p-4 text-sm"><Gita ekspresi="menyemangati" ukuran={56} className="shrink-0" /><div><p className="mb-1 font-bold">Gita · Pelajari dulu.</p><p>{kartu}</p></div></aside>}
            {hasil?.lolos && <div key={`gita-${s.id}-${h.gagal}`} className="anim-naik mt-4 rounded-2xl border border-aksen/20 bg-aksenLembut/60 p-4 text-sm">
              <div className="flex flex-wrap items-center gap-3">
                <Gita ekspresi="senang" ukuran={64} className="shrink-0" />
                <div className="min-w-0 flex-1">
                  <p className="font-bold">Selamat, kodemu lolos semua uji!</p>
                  <p className="mt-0.5 text-redup">{soalBerikut ? 'Lanjut ke soal berikutnya, atau ulangi dulu bila mau.' : 'Ini soal terakhir di topik ini. Kembali ke daftar untuk memilih topik lain.'}</p>
                </div>
                <button type="button" className="btn btn-utama min-h-11 px-5" onClick={berikutnya}>
                  {soalBerikut ? <>Berikutnya <ChevronRight size={18} aria-hidden="true" /></> : 'Kembali ke daftar'}
                </button>
              </div>
              <dl className="mt-3 grid grid-cols-2 gap-2 border-t border-aksen/15 pt-3 text-xs sm:grid-cols-3">
                <div className="rounded-xl bg-kartu/80 px-3 py-2">
                  <dt className="text-redup">Percobaan</dt>
                  <dd className="mt-0.5 font-bold text-teks">{h.gagal + 1} kali</dd>
                </div>
                <div className="rounded-xl bg-kartu/80 px-3 py-2">
                  <dt className="text-redup">Petunjuk terpakai</dt>
                  <dd className="mt-0.5 font-bold text-teks">{h.level} dari 4</dd>
                </div>
                <div className="col-span-2 rounded-xl bg-kartu/80 px-3 py-2 sm:col-span-1">
                  <dt className="text-redup">Konsep dikuasai</dt>
                  <dd className="mt-0.5 font-bold text-teks">{s.konsep.replaceAll('_', ' ')}</dd>
                </div>
              </dl>
            </div>}
          </section>
          <TutorChat pesan={pesan} onHint={petunjuk} onTanya={tanya} sibuk={sibuk} memuat={memuatTanya} aktif={hasil && !hasil.lolos} ekspresi={sibuk || memuatTanya ? 'berpikir' : hasil?.lolos ? 'senang' : hasil ? 'menyemangati' : 'menyapa'} />
        </div>
      </>) : (<>
        {layar === 'kelas' && <Panduan />}
        <Belajar
          layar={layar}
          kelasId={kelasId}
          bahasaId={bahasaId}
          topikId={topikId}
          kemajuan={kemajuan}
          onPindah={pindahLayar}
          onPilihKelas={pilihKelas}
          onPilihBahasa={pilihBahasa}
          onPilihTopik={pilihTopik}
          onMulai={mulaiSoal}
          runner={{ status, run }}
        />
      </>)}
    </main>
  </div>)
}
