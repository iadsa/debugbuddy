import { forwardRef, useImperativeHandle, useRef } from 'react'
import { tokenKode } from '../logic/highlight'

const TINGGI_BARIS = 24

const CodeEditor = forwardRef(function CodeEditor(
  {
    value,
    onChange,
    bahasa = 'python',
    ariaLabel,
    maxLength = 2000,
    barisError = null,
    barisTandai = null,
    modeTandai = false,
    onTandaiBaris,
  },
  ref
) {
  const preRef = useRef(null)
  const gutterRef = useRef(null)
  const taRef = useRef(null)

  const baris = value.split('\n')
  const jumlahBaris = Math.max(1, baris.length)

  const sinkron = el => {
    if (!el) return
    if (preRef.current) {
      preRef.current.scrollTop = el.scrollTop
      preRef.current.scrollLeft = el.scrollLeft
    }
    if (gutterRef.current) {
      gutterRef.current.scrollTop = el.scrollTop
    }
  }

  useImperativeHandle(ref, () => ({
    lompatKeBaris(nomor) {
      const ta = taRef.current
      if (!ta) return
      const target = Math.min(jumlahBaris, Math.max(1, Number(nomor) || 1))
      let indeks = 0
      for (let i = 0; i < target - 1; i++) indeks += baris[i].length + 1
      ta.focus()
      ta.setSelectionRange(indeks, indeks + (baris[target - 1]?.length || 0))
      ta.scrollTop = Math.max(0, (target - 3) * TINGGI_BARIS)
      sinkron(ta)
    },
  }))

  const barisHighlight = nomor => {
    if (barisError === nomor) return 'editor-baris-error'
    if (barisTandai === nomor) return 'editor-baris-tandai'
    return ''
  }

  return (
    <div className="editor-kode relative flex min-h-56 overflow-hidden rounded-2xl border transition duration-150 focus-within:border-[#bd93f9]">
      <div
        ref={gutterRef}
        aria-label={modeTandai ? 'Nomor baris, tekan untuk menandai baris yang dicurigai' : undefined}
        aria-hidden={!modeTandai}
        className="editor-gutter w-11 shrink-0 overflow-hidden border-r border-[#44475a] py-4 select-none"
      >
        {Array.from({ length: jumlahBaris }, (_, i) => {
          const n = i + 1
          const err = barisError === n
          const tandai = barisTandai === n
          const cls = `flex h-6 w-full items-center justify-end pr-2 font-mono text-xs leading-6 ${
            err ? 'bg-[#ff5555]/25 font-bold text-[#ff8a8a]' : tandai ? 'bg-[#f1fa8c]/20 font-bold text-[#f1fa8c]' : 'text-[#8e9ab8]'
          }`
          return modeTandai ? (
            <button
              key={n}
              type="button"
              onClick={() => onTandaiBaris?.(n)}
              aria-label={`Tandai baris ${n}`}
              aria-pressed={tandai}
              title={`Tandai baris ${n}`}
              className={`${cls} cursor-pointer hover:bg-[#44475a]/60 hover:text-[#f8f8f2]`}
            >
              {err ? '!' : tandai ? '?' : ''}{n}
            </button>
          ) : (
            <div key={n} className={cls}>
              {err ? <span className="mr-0.5 text-[10px]" aria-hidden="true">!</span> : null}
              {n}
            </div>
          )
        })}
      </div>

      <div className="relative min-w-0 flex-1 overflow-hidden">
        <div
          ref={preRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden"
        >
          <div className="py-4">
            {baris.map((teksBaris, i) => {
              const n = i + 1
              return (
                <div
                  key={n}
                  className={`h-6 px-4 font-mono text-sm leading-6 whitespace-pre ${barisHighlight(n)}`}
                >
                  {teksBaris
                    ? tokenKode(teksBaris, bahasa).map((t, k) =>
                        t.jenis ? <span key={k} className={`tok-${t.jenis}`}>{t.teks}</span> : t.teks
                      )
                    : ' '}
                </div>
              )
            })}
          </div>
        </div>
        <textarea
          ref={taRef}
          aria-label={ariaLabel}
          spellCheck="false"
          wrap="off"
          maxLength={maxLength}
          value={value}
          onChange={e => { onChange(e.target.value); sinkron(e.currentTarget) }}
          onScroll={e => sinkron(e.currentTarget)}
          className="relative block min-h-56 w-full resize-y overflow-x-auto bg-transparent px-4 py-4 font-mono text-sm leading-6 whitespace-pre outline-none"
        />
      </div>
    </div>
  )
})

export default CodeEditor
