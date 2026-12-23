import { useState } from 'react'
import { ArrowLeft, CheckCircle2, ChevronRight, ExternalLink, LoaderCircle, Play } from 'lucide-react'

const URL_PDF_BUKU = 'https://static-sc.cloudapp.web.id/content/pdf/bukuteks/kurikulum21/Informatika_BS_KLS_X_Rev.pdf'
import CodeEditor from './CodeEditor'
import AnimasiAlur from './AnimasiAlur'
import { animasiUntukTopik } from '../data/animasiAlur'
import { runC } from './CodeRunner'
import miskonsepsi from '../data/misconceptions.json'

function Contoh({ contoh, bahasa, runner }) {
  const [kode, setKode] = useState(contoh.kode)
  const [hasil, setHasil] = useState(null)
  const [sibuk, setSibuk] = useState(false)
  const siap = bahasa.id === 'c' || runner.status === 'siap'

  async function coba() {
    setSibuk(true)
    setHasil(null)
    const r = bahasa.id === 'c' ? await runC(kode, contoh.masukan || '') : await runner.run(kode, contoh.masukan || '')
    setHasil(r)
    setSibuk(false)
  }

  return (<article className="rounded-2xl border border-garis bg-latar p-4">
    <h4 className="font-bold">{contoh.judul}</h4>
    <p className="mt-1 text-sm text-redup">{contoh.catatan}</p>
    {contoh.masukan && <p className="mt-2 text-xs text-redup">Masukan: <code className="rounded bg-kartu2 px-1.5 py-0.5 font-mono text-teks">{contoh.masukan}</code></p>}
    <div className="mt-3">
      <CodeEditor value={kode} onChange={v => { setKode(v); setHasil(null) }} bahasa={bahasa.id} ariaLabel={`Contoh kode: ${contoh.judul}`} />
    </div>
    <div className="mt-3 flex flex-wrap items-center gap-3">
      <button type="button" className="btn btn-utama min-h-11 px-5" onClick={coba} disabled={sibuk || !siap}>
        {sibuk ? <><LoaderCircle size={18} className="animate-spin" aria-hidden="true" /> Menjalankan...</> : <><Play size={18} aria-hidden="true" /> Coba</>}
      </button>
      <span className="text-xs text-redup">{bahasa.id === 'c' ? 'Dikompilasi lewat wandbox.org, butuh internet.' : runner.status === 'siap' ? 'Python siap di browser.' : runner.status === 'gagal' ? 'Python gagal dimuat, muat ulang halaman.' : 'Memuat Python...'}</span>
    </div>
    {hasil && <div className="anim-pop mt-3 overflow-hidden rounded-2xl border border-kodeGaris bg-kode text-kodeTeks">
      <div className="border-b border-kodeGaris px-3.5 py-2 font-mono text-xs text-kodeTeks/60">keluaran</div>
      <pre aria-live="polite" className="max-h-48 overflow-auto px-3.5 py-3 font-mono text-sm whitespace-pre-wrap">{hasil.output}{hasil.error && `\n${hasil.error}`}{!hasil.output && !hasil.error && '\n(tidak ada keluaran)'}</pre>
    </div>}
  </article>)
}

function CekPaham({ cek, nomor }) {
  const [jawab, setJawab] = useState(null)
  const sudah = jawab !== null
  const benar = jawab === cek.kunci
  return (<div className="rounded-2xl border border-garis bg-latar p-4">
    <p className="font-semibold">{nomor}. {cek.soal}</p>
    <div role="group" aria-label={`Pilihan jawaban nomor ${nomor}`} className="mt-3 grid gap-2">
      {cek.opsi.map((opsi, i) => {
        const kunci = sudah && i === cek.kunci
        const salah = sudah && jawab === i && !benar
        return (<button
          key={opsi}
          type="button"
          disabled={sudah}
          onClick={() => setJawab(i)}
          className={`min-h-11 rounded-2xl border px-4 py-2 text-left text-sm transition ${kunci ? 'border-ok bg-okLembut font-semibold text-ok' : salah ? 'border-bahaya bg-bahayaLembut text-bahaya' : 'border-garis bg-kartu hover:border-aksen'} ${sudah ? 'cursor-default' : ''}`}
        >{opsi}</button>)
      })}
    </div>
    {sudah && <p role="status" className={`mt-3 rounded-2xl border-l-4 p-3 text-sm ${benar ? 'border-ok bg-okLembut/70' : 'border-kuningGaris bg-kuningLembut/70'}`}>
      <b>{benar ? 'Tepat.' : 'Belum tepat.'}</b> {cek.penjelasan}
    </p>}
  </div>)
}

export default function Materi({ topik, bahasa, runner, onKembali, onLanjut }) {
  const m = topik.materi
  const animasi = animasiUntukTopik(topik.id)
  return (<div className="mx-auto max-w-4xl space-y-5">
    <div className="flex flex-wrap items-center gap-3">
      <button type="button" className="btn" onClick={onKembali}><ArrowLeft size={16} aria-hidden="true" /> Kembali ke topik</button>
      <span className="chip bg-aksenLembut text-aksen">{bahasa.nama}</span>
    </div>

    <header className="kartu anim-naik p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-xs text-redup">{topik.rujukan}</p>
        <a href={URL_PDF_BUKU} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-xs font-semibold text-aksen hover:underline">
          Buku resmi (PDF) <ExternalLink size={13} aria-hidden="true" />
        </a>
      </div>
      <h2 className="mt-1 text-2xl font-extrabold tracking-tight sm:text-3xl">{topik.judul}</h2>
      <p className="mt-2 text-sm text-redup">Baca materi singkat ini sebelum berlatih, atau lewati bila sudah paham.</p>
    </header>

    <section className="kartu p-5 sm:p-6" aria-labelledby="tujuan-materi">
      <h3 id="tujuan-materi" className="text-lg font-bold">Tujuan</h3>
      <ul className="mt-3 space-y-2 text-sm">
        {m.tujuan.map((t, i) => <li key={i} className="flex gap-2.5"><CheckCircle2 size={17} className="mt-0.5 shrink-0 text-aksen" aria-hidden="true" /><span>{t}</span></li>)}
      </ul>
    </section>

    <section className="kartu p-5 sm:p-6" aria-labelledby="penjelasan-materi">
      <h3 id="penjelasan-materi" className="text-lg font-bold">Penjelasan</h3>
      <div className="mt-3 space-y-2.5 text-[15px] leading-relaxed">
        {m.penjelasan.map((p, i) => <p key={i}>{p}</p>)}
      </div>
    </section>

    {animasi && (
      <section className="kartu p-5 sm:p-6" aria-labelledby="animasi-materi">
        <h3 id="animasi-materi" className="text-lg font-bold">Animasi alur kode</h3>
        <p className="mt-1 text-sm text-redup">Lihat langkah demi langkah bagaimana komputer membaca kode, mengisi kotak memori, dan menampilkan keluaran.</p>
        <div className="mt-3">
          <AnimasiAlur data={animasi} />
        </div>
      </section>
    )}

    <section className="kartu p-5 sm:p-6" aria-labelledby="contoh-materi">
      <h3 id="contoh-materi" className="text-lg font-bold">Contoh kode</h3>
      <p className="mt-1 text-sm text-redup">Ubah kode bila mau, lalu tekan Coba untuk melihat keluarannya.</p>
      <div className="mt-4 space-y-4">
        {m.contoh.map(c => <Contoh key={c.judul} contoh={c} bahasa={bahasa} runner={runner} />)}
      </div>
    </section>

    <section className="kartu p-5 sm:p-6" aria-labelledby="salah-umum">
      <h3 id="salah-umum" className="text-lg font-bold">Kesalahan umum</h3>
      <ul className="mt-3 grid gap-3 sm:grid-cols-2">
        {m.salahUmum.map(k => <li key={k} className="rounded-2xl border-l-4 border-kuningGaris bg-kuningLembut/70 p-3.5 text-sm">{miskonsepsi[k] || k}</li>)}
      </ul>
    </section>

    <section className="kartu p-5 sm:p-6" aria-labelledby="cek-paham">
      <h3 id="cek-paham" className="text-lg font-bold">Cek paham</h3>
      <p className="mt-1 text-sm text-redup">Jawab dua pertanyaan singkat ini untuk memastikan konsepnya sudah kamu pahami.</p>
      <div className="mt-4 grid gap-3">
        {m.cekPaham.map((c, i) => <CekPaham key={i} cek={c} nomor={i + 1} />)}
      </div>
    </section>

    <div className="flex flex-wrap items-center gap-3">
      <button type="button" className="btn btn-utama min-h-11 px-5" onClick={onLanjut}>Ke daftar soal <ChevronRight size={18} aria-hidden="true" /></button>
      <button type="button" className="btn min-h-11 px-5" onClick={onLanjut}>Lewati materi</button>
    </div>
  </div>)
}
