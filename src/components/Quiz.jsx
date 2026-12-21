import { useState } from 'react'
import kuis from '../data/kuis.json'
import materi from '../data/misconceptions.json'
import { remedial } from '../logic/adaptRules'
import { catat } from '../api'
export default function Quiz({ profil }) {
  const [hasil, set] = useState([])
  const q = kuis[hasil.length]
  if (!q) return (<section><h2>Hasil kuis</h2><p>Benar {hasil.filter(h => h.benar).length} dari {kuis.length}.</p>
    {remedial(hasil).map(k => <p key={k} className="materi"><b>Ulangi {k}.</b> {materi[k]}</p>)}
    {hasil.filter(h => h.mis).map(h => <p key={h.id}>{h.id}: {materi[h.mis]}</p>)}
    <button onClick={() => set([])}>Ulangi kuis</button></section>)
  const pilih = i => {
    const [jawaban, mis] = q.opsi[i], benar = i === q.kunci
    catat('log_kuis', { profil_id: profil, soal_id: q.id, jawaban, benar, miskonsepsi_terpetakan: mis || '' })
    set([...hasil, { id: q.id, konsep: q.konsep, benar, mis }])
  }
  return (<section><h2>Soal {hasil.length + 1} dari {kuis.length}</h2><p>{q.soal}</p>
    {q.opsi.map(([o], i) => <button className="opsi" key={q.id + i} onClick={() => pilih(i)}>{o}</button>)}</section>)
}
