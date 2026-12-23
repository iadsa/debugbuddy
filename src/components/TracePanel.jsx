import { ChevronLeft, ChevronRight, RotateCcw, X } from 'lucide-react'

export default function TracePanel({ trace, indeks, onPindah, onTutup }) {
  if (!trace) return null
  const langkah = trace.jejak || []
  const aktif = langkah[indeks] || null
  const varEntri = aktif ? Object.entries(aktif.variabel || {}) : []

  return (
    <section aria-label="Telusuri kode Python" className="anim-naik mt-4 rounded-2xl border border-garis bg-latar p-4 text-sm">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h3 className="font-bold">Telusuri kode (Python)</h3>
          <p className="text-xs text-redup">
            {langkah.length ? `Langkah ${indeks + 1} dari ${langkah.length}${aktif ? ` · Baris ${aktif.baris}` : ''}` : 'Tidak ada langkah eksekusi yang terekam.'}
            {trace.terpotong ? ' (dibatasi 200 langkah)' : ''}
          </p>
        </div>
        <button type="button" className="btn-ikon h-8 w-8" aria-label="Tutup penelusuran" onClick={onTutup}>
          <X size={15} aria-hidden="true" />
        </button>
      </div>

      {trace.error && (
        <p className="mt-2 rounded-xl border border-bahaya/40 bg-bahayaLembut px-3 py-2 font-mono text-xs text-bahaya">
          {trace.error}{trace.baris ? ` (baris ${trace.baris})` : ''}
        </p>
      )}

      {langkah.length > 0 && (
        <>
          <div className="mt-3 flex flex-wrap items-center gap-2">
            <button
              type="button"
              className="btn min-h-9 px-3 text-xs"
              disabled={indeks <= 0}
              onClick={() => onPindah(indeks - 1)}
              aria-label="Langkah sebelumnya"
            >
              <ChevronLeft size={15} aria-hidden="true" /> Mundur
            </button>
            <button
              type="button"
              className="btn btn-utama min-h-9 px-3 text-xs"
              disabled={indeks >= langkah.length - 1}
              onClick={() => onPindah(indeks + 1)}
              aria-label="Langkah berikutnya"
            >
              Maju <ChevronRight size={15} aria-hidden="true" />
            </button>
            <button
              type="button"
              className="btn min-h-9 px-3 text-xs"
              disabled={indeks === 0}
              onClick={() => onPindah(0)}
              aria-label="Ulang ke langkah pertama"
            >
              <RotateCcw size={14} aria-hidden="true" /> Awal
            </button>
          </div>

          <div className="mt-3 overflow-x-auto rounded-xl border border-garis bg-kartu">
            <table className="w-full border-collapse text-left font-mono text-xs">
              <thead>
                <tr className="border-b border-garis text-redup">
                  <th className="px-3 py-2 font-sans font-semibold">Variabel</th>
                  <th className="px-3 py-2 font-sans font-semibold">Nilai</th>
                </tr>
              </thead>
              <tbody>
                {varEntri.length ? varEntri.map(([nama, nilai]) => (
                  <tr key={nama} className="border-b border-garis/60 last:border-0">
                    <td className="px-3 py-1.5 font-semibold text-aksen">{nama}</td>
                    <td className="px-3 py-1.5 text-teks">{nilai}</td>
                  </tr>
                )) : (
                  <tr>
                    <td colSpan={2} className="px-3 py-2 font-sans text-redup">Belum ada variabel di langkah ini.</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </>
      )}
    </section>
  )
}
