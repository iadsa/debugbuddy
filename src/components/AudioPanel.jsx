import { useEffect, useId, useRef, useState } from 'react'
import { IkonSuara, IkonBisu } from './Ikon'

const baris = [
  ['utama', 'Volume utama'],
  ['musik', 'Musik latar'],
  ['efek', 'Efek suara'],
]

export default function AudioPanel({ nilai, onUbah }) {
  const [buka, setBuka] = useState(false)
  const id = useId()
  const panelId = `${id}-panel`
  const judulId = `${id}-judul`
  const pembungkusRef = useRef(null)
  const tombolRef = useRef(null)

  useEffect(() => {
    if (!buka) return
    const luar = e => { if (!pembungkusRef.current?.contains(e.target)) setBuka(false) }
    const tombol = e => { if (e.key === 'Escape') { setBuka(false); tombolRef.current?.focus() } }
    document.addEventListener('pointerdown', luar)
    document.addEventListener('keydown', tombol)
    return () => { document.removeEventListener('pointerdown', luar); document.removeEventListener('keydown', tombol) }
  }, [buka])

  const ubah = (kunci, isi) => onUbah({ ...nilai, [kunci]: isi })
  const semuaBisu = (nilai.musikBisu || nilai.musik === 0) && (nilai.efekBisu || nilai.efek === 0)
  const ikonBisu = nilai.utama === 0 || semuaBisu

  return (
    <div ref={pembungkusRef} className="relative">
      <button
        ref={tombolRef}
        type="button"
        className="btn-ikon"
        aria-label="Pengaturan suara"
        title="Pengaturan suara"
        aria-expanded={buka}
        aria-controls={buka ? panelId : undefined}
        onClick={() => setBuka(b => !b)}
      >
        {ikonBisu ? <IkonBisu /> : <IkonSuara />}
      </button>

      {buka && (
        <div
          id={panelId}
          role="group"
          aria-labelledby={judulId}
          className="anim-pop absolute top-full right-0 z-50 mt-2 w-72 max-w-[calc(100vw-2rem)] rounded-2xl border border-garis bg-kartu p-4 shadow-[0_18px_40px_-16px_rgb(18_36_27/.32)]"
        >
          <p id={judulId} className="text-sm font-extrabold tracking-tight">Pengaturan suara</p>
          <div className="mt-3 grid gap-3">
            {baris.map(([kunci, label]) => {
              const idInput = `${id}-${kunci}`
              const bisu = (kunci === 'musik' && nilai.musikBisu) || (kunci === 'efek' && nilai.efekBisu)
              return (
                <div key={kunci}>
                  <div className="flex items-center justify-between gap-2">
                    <label htmlFor={idInput} className="text-xs font-semibold text-teks">{label}</label>
                    <span className="font-mono text-xs text-redup">{nilai[kunci]}%{bisu ? ' · bisu' : ''}</span>
                  </div>
                  <div className="mt-1 flex items-center gap-2">
                    <input
                      id={idInput}
                      type="range"
                      min="0"
                      max="100"
                      step="5"
                      value={nilai[kunci]}
                      aria-valuetext={`${nilai[kunci]}%`}
                      onChange={e => ubah(kunci, Number(e.target.value))}
                      className="h-6 min-w-0 flex-1 cursor-pointer accent-aksen"
                    />
                    {kunci !== 'utama' && (
                      <button
                        type="button"
                        className="btn-ikon h-11 w-11 shrink-0"
                        aria-label={kunci === 'musik' ? 'Bisukan musik latar' : 'Bisukan efek suara'}
                        aria-pressed={bisu}
                        title={bisu ? 'Nyalakan' : 'Bisukan'}
                        onClick={() => ubah(`${kunci}Bisu`, !bisu)}
                      >
                        {bisu ? <IkonBisu /> : <IkonSuara />}
                      </button>
                    )}
                  </div>
                </div>
              )
            })}
          </div>
          <p className="mt-3 text-xs leading-snug text-redup">Musik mulai setelah kamu menekan tombol atau layar, dan berhenti saat tab disembunyikan.</p>
        </div>
      )}
    </div>
  )
}
