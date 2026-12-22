import { useEffect, useRef, useState } from 'react'
import materi from './data/misconceptions.json'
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
import { IkonBulan, IkonMatahari, IkonSuara, IkonBisu } from './components/Ikon'
import { Play, LoaderCircle, Code2, ListChecks, GraduationCap, ArrowLeft, ChevronRight } from 'lucide-react'
import Gita from './components/Gita'
import { classifyError } from './logic/classifyError'
import { nextHint, bocor } from './logic/hintLadder'
import { rencanaTanya, balasanTutor } from './logic/tanya'
import { awal, salah, benar } from './logic/adaptRules'
import { bacaKemajuan, simpanKemajuan } from './logic/kemajuan'
import { call, catat } from './api'
import { mainkan } from './audio'

const baru = { level: 0, gagal: 0, gagalSaatHint: 0 }
const ambil = k => { try { return localStorage.getItem(k) } catch { return null } }
const simpan = (k, v) => { try { localStorage.setItem(k, v) } catch {} }

export default function App() {
  const [tab, setTab] = useState('Latihan'), [profil, setProfil] = useState('P1')
  const [hero, setHero] = useState(true)
  const [layar, setLayar] = useState('kelas')
  const [kelasId, setKelasId] = useState(null)
  const [bahasaId, setBahasaId] = useState(null)
  const [topikId, setTopikId] = useState(null)
  const [soalId, setSoalId] = useState(null)
  const [kemajuan, setKemajuan] = useState(bacaKemajuan)
  const [kode, setKode] = useState('')
  const [hasil, setHasil] = useState(null), [h, setH] = useState(baru), [ad, setAd] = useState(awal)
  const [pesan, setPesan] = useState([]), [kartu, setKartu] = useState(null), [sibuk, setSibuk] = useState(false)
  const [memuatTanya, setMemuatTanya] = useState(false)
  const tanyaRef = useRef(false)
  const [tema, setTema] = useState(() => ambil('db-tema') || (window.matchMedia?.('(prefers-color-scheme: dark)').matches ? 'gelap' : 'terang'))
  const [bunyi, setBunyi] = useState(() => ambil('db-bunyi') !== 'mati')
  const { status, run } = useRunner()
  useEffect(() => { document.documentElement.classList.toggle('dark', tema === 'gelap'); simpan('db-tema', tema) }, [tema])
  useEffect(() => { simpan('db-bunyi', bunyi ? 'nyala' : 'mati') }, [bunyi])

  const topikAktif = semuaTopik.find(t => t.id === topikId) || null
  const soalAktif = topikAktif?.soal.find(q => q.id === soalId) || null
  const s = soalAktif ? { ...soalAktif, bahasa: topikAktif.bahasa } : null
  const bahasaAktif = kurikulum.bahasa.find(b => b.id === (bahasaId || topikAktif?.bahasa)) || null
  const indeksSoal = topikAktif && s ? topikAktif.soal.findIndex(q => q.id === s.id) : -1
  const soalBerikut = indeksSoal >= 0 ? topikAktif.soal[indeksSoal + 1] || null : null

  const ucap = (dari, teks) => setPesan(p => [...p, { dari, teks }])
  const log = (hasil, jenis, level = h.level) => catat('log_interaksi', { profil_id: profil, soal_id: s.id, jenis_error: jenis || '', konsep: s.konsep, level_petunjuk: level, jumlah_percobaan: h.gagal, hasil })

  const pindahLayar = l => { setLayar(l); if (bunyi) mainkan('klik') }
  const pilihKelas = id => {
    if (id !== kelasId) { setKelasId(id); setBahasaId(null); setTopikId(null) }
    pindahLayar('bahasa')
  }
  const pilihBahasa = id => { setBahasaId(id); pindahLayar('topik') }
  const pilihTopik = id => { setTopikId(id); pindahLayar('materi') }
  const mulaiSoal = id => {
    const q = topikAktif?.soal.find(x => x.id === id)
    if (!q) return
    setSoalId(id); setKode(q.kode); setHasil(null); setH(baru); setPesan([]); setKartu(null)
    pindahLayar('latihan')
  }
  const berikutnya = () => { if (soalBerikut) mulaiSoal(soalBerikut.id); else pindahLayar('daftar') }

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
      setKemajuan(prev => {
        if (prev[s.id] === 'selesai') return prev
        const next = { ...prev, [s.id]: 'selesai' }; simpanKemajuan(next); return next
      })
      ucap('tutor', `Benar. Programmu lolos semua uji. ${materi[s.konsep]}${a.naik ? ' Kamu naik level, coba soal yang lebih sulit.' : ''}`)
      if (bunyi) mainkan('benar')
    } else {
      const cErr = classifyError(kode, r, s), a = salah(ad, cErr.miskonsepsi)
      setAd(a.state); setH({ ...h, gagal: h.gagal + 1 }); setHasil({ ...r, ...cErr }); log('salah', cErr.jenis)
      setKemajuan(prev => {
        if (prev[s.id] === 'selesai' || prev[s.id] === 'dicoba') return prev
        const next = { ...prev, [s.id]: 'dicoba' }; simpanKemajuan(next); return next
      })
      if (a.materi) setKartu(materi[a.materi])
      if (bunyi) mainkan('salah')
    }
  }
  async function petunjuk() {
    if (!s || !hasil) return
    const level = nextHint(h)
    setSibuk(true)
    const j = await call('hint', { kode, bahasa: s.bahasa || 'python', keluaran: `${hasil.output}\n${hasil.error || ''}`, jenis: hasil.jenis, level, konsep: s.konsep, riwayat: pesan.slice(-4) })
    setSibuk(false)
    ucap('tutor', j?.teks && !bocor(j.teks, level) ? j.teks : s.petunjuk[level - 1])
    setH({ ...h, level, gagalSaatHint: h.gagal }); log('petunjuk', hasil.jenis, level)
    if (level === h.level && level < 4) ucap('tutor', 'Ubah dan jalankan kodemu dulu untuk membuka petunjuk berikutnya.')
    if (bunyi) mainkan('petunjuk')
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
      const j = await call('hint', { kode, bahasa: s.bahasa || 'python', keluaran: `${hasil.output}\n${hasil.error || ''}`, jenis: hasil.jenis, konsep: s.konsep, level: r.level, pertanyaan: r.teks, riwayat: pesan.slice(-4) })
      ucap('tutor', balasanTutor(j, r.level).teks)
    } finally {
      tanyaRef.current = false
      setMemuatTanya(false)
    }
    log('tanya', hasil.jenis)
  }
  const gantiTema = () => setTema(t => t === 'gelap' ? 'terang' : 'gelap')
  const gantiBunyi = () => { const b = !bunyi; setBunyi(b); if (b) mainkan('klik') }
  const pindahTab = t => { setHero(false); setTab(t); if (bunyi) mainkan('klik') }
  const keHero = () => { setHero(true); if (bunyi) mainkan('klik') }
  const gantiProfil = v => {
    setProfil(v); setAd(awal)
    if (s) { setKode(s.kode); setHasil(null); setH(baru); setPesan([]); setKartu(null) }
  }

  const c = s?.bahasa === 'c'
  return (<div className="min-h-screen">
    <header className="z-20 border-b border-garis bg-latar/85 backdrop-blur sm:sticky sm:top-0">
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
          {[['Latihan', Code2], ['Kuis', ListChecks], ['Guru', GraduationCap]].map(([t, Ikon]) => <button key={t} aria-pressed={!hero && tab === t} className={`tab gap-1.5 ${!hero && tab === t ? 'tab-aktif' : ''}`} onClick={() => pindahTab(t)}><Ikon size={16} aria-hidden="true" />{t}</button>)}
        </nav>
        <div className="ml-auto flex items-center gap-2">
          <Pilih
            label="Profil uji"
            labelClassName="hidden text-xs text-redup sm:inline"
            mode="popover"
            nilai={profil}
            opsi={[1, 2, 3, 4, 5, 6].map(n => ({ nilai: `P${n}`, teks: `P${n}` }))}
            onPilih={gantiProfil}
          />
          <button type="button" className="btn-ikon" aria-label={tema === 'gelap' ? 'Ganti ke tema terang' : 'Ganti ke tema gelap'} title={tema === 'gelap' ? 'Tema terang' : 'Tema gelap'} aria-pressed={tema === 'gelap'} onClick={gantiTema}>{tema === 'gelap' ? <IkonMatahari /> : <IkonBulan />}</button>
          <button type="button" className="btn-ikon" aria-label={bunyi ? 'Matikan suara' : 'Nyalakan suara'} title={bunyi ? 'Suara nyala' : 'Suara mati'} aria-pressed={bunyi} onClick={gantiBunyi}>{bunyi ? <IkonSuara /> : <IkonBisu />}</button>
        </div>
      </div>
    </header>

    <main className={hero ? '' : 'mx-auto max-w-6xl px-4 py-5 sm:py-7'}>
      {hero ? <Hero onMulai={() => pindahTab('Latihan')} onGuru={() => pindahTab('Guru')} /> : tab === 'Kuis' ? <Quiz key={profil} profil={profil} /> : tab === 'Guru' ? <TeacherDashboard /> : layar === 'latihan' && s ? (<>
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
            <CodeEditor value={kode} onChange={setKode} bahasa={c ? 'c' : 'python'} ariaLabel={`Kode ${c ? 'C' : 'Python'}`} />
            <div className="mt-3 flex flex-wrap items-center gap-3">
              <button className="btn btn-utama min-h-11 px-5" onClick={jalankan} disabled={sibuk || (!c && status !== 'siap')}>
                {sibuk ? <><LoaderCircle size={18} className="animate-spin" aria-hidden="true" /> Menjalankan...</> : <><Play size={18} aria-hidden="true" /> Jalankan</>}
              </button>
              <span className="text-xs text-redup">{c ? 'Dikompilasi lewat wandbox.org, butuh internet.' : status === 'siap' ? 'Python siap di browser.' : status === 'gagal' ? 'Python gagal dimuat, muat ulang halaman.' : 'Memuat Python...'}</span>
            </div>
            {hasil && <div key={`${s.id}-${h.gagal}-${hasil.lolos}`} className={`anim-pop mt-4 overflow-hidden rounded-2xl border bg-kode text-kodeTeks ${hasil.lolos ? 'border-ok/50' : 'border-bahaya/50'}`}>
              <div className="flex items-center justify-between gap-2 border-b border-kodeGaris px-3.5 py-2 text-xs">
                <span className="font-mono text-kodeTeks/60">keluaran</span>
                <span className={`chip ${hasil.lolos ? 'bg-ok/20 text-ok' : 'bg-bahaya/20 text-bahaya'}`}>{hasil.lolos ? 'Lolos' : 'Belum lolos'}</span>
              </div>
              <pre aria-live="polite" className="max-h-64 overflow-auto px-3.5 py-3 font-mono text-sm whitespace-pre-wrap">{hasil.output}{hasil.error && `\n${hasil.error}${hasil.baris ? ` (baris ${hasil.baris})` : ''}`}{hasil.lolos ? '\nLolos' : `\nDiharapkan: ${hasil.harap || '(kosong)'}${hasil.masuk ? ` untuk masukan ${hasil.masuk}` : ''}`}</pre>
            </div>}
            {kartu && <aside key={kartu} className="anim-naik mt-4 flex items-start gap-3 rounded-2xl border-l-4 border-kuningGaris bg-kuningLembut/70 p-4 text-sm"><Gita ekspresi="menyemangati" ukuran={56} className="shrink-0" /><div><p className="mb-1 font-bold">Gita · Pelajari dulu.</p><p>{kartu}</p></div></aside>}
            {hasil?.lolos && <div key={`gita-${s.id}-${h.gagal}`} className="anim-naik mt-4 flex flex-wrap items-center gap-3 rounded-2xl border border-aksen/20 bg-aksenLembut/60 p-4 text-sm">
              <Gita ekspresi="senang" ukuran={64} className="shrink-0" />
              <div className="min-w-0 flex-1">
                <p className="font-bold">Selamat, kodemu lolos semua uji!</p>
                <p className="mt-0.5 text-redup">{soalBerikut ? 'Lanjut ke soal berikutnya, atau ulangi dulu bila mau.' : 'Ini soal terakhir di topik ini. Kembali ke daftar untuk memilih topik lain.'}</p>
              </div>
              <button type="button" className="btn btn-utama min-h-11 px-5" onClick={berikutnya}>
                {soalBerikut ? <>Berikutnya <ChevronRight size={18} aria-hidden="true" /></> : 'Kembali ke daftar'}
              </button>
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
