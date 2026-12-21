import { useRef } from 'react'
import { tokenKode } from '../logic/highlight'

export default function CodeEditor({ value, onChange, bahasa = 'python', ariaLabel, maxLength = 2000 }) {
  const pre = useRef(null)
  const sinkron = e => {
    const p = pre.current
    if (p) { p.scrollTop = e.currentTarget.scrollTop; p.scrollLeft = e.currentTarget.scrollLeft }
  }
  return (<div className="editor-kode relative min-h-56 overflow-hidden rounded-2xl border transition duration-150 focus-within:border-[#bd93f9]">
    <pre ref={pre} aria-hidden="true" className="pointer-events-none absolute inset-0 m-0 overflow-hidden p-4 font-mono text-sm leading-relaxed break-words whitespace-pre-wrap">
      {tokenKode(`${value}\n`, bahasa).map((t, i) => t.jenis ? <span key={i} className={`tok-${t.jenis}`}>{t.teks}</span> : t.teks)}
    </pre>
    <textarea
      aria-label={ariaLabel}
      spellCheck="false"
      maxLength={maxLength}
      value={value}
      onChange={e => { onChange(e.target.value); sinkron(e) }}
      onScroll={sinkron}
      className="relative block min-h-56 w-full resize-y bg-transparent p-4 font-mono text-sm leading-relaxed break-words whitespace-pre-wrap outline-none"
    />
  </div>)
}
