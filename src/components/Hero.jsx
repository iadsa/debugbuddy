import { useState } from 'react'
import { BookOpen, Lightbulb } from 'lucide-react'
import Adsa from './Adsa'
import Gita from './Gita'
import BukuPanduan from './BukuPanduan'
import { DAFTAR_BAHASA, gabungBahasa } from '../data/bahasa'

const langkah = [
  ['Jalankan kode', 'Lihat keluaran dan pesan error yang muncul.'],
  ['Minta petunjuk', 'Adsa memberi petunjuk bertahap sesuai hasil kodemu.'],
  ['Perbaiki sendiri', 'Ubah kode lalu jalankan lagi sampai lolos semua uji.'],
]

export default function Hero({ onMulai, onGuru }) {
  const [buku, setBuku] = useState(false)
  return (<section aria-label="Halaman pembuka" className="mx-auto flex min-h-[calc(100svh-126px)] max-w-6xl flex-col justify-center px-4 py-10 sm:min-h-[calc(100svh-73px)] sm:py-12">
    <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-14">
      <div>
        <span className="anim-hero chip bg-aksenLembut text-aksen">Belajar debugging {gabungBahasa(DAFTAR_BAHASA)}</span>
        <h2 className="anim-hero mt-4 text-4xl leading-[1.08] font-extrabold tracking-tight [animation-delay:70ms] sm:text-5xl lg:text-[3.35rem]">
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

      <div>
        <div className="anim-hero mb-2 flex items-end gap-1 [animation-delay:180ms]">
          <Adsa ekspresi="menyapa" ukuran={84} className="shrink-0" />
          <Gita ekspresi="menyapa" ukuran={84} className="-ml-2 shrink-0" />
          <p className="mb-4 min-w-0 flex-1 rounded-2xl rounded-bl-md border border-garis bg-kartu px-3.5 py-2.5 text-sm font-semibold shadow-sm">Halo, kami Adsa dan Gita. Yuk cari salahnya bareng.</p>
        </div>

        <div className="kartu anim-hero overflow-hidden [animation-delay:220ms]" aria-label="Contoh latihan dan petunjuk tutor">
          <div className="flex items-center justify-between gap-2 border-b border-garis px-4 py-3">
            <span className="font-mono text-xs font-semibold text-redup">latihan.py</span>
            <span className="chip bg-kuning text-kuningTeks">Contoh nyata</span>
          </div>
          <pre className="overflow-x-auto bg-kode px-4 py-4 font-mono text-[13px] leading-relaxed text-kodeTeks sm:text-sm"><code>
            total = <span className="text-[#f0bd62]">0</span>{'\n'}
            <span className="text-[#7fd6a6]">for</span> i <span className="text-[#7fd6a6]">in</span> <span className="text-[#7fd6a6]">range</span>(<span className="text-[#f0bd62]">1</span>, <span className="text-[#f0bd62]">5</span>):{'\n'}
            {'    '}total += i{'\n'}
            <span className="text-[#7fd6a6]">print</span>(total)
          </code></pre>
          <div className="grid gap-3 p-4 sm:p-5">
            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-2xl border border-bahaya/30 bg-bahayaLembut/60 px-3.5 py-3">
                <p className="text-[11px] font-semibold tracking-wide text-redup uppercase">Keluaran</p>
                <p className="mt-0.5 font-mono text-xl font-bold text-bahaya">10</p>
              </div>
              <div className="rounded-2xl border border-garis bg-latar px-3.5 py-3">
                <p className="text-[11px] font-semibold tracking-wide text-redup uppercase">Diharapkan</p>
                <p className="mt-0.5 font-mono text-xl font-bold text-ok">15</p>
              </div>
            </div>
            <div className="flex items-start gap-3 rounded-2xl border-l-4 border-kuningGaris bg-kuningLembut/70 p-3.5">
              <span className="mt-0.5 shrink-0"><Lightbulb size={18} aria-hidden="true" /></span>
              <div>
                <p className="text-xs font-bold text-redup">Petunjuk Adsa</p>
                <p className="text-sm font-semibold">Angka apa saja yang diambil i?</p>
              </div>
            </div>
          </div>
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
