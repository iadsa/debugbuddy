import { useState } from 'react'
import Gita from './Gita'
const langkah = [
  <>Pilih kelas, bahasa, dan topik di tab <b>Latihan</b>.</>,
  <>Baca materi singkat atau tekan <b>Lewati materi</b>.</>,
  <>Kerjakan soal, lalu tekan <b>Jalankan</b>. Bingung? Tekan <b>Minta petunjuk</b>.</>,
  <>Perbaiki kode sampai muncul <b>Lolos</b>, lalu tekan <b>Berikutnya</b>.</>,
]
export default function Panduan() {
  const [buka, setBuka] = useState(true)
  if (!buka) return <div className="mb-5"><button className="btn" onClick={() => setBuka(true)}>Buka panduan</button></div>
  return (<section className="kartu anim-naik mb-5 border-aksen/15 bg-aksenLembut/50 p-4 sm:p-5" aria-label="Panduan awal">
    <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
      <div className="flex items-center gap-2.5">
        <Gita ekspresi="menyapa" ukuran={52} className="shrink-0" />
        <h2 className="text-base font-bold">Cara memakai <span className="font-skrip text-2xl font-bold text-aksen">DebugBuddy</span></h2>
      </div>
      <button className="btn px-3.5 py-1.5 text-xs" onClick={() => setBuka(false)}>Tutup panduan</button>
    </div>
    <ol className="grid gap-2 text-sm sm:grid-cols-2 lg:grid-cols-4">
      {langkah.map((l, i) => <li key={i} className="flex gap-2.5 rounded-2xl border border-garis bg-kartu p-3 transition duration-200 hover:-translate-y-0.5 hover:border-aksen">
        <span className={`grid h-6 w-6 shrink-0 place-items-center rounded-full font-mono text-xs font-bold ${i % 2 ? 'bg-kuning text-kuningTeks' : 'bg-aksen text-aksenTeks'}`}>{i + 1}</span>
        <span>{l}</span>
      </li>)}
    </ol>
  </section>)
}
