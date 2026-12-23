import { useEffect, useRef, useState } from 'react'
import { BookOpen, ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react'
import Adsa from './Adsa'
import Gita from './Gita'
import BukuPanduan from './BukuPanduan'
import { DAFTAR_BAHASA, SLIDE_HERO, gabungBahasa } from '../data/bahasa'
import { tokenKode } from '../logic/highlight'

const langkah = [
  ['Jalankan kode', 'Lihat keluaran dan pesan error yang muncul.'],
  ['Minta petunjuk', 'Adsa memberi petunjuk bertahap sesuai hasil kodemu.'],
  ['Perbaiki sendiri', 'Ubah kode lalu jalankan lagi sampai lolos semua uji.'],
]

const kelasNomor = i => `grid h-7 w-7 shrink-0 place-items-center rounded-full font-mono text-xs font-bold ${i === 1 ? 'bg-kuning text-kuningTeks' : 'bg-aksen text-aksenTeks'}`

export default function Hero({ onMulai, onGuru }) {
  const [buku, setBuku] = useState(false)
  const [indeks, setIndeks] = useState(0)
  const [henti, setHenti] = useState(false)
  const [jeda, setJeda] = useState(false)
  const [kurangiGerak, setKurangiGerak] = useState(() => typeof window !== 'undefined' && Boolean(window.matchMedia?.('(prefers-reduced-motion: reduce)').matches))
  const geserRef = useRef(null)
  const jumlah = SLIDE_HERO.length

  useEffect(() => {
    const mq = window.matchMedia?.('(prefers-reduced-motion: reduce)')
    if (!mq?.addEventListener) return
    const ubah = e => setKurangiGerak(e.matches)
    mq.addEventListener('change', ubah)
    return () => mq.removeEventListener('change', ubah)
  }, [])

  useEffect(() => {
    if (kurangiGerak || jeda || henti || jumlah < 2) return
    const t = setTimeout(() => setIndeks(i => (i + 1) % jumlah), 8000)
    return () => clearTimeout(t)
  }, [indeks, kurangiGerak, jeda, henti, jumlah])

  const geser = arah => setIndeks(i => (i + arah + jumlah) % jumlah)

  const saatTombol = e => {
    if (jumlah < 2) return
    if (e.key === 'ArrowLeft') { e.preventDefault(); geser(-1) }
    else if (e.key === 'ArrowRight') { e.preventDefault(); geser(1) }
  }
  const saatPointerTurun = e => {
    if (jumlah < 2 || e.button !== 0 || !e.isPrimary) return
    geserRef.current = { x: e.clientX, y: e.clientY, id: e.pointerId }
  }
  const saatPointerNaik = e => {
    const awal = geserRef.current
    if (!awal || awal.id !== e.pointerId) return
    geserRef.current = null
    const dx = e.clientX - awal.x, dy = e.clientY - awal.y
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) geser(dx < 0 ? 1 : -1)
  }

  const slide = SLIDE_HERO[indeks] || SLIDE_HERO[0]
  if (!slide) return null
  const barisKode = slide.kode.split('\n')

  return (<section aria-label="Halaman pembuka" className="mx-auto flex min-h-[calc(100svh-126px)] max-w-6xl flex-col justify-center px-4 py-10 sm:min-h-[calc(100svh-73px)] sm:py-12">
    <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-14">
      <div>
        <h2 className="anim-hero text-4xl leading-[1.08] font-extrabold tracking-tight sm:text-5xl lg:text-[3.35rem]">
          Temukan sendiri <span className="font-skrip text-[1.2em] leading-none font-bold text-aksen">salah</span> di kodemu
        </h2>
        <p className="anim-hero mt-5 max-w-lg text-base leading-relaxed text-redup [animation-delay:140ms] sm:text-lg">
          DebugBuddy membantumu memperbaiki kode {gabungBahasa(DAFTAR_BAHASA)} lewat petunjuk bertahap, bukan jawaban jadi.
        </p>
        <div className="anim-hero mt-7 flex flex-wrap gap-3 [animation-delay:240ms]">
          <button type="button" className="btn btn-utama min-h-12 px-6 text-[15px]" onClick={onMulai}>Mulai latihan</button>
          <button type="button" className="btn min-h-12 px-6 text-[15px]" onClick={() => setBuku(true)}><BookOpen size={18} aria-hidden="true" /> Buku panduan</button>
          <button type="button" className="btn min-h-12 px-6 text-[15px]" onClick={onGuru}>Masuk sebagai guru</button>
        </div>
        <p className="anim-hero mt-4 text-xs text-redup [animation-delay:300ms]">Tutor memakai AI dan bisa keliru.</p>
      </div>

      <div className="min-w-0">
        <div className="anim-hero mb-2 flex items-end gap-1 [animation-delay:180ms]">
          <Adsa ekspresi="menyapa" ukuran={84} className="shrink-0" />
          <Gita ekspresi="menyapa" ukuran={84} className="-ml-2 shrink-0" />
          <p className="mb-4 min-w-0 flex-1 rounded-2xl rounded-bl-md border border-garis bg-kartu px-3.5 py-2.5 text-sm font-semibold shadow-sm">Halo, kami Adsa dan Gita. Yuk cari salahnya bareng.</p>
        </div>

        <div
          role="region"
          aria-roledescription="carousel"
          aria-label={`Contoh soal ${gabungBahasa(DAFTAR_BAHASA)}`}
          onKeyDown={saatTombol}
          onMouseEnter={() => setHenti(true)}
          onMouseLeave={() => setHenti(false)}
          onFocusCapture={() => setHenti(true)}
          onBlurCapture={e => { if (!e.currentTarget.contains(e.relatedTarget)) setHenti(false) }}
        >
          <div
            className="kartu anim-hero touch-pan-y overflow-hidden [animation-delay:220ms]"
            onPointerDown={saatPointerTurun}
            onPointerUp={saatPointerNaik}
            onPointerCancel={() => { geserRef.current = null }}
          >
            <div className="flex items-center justify-between gap-2 border-b border-garis px-4 py-3">
              <span className="chip bg-kuning text-kuningTeks">Contoh soal</span>
              <span className="font-mono text-xs font-semibold text-redup">{slide.nama}</span>
            </div>

            <div key={`${slide.id}-${indeks}`} role="group" aria-roledescription="slide" aria-label={`${indeks + 1} dari ${jumlah}: ${slide.nama}`} className="grid gap-4 p-4 sm:p-5">
              <ol className="grid gap-4">
                <li className="anim-hero" style={{ animationDelay: '80ms' }}>
                  <div className="flex items-center gap-2.5">
                    <span className={kelasNomor(0)} aria-hidden="true">1</span>
                    <p className="text-xs font-bold text-redup">Tugas</p>
                  </div>
                  <p className="mt-1.5 text-sm font-semibold">{slide.tugas}</p>
                </li>

                <li className="anim-hero" style={{ animationDelay: '170ms' }}>
                  <div className="flex items-center gap-2.5">
                    <span className={kelasNomor(1)} aria-hidden="true">2</span>
                    <p className="text-xs font-bold text-redup">Kodemu dan hasilnya</p>
                  </div>
                  <pre aria-label={`Contoh kode ${slide.nama}`} className="mt-2 min-h-[11.5rem] overflow-x-auto rounded-2xl bg-kode px-4 py-3 font-mono text-[13px] leading-relaxed text-kodeTeks sm:text-sm"><code>
                    {barisKode.map((baris, i) => {
                      const salah = i + 1 === slide.barisSalah
                      return (
                        <span key={i} className={`block ${salah ? '-mx-4 border-l-2 border-bahaya bg-bahaya/30 px-4' : ''}`}>
                          {salah && <span className="sr-only">Baris bermasalah: </span>}
                          {baris ? tokenKode(baris, slide.id).map((t, k) => <span key={k} className={t.jenis ? `tok-${t.jenis}` : undefined}>{t.teks}</span>) : ' '}
                        </span>
                      )
                    })}
                  </code></pre>
                  <div className="mt-3 grid grid-cols-2 gap-3">
                    <div className="rounded-2xl border border-bahaya/30 bg-bahayaLembut/60 px-3.5 py-3">
                      <p className="text-[11px] font-semibold tracking-wide text-redup uppercase">Keluaran</p>
                      <p className="mt-0.5 font-mono text-xl font-bold text-bahaya">{slide.keluaran}</p>
                    </div>
                    <div className="rounded-2xl border border-garis bg-latar px-3.5 py-3">
                      <p className="text-[11px] font-semibold tracking-wide text-redup uppercase">Seharusnya</p>
                      <p className="mt-0.5 font-mono text-xl font-bold text-ok">{slide.harapan}</p>
                    </div>
                  </div>
                </li>

                <li className="anim-hero" style={{ animationDelay: '280ms' }}>
                  <div className="flex items-center gap-2.5">
                    <span className={kelasNomor(2)} aria-hidden="true">3</span>
                    <p className="text-xs font-bold text-redup">Adsa bertanya</p>
                  </div>
                  <div className="mt-2 flex items-start gap-3 rounded-2xl border-l-4 border-kuningGaris bg-kuningLembut/70 p-3.5">
                    <Adsa ekspresi="menyapa" ukuran={48} className="shrink-0" />
                    <p className="min-w-0 text-sm font-semibold">{slide.tanya}</p>
                  </div>
                </li>
              </ol>
            </div>
          </div>

          {jumlah > 1 && (
            <div className="mt-3 flex items-center justify-between gap-2">
              <div className="flex items-center gap-1">
                <button type="button" className="btn-ikon h-11 w-11" aria-label="Contoh sebelumnya" title="Sebelumnya" onClick={() => geser(-1)}>
                  <ChevronLeft size={18} aria-hidden="true" />
                </button>
                <div className="flex items-center" role="group" aria-label="Pilih bahasa contoh">
                  {SLIDE_HERO.map((sl, i) => (
                    <button
                      key={sl.id}
                      type="button"
                      className="grid h-11 w-11 place-items-center rounded-full"
                      aria-label={`Tampilkan contoh ${sl.nama}`}
                      aria-current={i === indeks ? 'true' : undefined}
                      onClick={() => setIndeks(i)}
                    >
                      <span className={`block h-2.5 rounded-full transition-all duration-200 ${i === indeks ? 'w-6 bg-aksen' : 'w-2.5 bg-redup/50'}`} />
                    </button>
                  ))}
                </div>
                <button type="button" className="btn-ikon h-11 w-11" aria-label="Contoh berikutnya" title="Berikutnya" onClick={() => geser(1)}>
                  <ChevronRight size={18} aria-hidden="true" />
                </button>
              </div>
              {!kurangiGerak && (
                <button
                  type="button"
                  className="btn h-11 px-4"
                  aria-label={jeda ? 'Lanjutkan geser otomatis' : 'Jeda geser otomatis'}
                  onClick={() => setJeda(j => !j)}
                >
                  {jeda ? <Play size={16} aria-hidden="true" /> : <Pause size={16} aria-hidden="true" />}
                  <span className="hidden sm:inline">{jeda ? 'Lanjutkan' : 'Jeda'}</span>
                </button>
              )}
            </div>
          )}
          <p className="sr-only" aria-live="polite" aria-atomic="true">Contoh {slide.nama}, {indeks + 1} dari {jumlah}</p>
        </div>
      </div>
    </div>

    <ol className="anim-hero mt-10 grid gap-4 border-t border-garis pt-6 [animation-delay:360ms] sm:grid-cols-3 sm:gap-6">
      {langkah.map(([judul, isi], i) => <li key={judul} className="flex gap-3">
        <span className={`grid h-7 w-7 shrink-0 place-items-center rounded-full font-mono text-xs font-bold ${i === 1 ? 'bg-kuning text-kuningTeks' : 'bg-aksen text-aksenTeks'}`}>{i + 1}</span>
        <div>
          <p className="text-sm font-bold">{judul}</p>
          <p className="mt-0.5 text-sm text-redup">{isi}</p>
        </div>
      </li>)}
    </ol>
    <BukuPanduan buka={buku} onTutup={() => setBuku(false)} />
  </section>)
}
