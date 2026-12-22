import { useState } from 'react'
import Gita from './Gita'
import kuis from '../data/kuis.json'
import materi from '../data/misconceptions.json'
import { remedial } from '../logic/adaptRules'
import { catat } from '../api'
import { idLogUji } from '../logic/privasi'
export default function Quiz({ profil, modeUji = false }) {
  const [hasil, set] = useState([])
  const q = kuis[hasil.length]
  if (!q) {
    const skor = hasil.filter(h => h.benar).length
    return (<section className="kartu anim-naik mx-auto max-w-2xl p-5 sm:p-6">
      <div className="flex items-center gap-3">
        <Gita ekspresi={skor === kuis.length ? 'senang' : 'menyemangati'} ukuran={72} className="shrink-0" />
        <div>
          <h2 className="text-xl font-bold">Hasil kuis</h2>
          <p className="mt-0.5 text-redup">Benar {skor} dari {kuis.length}.</p>
        </div>
      </div>
      <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-kartu2"><div className="h-full rounded-full bg-aksen transition-all duration-700" style={{ width: `${skor / kuis.length * 100}%` }} /></div>
      {remedial(hasil).map(k => <p key={k} className="anim-naik mt-4 rounded-2xl border-l-4 border-kuningGaris bg-kuningLembut/70 p-4 text-sm"><b>Ulangi {k}.</b> {materi[k]}</p>)}
      {hasil.filter(h => h.mis).map(h => <p key={h.id} className="mt-2 text-sm text-redup">{h.id}: {materi[h.mis]}</p>)}
      <button className="btn btn-utama mt-5" onClick={() => set([])}>Ulangi kuis</button>
    </section>)
  }
  const pilih = i => {
    const [jawaban, mis] = q.opsi[i], benar = i === q.kunci
    catat('log_kuis', { ...(modeUji ? { uji_id: idLogUji(profil), user_id: idLogUji(profil) } : { profil_id: profil }), soal_id: q.id, jawaban, benar, miskonsepsi_terpetakan: mis || '' })
    set([...hasil, { id: q.id, konsep: q.konsep, benar, mis }])
  }
  return (<section className="kartu anim-naik mx-auto max-w-2xl p-5 sm:p-6">
    <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
      <div className="flex items-center gap-2">
        <Gita ekspresi="berpikir" ukuran={48} className="shrink-0" />
        <h2 className="text-base font-bold">Soal {hasil.length + 1} dari {kuis.length}</h2>
      </div>
      <span className="chip bg-kuning text-kuningTeks">{q.konsep}</span>
    </div>
    <div className="mb-4 h-2 w-full overflow-hidden rounded-full bg-kartu2"><div className="h-full rounded-full bg-aksen transition-all duration-500" style={{ width: `${hasil.length / kuis.length * 100}%` }} /></div>
    <p className="mb-4 text-lg font-medium">{q.soal}</p>
    {q.opsi.map(([o], i) => <button className="btn mb-2.5 flex w-full justify-start gap-3 text-left font-mono text-sm hover:-translate-y-0.5" key={q.id + i} onClick={() => pilih(i)}><span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-aksenLembut font-sans text-xs font-bold text-aksen">{'ABC'[i]}</span>{o}</button>)}
  </section>)
}
