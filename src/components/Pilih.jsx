import { useEffect, useId, useRef, useState } from 'react'
import { Check, ChevronDown } from 'lucide-react'

export default function Pilih({ label, labelClassName = '', nilai, opsi, onPilih, disabled = false, mode = 'inline', className = '' }) {
  const [buka, setBuka] = useState(false)
  const [aktif, setAktif] = useState(0)
  const listId = useId()
  const labelId = `${listId}-label`
  const tombolRef = useRef(null)
  const panelRef = useRef(null)
  const popover = mode === 'popover'
  const indeksTerpilih = Math.max(0, opsi.findIndex(o => o.nilai === nilai))
  const terpilih = opsi[indeksTerpilih] || opsi[0]
  const teksAktif = terpilih?.teks ?? ''

  const bukaPanel = () => {
    if (disabled) return
    setAktif(indeksTerpilih)
    setBuka(true)
  }
  const pilih = nilaiBaru => {
    if (nilaiBaru !== nilai) onPilih(nilaiBaru)
    setBuka(false)
  }

  useEffect(() => { if (disabled) setBuka(false) }, [disabled])

  useEffect(() => {
    if (!buka) return
    const luar = e => {
      if (!tombolRef.current?.contains(e.target) && !panelRef.current?.contains(e.target)) setBuka(false)
    }
    document.addEventListener('pointerdown', luar)
    return () => document.removeEventListener('pointerdown', luar)
  }, [buka])

  useEffect(() => {
    if (buka) document.getElementById(`${listId}-${aktif}`)?.scrollIntoView({ block: 'nearest' })
  }, [buka, aktif, listId])

  const tombolKeyDown = e => {
    if (disabled) return
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault()
      if (!buka) { bukaPanel(); return }
      const langkah = e.key === 'ArrowDown' ? 1 : -1
      setAktif(i => (i + langkah + opsi.length) % opsi.length)
    } else if (buka && e.key === 'Home') {
      e.preventDefault(); setAktif(0)
    } else if (buka && e.key === 'End') {
      e.preventDefault(); setAktif(opsi.length - 1)
    } else if (buka && (e.key === 'Enter' || e.key === ' ')) {
      e.preventDefault(); pilih(opsi[aktif].nilai)
    } else if (buka && e.key === 'Escape') {
      e.preventDefault(); setBuka(false)
    } else if (buka && e.key === 'Tab') {
      setBuka(false)
    }
  }

  const panel = buka && (
    <div
      ref={panelRef}
      id={listId}
      role="listbox"
      aria-labelledby={labelId}
      className={popover
        ? 'anim-pop absolute top-full right-0 z-30 mt-2 grid w-44 grid-cols-3 gap-1 rounded-2xl border border-garis bg-kartu p-1.5 shadow-[0_16px_36px_-26px_rgb(18_36_27/.35)]'
        : 'anim-pop order-last grid max-h-64 w-full basis-full gap-1 overflow-y-auto rounded-2xl border border-garis bg-latar p-1.5 sm:grid-cols-2'}
    >
      {opsi.map((o, i) => {
        const dipilih = o.nilai === nilai
        const disorot = i === aktif
        return (
          <div
            key={o.nilai}
            id={`${listId}-${i}`}
            role="option"
            aria-selected={dipilih}
            onMouseDown={e => e.preventDefault()}
            onMouseEnter={() => setAktif(i)}
            onClick={() => pilih(o.nilai)}
            className={`flex min-h-11 cursor-pointer items-center rounded-xl text-sm transition-colors ${
              popover ? 'justify-center gap-1' : 'gap-2.5 px-3 py-2'
            } ${
              dipilih ? 'bg-aksenLembut font-semibold text-aksen' : 'text-teks hover:bg-kartu2'
            } ${disorot ? 'ring-2 ring-inset ring-aksen' : ''}`}
          >
            {o.level && <span className="w-14 shrink-0 text-xs font-semibold text-redup">Level {o.level}</span>}
            <span className={popover ? '' : 'min-w-0 flex-1 truncate'}>{o.teks}</span>
            {o.bahasa === 'cpp' && <span className="chip shrink-0 bg-kartu2 text-redup">C++</span>}
            {dipilih && <Check size={popover ? 13 : 16} aria-hidden="true" className="shrink-0 text-aksen" />}
          </div>
        )
      })}
    </div>
  )

  const isiTombol = (
    <>
      {terpilih?.level && <span className="chip shrink-0 bg-aksenLembut text-aksen">Level {terpilih.level}</span>}
      <span className={`min-w-0 truncate ${popover ? 'font-semibold' : 'flex-1 text-left'}`}>{teksAktif}</span>
      {terpilih?.bahasa === 'cpp' && <span className="chip shrink-0 bg-kartu2 text-redup">C++</span>}
      <ChevronDown size={16} aria-hidden="true" className={`shrink-0 text-redup transition-transform duration-200 ${buka ? 'rotate-180' : ''}`} />
    </>
  )

  const tombol = (
    <button
      ref={tombolRef}
      type="button"
      disabled={disabled}
      aria-label={`${label}: ${teksAktif}`}
      aria-haspopup="listbox"
      aria-expanded={buka}
      aria-controls={buka ? listId : undefined}
      aria-activedescendant={buka ? `${listId}-${aktif}` : undefined}
      onClick={() => (buka ? setBuka(false) : bukaPanel())}
      onKeyDown={tombolKeyDown}
      className={`inline-flex min-h-11 items-center gap-2 rounded-full border bg-kartu px-3.5 py-1.5 text-sm text-teks transition duration-150 disabled:cursor-not-allowed disabled:opacity-50 ${
        buka ? 'border-aksen ring-2 ring-aksen/25' : 'border-garis hover:border-aksen'
      } ${popover ? '' : 'min-w-0 flex-1 sm:w-72 sm:flex-none'}`}
    >
      {isiTombol}
    </button>
  )

  const labelEl = <span id={labelId} className={labelClassName}>{label}</span>

  if (popover) return (
    <div className={`relative flex items-center gap-2 ${className}`}>
      {labelEl}
      {tombol}
      {panel}
    </div>
  )
  return (
    <>
      <div className={`flex w-full min-w-0 items-center gap-2 sm:w-auto ${className}`}>
        {labelEl}
        {tombol}
      </div>
      {panel}
    </>
  )
}
