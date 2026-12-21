import { useState } from 'react'
import soal from './data/soal.json'
import materi from './data/misconceptions.json'
import { useRunner, runCpp } from './components/CodeRunner'
import TutorChat from './components/TutorChat'
import Quiz from './components/Quiz'
import Panduan from './components/Panduan'
import TeacherDashboard from './components/TeacherDashboard'
import { classifyError } from './logic/classifyError'
import { nextHint, mintaJawaban, bocor } from './logic/hintLadder'
import { awal, salah, benar } from './logic/adaptRules'
import { call, catat } from './api'

const baru = { level: 0, gagal: 0, gagalSaatHint: 0 }
export default function App() {
  const [tab, setTab] = useState('Latihan'), [profil, setProfil] = useState('P1')
  const [s, setS] = useState(soal[0]), [kode, setKode] = useState(soal[0].kode)
  const [hasil, setHasil] = useState(null), [h, setH] = useState(baru), [ad, setAd] = useState(awal)
  const [pesan, setPesan] = useState([]), [kartu, setKartu] = useState(null), [sibuk, setSibuk] = useState(false)
  const { status, run } = useRunner()
  const ucap = (dari, teks) => setPesan(p => [...p, { dari, teks }])
  const log = (hasil, jenis, level = h.level) => catat('log_interaksi', { profil_id: profil, soal_id: s.id, jenis_error: jenis || '', konsep: s.konsep, level_petunjuk: level, jumlah_percobaan: h.gagal, hasil })
  const buka = id => { const x = soal.find(q => q.id === id); setS(x); setKode(x.kode); setHasil(null); setH(baru); setPesan([]); setKartu(null) }

  const cpp = s.bahasa === 'cpp'
  async function jalankan() {
    setSibuk(true)
    const run1 = cpp ? runCpp : run
    const semua = await Promise.all(s.kasus.map(([masuk]) => run1(kode, masuk)))
    const i = semua.findIndex((x, k) => x.timeout || x.error || x.output.trim() !== s.kasus[k][1])
    const lolos = i === -1
    const r = lolos ? semua[0] : { ...semua[i], masuk: s.kasus[i][0], harap: s.kasus[i][1] }
    setSibuk(false)
    if (lolos) {
      const a = benar(ad, h.level); setAd(a.state); setHasil({ ...r, lolos }); log('benar')
      ucap('tutor', `Benar. Programmu lolos semua uji. ${materi[s.konsep]}${a.naik ? ' Kamu naik level, coba soal yang lebih sulit.' : ''}`)
    } else {
      const c = classifyError(kode, r, s), a = salah(ad, c.miskonsepsi)
      setAd(a.state); setH({ ...h, gagal: h.gagal + 1 }); setHasil({ ...r, ...c }); log('salah', c.jenis)
      if (a.materi) setKartu(materi[a.materi])
    }
  }
  async function petunjuk() {
    const level = nextHint(h)
    setSibuk(true)
    const j = await call('hint', { kode, bahasa: s.bahasa || 'python', keluaran: `${hasil.output}\n${hasil.error || ''}`, jenis: hasil.jenis, level, konsep: s.konsep, riwayat: pesan.slice(-4) })
    setSibuk(false)
    ucap('tutor', j?.teks && !bocor(j.teks, level) ? j.teks : s.petunjuk[level - 1])
    setH({ ...h, level, gagalSaatHint: h.gagal }); log('petunjuk', hasil.jenis, level)
    if (level === h.level && level < 4) ucap('tutor', 'Ubah dan jalankan kodemu dulu untuk membuka petunjuk berikutnya.')
  }
  function tanya(t) {
    ucap('siswa', t)
    ucap('tutor', mintaJawaban(t) ? `Aku tidak memberi jawaban jadi. ${h.level ? s.petunjuk[h.level - 1] : 'Jalankan kodemu, lalu minta petunjuk.'}` : 'Jalankan kodemu, lalu tekan Minta petunjuk agar aku bisa melihat hasilnya.')
    log('tanya', hasil?.jenis)
  }

  return (<main>
    <header><h1>DebugBuddy</h1>
      <nav>{['Latihan', 'Kuis', 'Guru'].map(t => <button key={t} aria-pressed={tab === t} onClick={() => setTab(t)}>{t}</button>)}</nav>
      <label>Profil uji <select value={profil} onChange={e => { setProfil(e.target.value); setAd(awal); buka(soal[0].id) }}>{[1, 2, 3, 4, 5, 6].map(n => <option key={n}>P{n}</option>)}</select></label></header>
    {tab === 'Kuis' ? <Quiz key={profil} profil={profil} /> : tab === 'Guru' ? <TeacherDashboard /> : <>
      <Panduan />
      <div className="kolom">
      <section>
        <label>Soal (level kamu: {ad.level}) <select value={s.id} disabled={sibuk} onChange={e => buka(e.target.value)}>{soal.map(q => <option key={q.id} value={q.id}>Level {q.level}{q.bahasa === 'cpp' ? ' C++' : ''}: {q.judul}</option>)}</select></label>
        <p>{s.tugas}</p>
        <textarea aria-label={`Kode ${cpp ? 'C++' : 'Python'}`} spellCheck="false" maxLength={2000} value={kode} onChange={e => setKode(e.target.value)} />
        <button onClick={jalankan} disabled={sibuk || (!cpp && status !== 'siap')}>{cpp || status === 'siap' ? 'Jalankan' : status === 'gagal' ? 'Python gagal dimuat, muat ulang halaman' : 'Memuat Python…'}</button>
        {hasil && <pre aria-live="polite">{hasil.output}{hasil.error && `\n${hasil.error}${hasil.baris ? ` (baris ${hasil.baris})` : ''}`}{hasil.lolos ? '\nLolos' : `\nDiharapkan: ${hasil.harap || '(kosong)'}${hasil.masuk ? ` untuk masukan ${hasil.masuk}` : ''}`}</pre>}
        {kartu && <p className="materi"><b>Pelajari dulu.</b> {kartu}</p>}
      </section>
      <TutorChat pesan={pesan} onHint={petunjuk} onTanya={tanya} sibuk={sibuk} aktif={hasil && !hasil.lolos} />
    </div>
    </>}
  </main>)
}
