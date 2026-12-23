import { useMemo, useState } from 'react'
import { BookOpen, CheckCircle2, ChevronDown, ChevronUp, Info } from 'lucide-react'
import kurikulum from '../data/kurikulum.json'
import { semuaTopik } from '../data/topik'
import miskonsepsi from '../data/misconceptions.json'

export default function PustakaGuru() {
  const [bahasaId, setBahasaId] = useState(kurikulum.bahasa[0]?.id || 'c')
  const [terbuka, setTerbuka] = useState(() => semuaTopik.find(t => t.bahasa === 'c')?.id || '')

  const daftarTopik = useMemo(
    () => semuaTopik.filter(t => t.bahasa === bahasaId).sort((a, b) => a.urutan - b.urutan),
    [bahasaId]
  )

  const pilihBahasa = id => {
    setBahasaId(id)
    const pertama = semuaTopik.find(t => t.bahasa === id)
    setTerbuka(pertama?.id || '')
  }

  return (
    <div className="space-y-5">
      <section className="kartu p-4 sm:p-5">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h2 className="flex items-center gap-2 text-lg font-extrabold tracking-tight">
              <BookOpen size={20} className="text-aksen" aria-hidden="true" />
              Pustaka Materi &amp; Peta Buku
            </h2>
            <p className="mt-1 text-sm text-redup">
              Ringkasan materi Kelas X berdasarkan buku resmi <em>Informatika untuk SMA/MA/SMK/MAK Kelas X (Edisi Revisi 2023)</em> agar guru mudah meninjau alur belajar siswa.
            </p>
          </div>
          <div className="flex gap-1 rounded-full border border-garis bg-latar p-1" role="group" aria-label="Pilih bahasa materi">
            {kurikulum.bahasa.map(b => (
              <button
                key={b.id}
                type="button"
                aria-pressed={bahasaId === b.id}
                className={`tab px-3.5 py-1.5 text-xs ${bahasaId === b.id ? 'tab-aktif' : ''}`}
                onClick={() => pilihBahasa(b.id)}
              >
                {b.nama}
              </button>
            ))}
          </div>
        </div>
        <p className="mt-3 flex items-start gap-2 rounded-2xl border-l-4 border-kuningGaris bg-kuningLembut/70 px-3.5 py-2.5 text-xs">
          <Info size={15} className="mt-0.5 shrink-0" aria-hidden="true" />
          <span>Demi menjaga keamanan evaluasi, solusi referensi dan kunci jawaban tidak dimuat di aplikasi. Gunakan dokumen Panduan Guru privat Anda.</span>
        </p>
      </section>

      <div className="space-y-3">
        {daftarTopik.map(t => {
          const aktif = terbuka === t.id
          const m = t.materi
          return (
            <article key={t.id} className="kartu overflow-hidden">
              <button
                type="button"
                aria-expanded={aktif}
                onClick={() => setTerbuka(aktif ? '' : t.id)}
                className="flex w-full items-center justify-between gap-3 px-4 py-3.5 text-left transition hover:bg-latar sm:px-5"
              >
                <div className="min-w-0">
                  <p className="text-xs text-redup">{t.rujukan}</p>
                  <h3 className="mt-0.5 text-base font-bold">{t.urutan}. {t.judul}</h3>
                </div>
                <div className="flex shrink-0 items-center gap-2">
                  <span className="chip bg-aksenLembut text-aksen">{t.soal.length} soal</span>
                  {aktif ? <ChevronUp size={18} className="text-redup" aria-hidden="true" /> : <ChevronDown size={18} className="text-redup" aria-hidden="true" />}
                </div>
              </button>

              {aktif && (
                <div className="space-y-4 border-t border-garis px-4 py-4 text-sm sm:px-5">
                  <div>
                    <h4 className="font-bold">Tujuan pembelajaran</h4>
                    <ul className="mt-2 space-y-1.5">
                      {m.tujuan.map((item, i) => (
                        <li key={i} className="flex gap-2">
                          <CheckCircle2 size={15} className="mt-0.5 shrink-0 text-aksen" aria-hidden="true" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="font-bold">Inti penjelasan</h4>
                    <div className="mt-2 space-y-2 text-redup">
                      {m.penjelasan.map((p, i) => <p key={i} className="text-teks">{p}</p>)}
                    </div>
                  </div>

                  <div>
                    <h4 className="font-bold">Contoh kode</h4>
                    <div className="mt-2 grid gap-3 lg:grid-cols-2">
                      {m.contoh.map(c => (
                        <div key={c.judul} className="rounded-2xl border border-garis bg-latar p-3.5">
                          <p className="font-semibold">{c.judul}</p>
                          <p className="mt-0.5 text-xs text-redup">{c.catatan}</p>
                          <pre className="mt-2 overflow-x-auto rounded-xl bg-kode px-3 py-2.5 font-mono text-xs text-kodeTeks">{c.kode}</pre>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h4 className="font-bold">Miskonsepsi yang sering muncul</h4>
                    <ul className="mt-2 grid gap-2 sm:grid-cols-2">
                      {m.salahUmum.map(k => (
                        <li key={k} className="rounded-xl border-l-4 border-kuningGaris bg-kuningLembut/60 px-3 py-2 text-xs">
                          <b className="mr-1 font-mono">{k}:</b> {miskonsepsi[k] || k}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="font-bold">Daftar soal pada topik ini</h4>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {t.soal.map(q => (
                        <span key={q.id} className="rounded-full border border-garis bg-latar px-3 py-1 text-xs">
                          <b className="font-mono">{q.id}</b> · L{q.level} · {q.judul}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </article>
          )
        })}
      </div>
    </div>
  )
}
