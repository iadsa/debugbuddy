import { useCallback, useEffect, useState } from 'react'
import { CheckCircle2, ChevronRight, Flame, Heart, Play, RotateCcw, Scissors, Timer, Trophy, XCircle, Zap } from 'lucide-react'
import Gita from './Gita'
import kuis from '../data/kuis.json'
import materi from '../data/misconceptions.json'
import { remedial } from '../logic/adaptRules'
import { catat } from '../api'
import { idLogUji } from '../logic/privasi'
import { mainkan } from '../audio'

const WAKTU_SOAL = 20
const NYAWA_AWAL = 3
const KUNCI_BEST = 'db-kuis-best-v1'

const bacaBest = () => {
  try { return Number(localStorage.getItem(KUNCI_BEST) || 0) } catch { return 0 }
}
const simpanBest = nilai => {
  try { localStorage.setItem(KUNCI_BEST, String(nilai)) } catch {}
}

export default function Quiz({ profil, modeUji = false, bunyi = true }) {
  const [tahap, setTahap] = useState('mulai') // mulai | main | selesai
  const [mode, setMode] = useState('santai') // santai | tantangan
  const [hasil, setHasil] = useState([])
  const [terpilih, setTerpilih] = useState(null)
  const [streak, setStreak] = useState(0)
  const [streakMaks, setStreakMaks] = useState(0)
  const [skor, setSkor] = useState(0)
  const [bonusTerakhir, setBonusTerakhir] = useState(0)
  const [nyawa, setNyawa] = useState(NYAWA_AWAL)
  const [sisaWaktu, setSisaWaktu] = useState(WAKTU_SOAL)
  const [eliminasiIdx, setEliminasiIdx] = useState(null)
  const [bantuTerpakai, setBantuTerpakai] = useState(false)
  const [goyang, setGoyang] = useState(false)
  const [best, setBest] = useState(bacaBest)

  const q = kuis[hasil.length]
  const benarTotal = hasil.filter(h => h.benar).length
  const salahTotal = hasil.length - benarTotal

  const mulaiMain = (modePilih = mode) => {
    setMode(modePilih)
    setHasil([])
    setTerpilih(null)
    setStreak(0)
    setStreakMaks(0)
    setSkor(0)
    setBonusTerakhir(0)
    setNyawa(NYAWA_AWAL)
    setSisaWaktu(WAKTU_SOAL)
    setEliminasiIdx(null)
    setBantuTerpakai(false)
    setTahap('main')
    if (bunyi) mainkan('klik')
  }

  const catatHasil = useCallback((itemQ, i, waktuHabis = false) => {
    const jawaban = waktuHabis ? '(waktu habis)' : itemQ.opsi[i][0]
    const mis = waktuHabis ? (itemQ.opsi.find(o => o[1])?.[1] || '') : itemQ.opsi[i][1]
    const benar = !waktuHabis && i === itemQ.kunci
    catat('log_kuis', {
      ...(modeUji ? { uji_id: idLogUji(profil), user_id: idLogUji(profil) } : { profil_id: profil }),
      soal_id: itemQ.id,
      jawaban,
      benar,
      miskonsepsi_terpetakan: mis || '',
    })
    setTerpilih({ index: i, jawaban, benar, mis, waktuHabis })
    if (benar) {
      const nextStreak = streak + 1
      const mult = nextStreak >= 3 ? 2 : 1
      const bonusWaktu = mode === 'tantangan' ? Math.max(0, sisaWaktu * 5) : 0
      const poin = (100 + bonusWaktu) * mult
      setStreak(nextStreak)
      setStreakMaks(m => Math.max(m, nextStreak))
      setSkor(s => s + poin)
      setBonusTerakhir(poin)
      if (bunyi) mainkan('benar')
    } else {
      setStreak(0)
      setBonusTerakhir(0)
      setGoyang(true)
      setTimeout(() => setGoyang(false), 320)
      if (mode === 'tantangan') setNyawa(n => Math.max(0, n - 1))
      if (bunyi) mainkan('salah')
    }
  }, [modeUji, profil, streak, mode, sisaWaktu, bunyi])

  const pilih = useCallback(i => {
    if (tahap !== 'main' || !q || terpilih !== null || eliminasiIdx === i) return
    catatHasil(q, i, false)
  }, [tahap, q, terpilih, eliminasiIdx, catatHasil])

  const pakai5050 = useCallback(() => {
    if (tahap !== 'main' || !q || terpilih !== null || bantuTerpakai) return
    const salahOpsi = q.opsi.map((_, idx) => idx).filter(idx => idx !== q.kunci)
    if (!salahOpsi.length) return
    setEliminasiIdx(salahOpsi[Math.floor(Math.random() * salahOpsi.length)])
    setBantuTerpakai(true)
    if (bunyi) mainkan('petunjuk')
  }, [tahap, q, terpilih, bantuTerpakai, bunyi])

  const lanjut = useCallback(() => {
    if (tahap !== 'main' || !q || terpilih === null) return
    const hasilBaru = [...hasil, { id: q.id, konsep: q.konsep, benar: terpilih.benar, mis: terpilih.mis, jawaban: terpilih.jawaban }]
    setHasil(hasilBaru)
    setTerpilih(null)
    setEliminasiIdx(null)
    setBonusTerpakaiReset()
    const habisNyawa = mode === 'tantangan' && nyawa === 0
    if (hasilBaru.length >= kuis.length || habisNyawa) {
      setTahap('selesai')
      if (skor > best) {
        setBest(skor)
        simpanBest(skor)
      }
    } else {
      setSisaWaktu(WAKTU_SOAL)
    }
    if (bunyi) mainkan('klik')

    function setBonusTerpakaiReset() {
      setBonusTerakhir(0)
    }
  }, [tahap, q, terpilih, hasil, mode, nyawa, skor, best, bunyi])

  useEffect(() => {
    if (tahap !== 'main' || mode !== 'tantangan' || terpilih !== null || !q) return
    const id = setInterval(() => {
      setSisaWaktu(w => {
        if (w <= 1) {
          clearInterval(id)
          catatHasil(q, -1, true)
          return 0
        }
        return w - 1
      })
    }, 1000)
    return () => clearInterval(id)
  }, [tahap, mode, terpilih, q, catatHasil])

  useEffect(() => {
    const onKey = e => {
      if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return
      if (tahap !== 'main' || !q) return
      const k = e.key.toLowerCase()
      if (terpilih === null) {
        if (k === 'a' || k === '1') pilih(0)
        else if (k === 'b' || k === '2') pilih(1)
        else if (k === 'c' || k === '3') pilih(2)
        else if (k === 'h') pakai5050()
      } else if (k === 'enter' || k === ' ') {
        e.preventDefault()
        lanjut()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [tahap, q, terpilih, pilih, pakai5050, lanjut])

  const mult = streak >= 3 ? 2 : 1
  const predikat = benarTotal === kuis.length
    ? 'Detektif Bug Andal'
    : benarTotal >= 3
      ? 'Penelusur Tangkas'
      : 'Pemula Berani'

  const samping = (
    <aside className="space-y-4">
      <section className="kartu p-4 sm:p-5" aria-label="Status pemain">
        <div className="flex items-center gap-3">
          <Gita
            ekspresi={tahap === 'selesai' ? (benarTotal >= 4 ? 'senang' : 'menyemangati') : terpilih === null ? 'berpikir' : terpilih.benar ? 'senang' : 'menyemangati'}
            ukuran={60}
            className="shrink-0"
          />
          <div>
            <p className="font-skrip text-lg leading-none font-bold text-aksen">Gita menemani</p>
            <p className="mt-1 text-xs text-redup">
              {tahap === 'mulai'
                ? 'Pilih mode Santai atau Tantangan berwaktu.'
                : tahap === 'selesai'
                  ? `Gelar: ${predikat}!`
                  : terpilih === null
                    ? (mode === 'tantangan' ? 'Ayo cepat dan teliti!' : 'Pikirkan alur kodenya perlahan.')
                    : terpilih.benar
                      ? (streak >= 3 ? `Combo x2 aktif! +${bonusTerakhir} poin.` : `Mantap! +${bonusTerakhir} poin.`)
                      : terpilih.waktuHabis
                        ? 'Waktu habis. Baca penjelasannya dulu.'
                        : 'Cek miskonsepsinya supaya makin paham.'}
            </p>
          </div>
        </div>

        <dl className="mt-4 grid grid-cols-3 gap-2 text-center text-xs">
          <div className="rounded-2xl bg-aksenLembut/70 px-2 py-2.5">
            <dt className="flex items-center justify-center gap-1 text-redup"><Zap size={12} aria-hidden="true" /> Poin</dt>
            <dd className="mt-0.5 text-lg font-extrabold text-aksen">{skor}</dd>
          </div>
          <div className="rounded-2xl bg-kuningLembut px-2 py-2.5">
            <dt className="flex items-center justify-center gap-1 text-kuningTeks/75"><Flame size={12} aria-hidden="true" /> Combo</dt>
            <dd className="mt-0.5 text-lg font-extrabold text-kuningTeks">{streak} <span className="text-[11px] font-bold">x{mult}</span></dd>
          </div>
          <div className="rounded-2xl bg-latar px-2 py-2.5">
            <dt className="flex items-center justify-center gap-1 text-redup"><Trophy size={12} aria-hidden="true" /> Terbaik</dt>
            <dd className="mt-0.5 text-lg font-extrabold text-teks">{best}</dd>
          </div>
        </dl>

        {mode === 'tantangan' && tahap !== 'mulai' && (
          <div className="mt-3 flex items-center justify-between rounded-2xl bg-latar px-3 py-2 text-xs">
            <span className="font-semibold text-redup">Nyawa</span>
            <span className="flex items-center gap-1" aria-label={`Sisa ${nyawa} dari ${NYAWA_AWAL} nyawa`}>
              {Array.from({ length: NYAWA_AWAL }, (_, i) => (
                <Heart
                  key={i}
                  size={16}
                  className={i < nyawa ? 'fill-bahaya text-bahaya' : 'text-garis'}
                  aria-hidden="true"
                />
              ))}
            </span>
          </div>
        )}
      </section>

      <section className="kartu p-4 sm:p-5" aria-label="Peta soal kuis">
        <h3 className="text-sm font-bold">Peta soal</h3>
        <ol className="mt-3 space-y-2 text-xs">
          {kuis.map((item, idx) => {
            const h = hasil[idx]
            const sedang = tahap === 'main' && idx === hasil.length
            return (
              <li
                key={item.id}
                className={`flex items-center justify-between gap-2 rounded-xl border px-3 py-2 ${
                  h?.benar
                    ? 'border-ok/30 bg-okLembut/50'
                    : h && !h.benar
                      ? 'border-bahaya/30 bg-bahayaLembut/50'
                      : sedang
                        ? 'border-aksen bg-aksenLembut/50 font-semibold'
                        : 'border-garis bg-latar text-redup'
                }`}
              >
                <span className="truncate"><b className="mr-1.5 font-mono">{idx + 1}.</b> {item.konsep}</span>
                {h?.benar ? <CheckCircle2 size={15} className="shrink-0 text-ok" aria-label="Benar" /> :
                  h && !h.benar ? <XCircle size={15} className="shrink-0 text-bahaya" aria-label="Salah" /> :
                  sedang ? <span className="chip bg-aksen px-2 py-0 text-[10px] text-aksenTeks">Aktif</span> :
                  <span className="text-[11px]">Belum</span>}
              </li>
            )
          })}
        </ol>
      </section>
    </aside>
  )

  if (tahap === 'mulai') {
    return (
      <div className="grid items-start gap-5 lg:grid-cols-[minmax(0,1.55fr)_minmax(0,1fr)]">
        <section className="kartu anim-naik p-5 sm:p-7">
          <div className="flex flex-wrap items-center gap-3">
            <Gita ekspresi="menyapa" ukuran={76} className="shrink-0" />
            <div>
              <span className="chip bg-kuning text-kuningTeks">5 soal kilat</span>
              <h2 className="mt-1.5 text-2xl font-extrabold tracking-tight sm:text-3xl">Arena Kuis DebugBuddy</h2>
              <p className="mt-1 text-sm text-redup">Uji insting membaca kode sebelum masuk ke latihan debugging. Dapatkan combo <b>x2</b> dengan 3 jawaban benar beruntun!</p>
            </div>
          </div>

          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            <button
              type="button"
              aria-pressed={mode === 'santai'}
              onClick={() => setMode('santai')}
              className={`rounded-2xl border p-4 text-left transition ${mode === 'santai' ? 'border-aksen bg-aksenLembut/50' : 'border-garis bg-latar hover:border-aksen'}`}
            >
              <p className="font-bold">Mode Santai</p>
              <p className="mt-1 text-xs text-redup">Tanpa timer dan tanpa batas nyawa. Cocok untuk pemanasan sambil membaca penjelasan.</p>
            </button>
            <button
              type="button"
              aria-pressed={mode === 'tantangan'}
              onClick={() => setMode('tantangan')}
              className={`rounded-2xl border p-4 text-left transition ${mode === 'tantangan' ? 'border-kuningBatas bg-kuningLembut/70' : 'border-garis bg-latar hover:border-kuningBatas'}`}
            >
              <p className="flex items-center gap-1.5 font-bold"><Timer size={15} aria-hidden="true" /> Mode Tantangan</p>
              <p className="mt-1 text-xs text-redup">20 detik per soal, 3 nyawa, dan bonus kecepatan. Cocok untuk menguji refleks kode.</p>
            </button>
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-3">
            <button type="button" className="btn btn-utama min-h-11 px-6" onClick={() => mulaiMain(mode)}>
              <Play size={17} aria-hidden="true" /> Mulai kuis ({mode === 'tantangan' ? 'Tantangan' : 'Santai'})
            </button>
            <span className="text-xs text-redup">Shortcut: <kbd className="rounded border border-garis bg-latar px-1.5 py-0.5 font-mono text-teks">A</kbd> <kbd className="rounded border border-garis bg-latar px-1.5 py-0.5 font-mono text-teks">B</kbd> <kbd className="rounded border border-garis bg-latar px-1.5 py-0.5 font-mono text-teks">C</kbd>, <kbd className="rounded border border-garis bg-latar px-1.5 py-0.5 font-mono text-teks">H</kbd> bantuan, <kbd className="rounded border border-garis bg-latar px-1.5 py-0.5 font-mono text-teks">Enter</kbd> lanjut.</span>
          </div>
        </section>

        {samping}
      </div>
    )
  }

  if (tahap === 'selesai' || !q) {
    const daftarRemedial = remedial(hasil)
    return (
      <div className="grid items-start gap-5 lg:grid-cols-[minmax(0,1.55fr)_minmax(0,1fr)]">
        <section className="kartu anim-naik p-5 sm:p-6">
          <div className="flex flex-wrap items-center gap-3">
            <Gita ekspresi={benarTotal >= 4 ? 'senang' : 'menyemangati'} ukuran={76} className="shrink-0" />
            <div>
              <span className="chip bg-kuning text-kuningTeks">{predikat}</span>
              <h2 className="mt-1 text-2xl font-extrabold tracking-tight">Kuis selesai! Skor: {skor}</h2>
              <p className="mt-0.5 text-sm text-redup">
                Benar <b className="text-teks">{benarTotal} dari {kuis.length}</b> · Salah {salahTotal} · Beruntun terbaik: {streakMaks}
              </p>
            </div>
          </div>

          <div className="mt-4 h-3 w-full overflow-hidden rounded-full bg-kartu2">
            <div className="h-full rounded-full bg-aksen transition-all duration-700" style={{ width: `${benarTotal / kuis.length * 100}%` }} />
          </div>

          {daftarRemedial.length > 0 && (
            <div className="mt-5 space-y-2.5">
              <h3 className="text-sm font-bold">Konsep yang perlu diulang</h3>
              {daftarRemedial.map(k => (
                <p key={k} className="anim-naik rounded-2xl border-l-4 border-kuningGaris bg-kuningLembut/70 p-3.5 text-sm">
                  <b>Ulangi {k}.</b> {materi[k]}
                </p>
              ))}
            </div>
          )}

          <div className="mt-5 space-y-2">
            <h3 className="text-sm font-bold">Ulasan tiap soal</h3>
            {hasil.map((h, i) => (
              <div key={h.id} className={`rounded-2xl border px-3.5 py-2.5 text-sm ${h.benar ? 'border-ok/30 bg-okLembut/40' : 'border-bahaya/30 bg-bahayaLembut/40'}`}>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-semibold">{i + 1}. {h.id} · {h.konsep}</span>
                  <span className={`chip ${h.benar ? 'bg-ok/15 text-ok' : 'bg-bahaya/15 text-bahaya'}`}>{h.benar ? 'Benar' : 'Salah'}</span>
                </div>
                {h.mis && <p className="mt-1 text-xs text-redup">{materi[h.mis]}</p>}
              </div>
            ))}
          </div>

          <div className="mt-5 flex flex-wrap gap-2.5">
            <button type="button" className="btn btn-utama min-h-11 px-5" onClick={() => mulaiMain(mode)}>
              <RotateCcw size={16} aria-hidden="true" /> Main lagi
            </button>
            <button type="button" className="btn min-h-11 px-5" onClick={() => setTahap('mulai')}>Ganti mode</button>
          </div>
        </section>

        {samping}
      </div>
    )
  }

  return (
    <div className="grid items-start gap-5 lg:grid-cols-[minmax(0,1.55fr)_minmax(0,1fr)]">
      <section className={`kartu anim-naik p-5 sm:p-6 ${goyang ? 'anim-goyang' : ''}`}>
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <h2 className="text-base font-extrabold tracking-tight">Soal {hasil.length + 1} / {kuis.length}</h2>
            <span className="chip bg-kuning text-kuningTeks">{q.konsep}</span>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={pakai5050}
              disabled={bantuTerpakai || terpilih !== null}
              className="btn min-h-8 px-3 py-1 text-xs"
              title="Eliminasi 1 pilihan salah (shortcut: H)"
            >
              <Scissors size={13} aria-hidden="true" /> {bantuTerpakai ? 'Bantuan terpakai' : 'Hapus 1 opsi'}
            </button>
            {mode === 'tantangan' && (
              <span className={`chip font-mono ${sisaWaktu <= 5 ? 'bg-bahayaLembut text-bahaya' : 'bg-aksenLembut text-aksen'}`}>
                <Timer size={13} aria-hidden="true" /> {sisaWaktu}d
              </span>
            )}
          </div>
        </div>

        {mode === 'tantangan' && (
          <div className="mb-3 h-2 w-full overflow-hidden rounded-full bg-kartu2" aria-label={`Sisa waktu ${sisaWaktu} detik`}>
            <div
              className={`h-full rounded-full transition-all duration-1000 ease-linear ${sisaWaktu <= 5 ? 'bg-bahaya' : 'bg-kuningBatas'}`}
              style={{ width: `${(sisaWaktu / WAKTU_SOAL) * 100}%` }}
            />
          </div>
        )}

        <div className="mb-4 flex gap-1.5" aria-label="Kemajuan kuis">
          {kuis.map((item, idx) => {
            const h = hasil[idx]
            const sedang = idx === hasil.length
            return (
              <div
                key={item.id}
                className={`h-2 flex-1 rounded-full transition-all duration-300 ${
                  h?.benar ? 'bg-ok' : h && !h.benar ? 'bg-bahaya' : sedang ? 'bg-aksen' : 'bg-kartu2'
                }`}
              />
            )
          })}
        </div>

        <div className="mb-5 overflow-hidden rounded-2xl border border-kodeGaris bg-kode px-4 py-4 text-kodeTeks">
          <p className="mb-1 font-mono text-[11px] text-kodeTeks/60">pertanyaan · {q.id}</p>
          <p className="font-mono text-base leading-relaxed sm:text-lg">{q.soal}</p>
        </div>

        <div className="space-y-2.5" role="group" aria-label="Pilihan jawaban">
          {q.opsi.map(([opsi], i) => {
            const dibuang = eliminasiIdx === i
            const dipilih = terpilih?.index === i
            const adalahKunci = terpilih !== null && i === q.kunci
            const salahPilih = dipilih && !terpilih.benar
            return (
              <button
                key={q.id + i}
                type="button"
                disabled={terpilih !== null || dibuang}
                onClick={() => pilih(i)}
                className={`flex min-h-12 w-full items-center gap-3 rounded-2xl border px-4 py-3 text-left font-mono text-sm transition duration-150 ${
                  dibuang
                    ? 'border-garis/50 bg-latar text-redup line-through opacity-40'
                    : adalahKunci
                      ? 'border-ok bg-okLembut font-semibold text-ok'
                      : salahPilih
                        ? 'border-bahaya bg-bahayaLembut text-bahaya'
                        : terpilih !== null
                          ? 'border-garis bg-latar text-redup opacity-75'
                          : 'border-garis bg-kartu hover:-translate-y-0.5 hover:border-aksen'
                }`}
              >
                <span className={`grid h-7 w-7 shrink-0 place-items-center rounded-full font-sans text-xs font-bold ${adalahKunci ? 'bg-ok text-white' : salahPilih ? 'bg-bahaya text-white' : 'bg-aksenLembut text-aksen'}`}>
                  {'ABC'[i]}
                </span>
                <span className="min-w-0 flex-1">{opsi}</span>
                {adalahKunci && <CheckCircle2 size={18} className="shrink-0 text-ok" aria-label="Jawaban benar" />}
                {salahPilih && <XCircle size={18} className="shrink-0 text-bahaya" aria-label="Jawaban salah" />}
              </button>
            )
          })}
        </div>

        {terpilih && (
          <div role="status" className={`anim-pop mt-5 rounded-2xl border-l-4 p-4 text-sm ${terpilih.benar ? 'border-ok bg-okLembut/70' : 'border-kuningGaris bg-kuningLembut/75'}`}>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="font-bold">
                {terpilih.benar ? 'Benar!' : terpilih.waktuHabis ? `Waktu habis! Jawaban yang benar: ${'ABC'[q.kunci]}.` : `Belum tepat. Jawaban yang benar: ${'ABC'[q.kunci]}.`}
              </p>
              {terpilih.benar && bonusTerakhir > 0 && (
                <span className="chip bg-ok text-white">+{bonusTerakhir} poin</span>
              )}
            </div>
            <p className="mt-1 text-teks">
              {terpilih.benar
                ? (streak >= 3 ? 'Streak aktif! Jawaban berikutnya tetap dapat bonus x2.' : 'Pemahamanmu pada konsep ini sudah tepat.')
                : (materi[terpilih.mis] || 'Periksa kembali aturan penulisan dan alur eksekusinya.')}
            </p>
            <button type="button" className="btn btn-utama mt-3 min-h-10 px-5" onClick={lanjut}>
              {hasil.length + 1 >= kuis.length || (mode === 'tantangan' && nyawa === 0) ? (
                'Lihat hasil kuis'
              ) : (
                <>Soal berikutnya <ChevronRight size={17} aria-hidden="true" /></>
              )}
            </button>
          </div>
        )}
      </section>

      {samping}
    </div>
  )
}
