import { useMemo, useState } from 'react'
import { BookOpen, CheckCircle2, ExternalLink, Eye, EyeOff, Info, Sparkles } from 'lucide-react'
import kurikulum from '../data/kurikulum.json'
import { semuaTopik } from '../data/topik'
import miskonsepsi from '../data/misconceptions.json'
import AsistenGuru from './AsistenGuru'

const URL_PDF_BUKU = 'https://static-sc.cloudapp.web.id/content/pdf/bukuteks/kurikulum21/Informatika_BS_KLS_X_Rev.pdf'
const URL_KATALOG_SIBI = 'https://buku.kemendikdasmen.go.id/katalog/informatika-untuk-smamasmkmak-kelas-x-edisi-revisi'

const ambilHalaman = rujukan => {
  const m = String(rujukan || '').match(/hlm\.\s*(\d+)/i)
  return m ? Number(m[1]) : null
}

export default function PustakaGuru({ modeDemo, filter, salahPerTopik = {} }) {
  const [bahasaId, setBahasaId] = useState(kurikulum.bahasa[0]?.id || 'c')
  const [topikId, setTopikId] = useState(() => semuaTopik.find(t => t.bahasa === 'c')?.id || '')
  const [tampilPdf, setTampilPdf] = useState(false)

  const daftarTopik = useMemo(
    () => semuaTopik.filter(t => t.bahasa === bahasaId).sort((a, b) => a.urutan - b.urutan),
    [bahasaId]
  )

  const topikAktif = daftarTopik.find(t => t.id === topikId) || daftarTopik[0] || null
  const pilihBahasa = id => {
    setBahasaId(id)
    const pertama = semuaTopik.find(t => t.bahasa === id)
    setTopikId(pertama?.id || '')
  }

  const hal = topikAktif ? ambilHalaman(topikAktif.rujukan) : null
  const jmlSalah = t => salahPerTopik[String(t.id || '').toUpperCase()] || 0

  return (
    <div className="space-y-4">
      <section className="kartu p-4 sm:p-5">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h2 className="flex items-center gap-2 text-lg font-extrabold tracking-tight">
              <BookOpen size={20} className="text-aksen" aria-hidden="true" />
              Ruang Mengajar
            </h2>
            <p className="mt-1 text-sm text-redup">
              Pilih topik Kelas X untuk membaca materi buku resmi sambil berdiskusi langsung dengan Asisten AI.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <a href={URL_PDF_BUKU} target="_blank" rel="noopener noreferrer" className="btn min-h-9 px-3.5 text-xs">
              <ExternalLink size={14} aria-hidden="true" /> PDF buku resmi
            </a>
            <a href={URL_KATALOG_SIBI} target="_blank" rel="noopener noreferrer" className="btn min-h-9 px-3.5 text-xs">
              <ExternalLink size={14} aria-hidden="true" /> Katalog SIBI
            </a>
            <a href="#panel-ai-guru" className="btn btn-utama min-h-9 px-3.5 text-xs lg:hidden">
              <Sparkles size={14} aria-hidden="true" /> Tanya AI
            </a>
          </div>
        </div>
      </section>

      <div className="grid items-start gap-5 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)]">
        <div className="min-w-0 space-y-4">
          <section className="kartu p-4 sm:p-5" aria-label="Pilih bahasa dan topik">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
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
              <span className="text-xs text-redup">{daftarTopik.length} topik</span>
            </div>

            <div className="grid gap-2 sm:grid-cols-2">
              {daftarTopik.map(t => {
                const aktif = topikAktif?.id === t.id
                const salah = jmlSalah(t)
                return (
                  <button
                    key={t.id}
                    type="button"
                    aria-pressed={aktif}
                    onClick={() => setTopikId(t.id)}
                    className={`flex items-center justify-between gap-2 rounded-2xl border px-3.5 py-2.5 text-left text-sm transition ${
                      aktif
                        ? 'border-aksen bg-aksenLembut/55 font-semibold'
                        : 'border-garis bg-latar hover:border-aksen'
                    }`}
                  >
                    <span className="min-w-0 truncate">{t.urutan}. {t.judul}</span>
                    {salah > 0 ? (
                      <span className="chip shrink-0 bg-kuning text-kuningTeks">{salah} salah</span>
                    ) : (
                      <span className="shrink-0 font-mono text-[11px] text-redup">{t.soal.length} soal</span>
                    )}
                  </button>
                )
              })}
            </div>
          </section>

          {topikAktif && (
            <article className="kartu anim-naik space-y-4 p-4 text-sm sm:p-5">
              <header className="flex flex-wrap items-start justify-between gap-3 border-b border-garis pb-3">
                <div>
                  <p className="text-xs text-redup">{topikAktif.rujukan}</p>
                  <h3 className="mt-0.5 text-lg font-extrabold tracking-tight">
                    {topikAktif.urutan}. {topikAktif.judul}
                  </h3>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    aria-pressed={tampilPdf}
                    onClick={() => setTampilPdf(v => !v)}
                    className={`btn min-h-9 shrink-0 px-3.5 text-xs ${tampilPdf ? 'btn-utama' : ''}`}
                  >
                    {tampilPdf ? <EyeOff size={14} aria-hidden="true" /> : <Eye size={14} aria-hidden="true" />}
                    {tampilPdf ? 'Tutup PDF' : (hal ? `Pratinjau hlm. ${hal}` : 'Pratinjau PDF')}
                  </button>
                  <a
                    href={hal ? `${URL_PDF_BUKU}#page=${hal}` : URL_PDF_BUKU}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn min-h-9 shrink-0 px-3.5 text-xs"
                  >
                    <ExternalLink size={14} aria-hidden="true" /> Tab baru
                  </a>
                </div>
              </header>

              {tampilPdf && (
                <div className="overflow-hidden rounded-2xl border border-garis bg-latar">
                  <iframe
                    key={`${topikAktif.id}-${hal || 1}`}
                    src={hal ? `${URL_PDF_BUKU}#page=${hal}` : URL_PDF_BUKU}
                    title={`Buku resmi Informatika Kelas X${hal ? ` halaman ${hal}` : ''}`}
                    className="h-[34rem] w-full bg-white"
                  />
                  <div className="flex flex-wrap items-center justify-between gap-2 border-t border-garis px-3.5 py-2 text-[11px] text-redup">
                    <span>Jika PDF tidak tampil di browser ini, gunakan tautan tab baru.</span>
                    <a
                      href={hal ? `${URL_PDF_BUKU}#page=${hal}` : URL_PDF_BUKU}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-semibold text-aksen hover:underline"
                    >
                      Buka PDF tab baru <ExternalLink size={12} aria-hidden="true" />
                    </a>
                  </div>
                </div>
              )}

              <div>
                <h4 className="font-bold">Tujuan pembelajaran</h4>
                <ul className="mt-2 space-y-1.5">
                  {topikAktif.materi.tujuan.map((item, i) => (
                    <li key={i} className="flex gap-2">
                      <CheckCircle2 size={15} className="mt-0.5 shrink-0 text-aksen" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="font-bold">Inti penjelasan</h4>
                <div className="mt-2 space-y-2">
                  {topikAktif.materi.penjelasan.map((p, i) => <p key={i}>{p}</p>)}
                </div>
              </div>

              <div>
                <h4 className="font-bold">Contoh kode</h4>
                <div className="mt-2 grid gap-3">
                  {topikAktif.materi.contoh.map(c => (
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
                  {topikAktif.materi.salahUmum.map(k => (
                    <li key={k} className="rounded-xl border-l-4 border-kuningGaris bg-kuningLembut/60 px-3 py-2 text-xs">
                      <b className="mr-1 font-mono">{k}:</b> {miskonsepsi[k] || k}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="font-bold">Daftar soal pada topik ini</h4>
                <div className="mt-2 flex flex-wrap gap-2">
                  {topikAktif.soal.map(q => (
                    <span key={q.id} className="rounded-full border border-garis bg-latar px-3 py-1 text-xs">
                      <b className="font-mono">{q.id}</b> · L{q.level} · {q.judul}
                    </span>
                  ))}
                </div>
              </div>

              <p className="flex items-start gap-2 rounded-2xl border-l-4 border-kuningGaris bg-kuningLembut/70 px-3.5 py-2.5 text-xs">
                <Info size={15} className="mt-0.5 shrink-0" aria-hidden="true" />
                <span>Demi keamanan evaluasi, solusi referensi dan kunci jawaban tidak dimuat di aplikasi. Gunakan dokumen Panduan Guru privat Anda.</span>
              </p>
            </article>
          )}
        </div>

        <AsistenGuru modeDemo={modeDemo} filter={filter} konteksTopik={topikAktif} />
      </div>
    </div>
  )
}
