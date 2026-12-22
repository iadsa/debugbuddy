import { useState } from 'react'
import { Lightbulb, LoaderCircle, Send } from 'lucide-react'
import Adsa from './Adsa'
import { BATAS_TANYA } from '../logic/tanya'
export default function TutorChat({ pesan, onHint, onTanya, sibuk, memuat, aktif, ekspresi = 'menyapa' }) {
  const [t, setT] = useState('')
  const kirim = () => { if (t.trim() && !memuat) { onTanya(t); setT('') } }
  return (<section className="kartu anim-naik flex min-w-0 flex-col p-4 sm:p-5" aria-label="Tutor">
    <div className="mb-2 flex items-center gap-3">
      <Adsa ekspresi={ekspresi} ukuran={64} className="shrink-0" />
      <div className="min-w-0">
        <div className="flex flex-wrap items-center gap-2">
          <h2 className="text-base font-bold">Adsa</h2>
          <span className="chip bg-aksenLembut text-aksen">Tutor AI</span>
        </div>
        <p className="mt-0.5 text-xs text-redup">Adsa adalah tutor AI dan bisa keliru. Cocokkan dengan hasil program.</p>
      </div>
    </div>
    <div className="mb-3 flex max-h-72 min-h-28 flex-1 flex-col gap-2 overflow-y-auto rounded-2xl bg-latar p-3 lg:max-h-96" aria-live="polite">
      {pesan.length === 0 && !memuat && <p className="text-sm text-redup">Belum ada percakapan. Jalankan kode lalu minta petunjuk bila bingung.</p>}
      {pesan.map((p, i) => p.dari === 'siswa'
        ? <p key={i} className="anim-chat max-w-[88%] self-end rounded-2xl rounded-br-md bg-aksen px-3.5 py-2 text-sm text-aksenTeks">{p.teks}</p>
        : <div key={i} className="anim-chat flex max-w-[92%] flex-col items-start gap-0.5">
            <span className="text-[11px] font-semibold text-redup">Adsa · AI</span>
            <p className="rounded-2xl rounded-bl-md border border-garis bg-kartu px-3.5 py-2 text-sm">{p.teks}</p>
          </div>)}
      {memuat && <div className="anim-chat flex items-center gap-2 self-start rounded-2xl rounded-bl-md border border-garis bg-kartu px-3.5 py-2 text-sm text-redup" role="status">
        <LoaderCircle size={14} className="animate-spin" aria-hidden="true" /> Adsa sedang mengetik…
      </div>}
    </div>
    <button className="btn btn-kuning min-h-11 w-full" onClick={onHint} disabled={!aktif || sibuk || memuat}>
      {sibuk ? <><LoaderCircle size={18} className="animate-spin" aria-hidden="true" /> Menyusun petunjuk…</> : <><Lightbulb size={18} aria-hidden="true" /> Minta petunjuk</>}
    </button>
    <div className="mt-2 flex gap-2">
      <input aria-label="Pertanyaan" className="pilih min-w-0 flex-1" value={t} maxLength={BATAS_TANYA} disabled={memuat} placeholder="Tulis pertanyaanmu" onChange={e => setT(e.target.value)} onKeyDown={e => e.key === 'Enter' && kirim()} />
      <button className="btn" onClick={kirim} disabled={memuat}>
        {memuat ? <><LoaderCircle size={16} className="animate-spin" aria-hidden="true" /> Mengirim…</> : <><Send size={16} aria-hidden="true" /> Kirim</>}
      </button>
    </div>
  </section>)
}
