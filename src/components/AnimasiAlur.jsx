import { useEffect, useState } from 'react'
import { ChevronLeft, ChevronRight, Pause, Play, RotateCcw } from 'lucide-react'

export default function AnimasiAlur({ data }) {
  const [indeks, setIndeks] = useState(0)
  const [jalan, setJalan] = useState(false)

  const langkah = data?.langkah || []
  const aktif = langkah[indeks] || null

  useEffect(() => {
    setIndeks(0)
    setJalan(false)
  }, [data])

  useEffect(() => {
    if (!jalan || !langkah.length) return
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
      setJalan(false)
      return
    }
    const id = setInterval(() => {
      setIndeks(i => {
        if (i >= langkah.length - 1) {
          setJalan(false)
          return i
        }
        return i + 1
      })
    }, 1500)
    return () => clearInterval(id)
  }, [jalan, langkah.length])

  if (!data || !aktif) return null

  const entriVar = Object.entries(aktif.var || {})
  const selesai = indeks >= langkah.length - 1

  return (
    <div className="rounded-2xl border border-garis bg-latar p-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h4 className="font-bold">{data.judul}</h4>
          <p className="text-xs text-redup">Langkah {indeks + 1} dari {langkah.length} · tekan Putar untuk melihat alur eksekusi.</p>
        </div>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            className="btn min-h-9 px-3 text-xs"
            disabled={indeks === 0}
            onClick={() => { setJalan(false); setIndeks(i => Math.max(0, i - 1)) }}
            aria-label="Langkah sebelumnya"
          >
            <ChevronLeft size={15} aria-hidden="true" />
          </button>
          <button
            type="button"
            className="btn btn-utama min-h-9 px-3.5 text-xs"
            onClick={() => {
              if (selesai) { setIndeks(0); setJalan(true) }
              else setJalan(v => !v)
            }}
          >
            {jalan ? <><Pause size={14} aria-hidden="true" /> Jeda</> : <><Play size={14} aria-hidden="true" /> {selesai ? 'Ulang' : 'Putar'}</>}
          </button>
          <button
            type="button"
            className="btn min-h-9 px-3 text-xs"
            disabled={selesai}
            onClick={() => { setJalan(false); setIndeks(i => Math.min(langkah.length - 1, i + 1)) }}
            aria-label="Langkah berikutnya"
          >
            <ChevronRight size={15} aria-hidden="true" />
          </button>
          <button
            type="button"
            className="btn min-h-9 px-2.5 text-xs"
            onClick={() => { setJalan(false); setIndeks(0) }}
            aria-label="Kembali ke awal"
          >
            <RotateCcw size={14} aria-hidden="true" />
          </button>
        </div>
      </div>

      <div className="mt-3 grid gap-3 md:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]">
        <div className="overflow-x-auto rounded-xl border border-kodeGaris bg-kode py-2.5 font-mono text-xs text-kodeTeks">
          {data.kode.map((baris, i) => {
            const n = i + 1
            const sedang = aktif.baris === n
            return (
              <div
                key={n}
                className={`flex items-center gap-3 px-3 py-1 transition-colors duration-200 ${
                  sedang ? 'bg-kuning/25 font-semibold text-kuning' : 'text-kodeTeks/85'
                }`}
              >
                <span className="w-4 shrink-0 text-right text-[11px] opacity-60">{sedang ? '▸' : n}</span>
                <span className="whitespace-pre">{baris || ' '}</span>
              </div>
            )
          })}
        </div>

        <div className="flex flex-col gap-2.5">
          <div className="rounded-xl border-l-4 border-l-aksen bg-kartu p-3 text-xs leading-relaxed">
            <p className="font-semibold text-aksen">Apa yang terjadi?</p>
            <p className="mt-0.5 text-teks">{aktif.narasi}</p>
          </div>

          <div className="rounded-xl border border-garis bg-kartu p-3 text-xs">
            <p className="font-semibold text-redup">Kotak memori (variabel)</p>
            <div className="mt-1.5 flex flex-wrap gap-1.5">
              {entriVar.length ? entriVar.map(([k, v]) => (
                <span key={`${k}-${v}`} className="anim-pop inline-flex items-center gap-1 rounded-lg border border-aksen/25 bg-aksenLembut/60 px-2.5 py-1 font-mono text-[11px]">
                  <b className="text-aksen">{k}</b> = <span className="text-teks">{v}</span>
                </span>
              )) : <span className="text-redup">Belum ada variabel aktif.</span>}
            </div>
          </div>

          <div className="rounded-xl border border-kodeGaris bg-kode px-3 py-2 font-mono text-xs text-kodeTeks">
            <p className="text-[10px] text-kodeTeks/60">layar keluaran</p>
            <p className="mt-0.5 min-h-4 whitespace-pre-wrap">{aktif.keluar || '(kosong)'}</p>
          </div>
        </div>
      </div>
    </div>
  )
}
