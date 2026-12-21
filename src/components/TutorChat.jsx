import { useState } from 'react'
export default function TutorChat({ pesan, onHint, onTanya, sibuk, aktif }) {
  const [t, setT] = useState('')
  const kirim = () => { if (t.trim()) { onTanya(t); setT('') } }
  return (<section aria-label="Tutor">
    <h2>Tutor</h2>
    <p className="kecil">Tutor ini AI dan bisa keliru. Cocokkan dengan hasil program.</p>
    <div className="chat" aria-live="polite">{pesan.map((p, i) => <p key={i} className={p.dari}>{p.teks}</p>)}</div>
    <button onClick={onHint} disabled={!aktif || sibuk}>{sibuk ? 'Menyusun petunjuk…' : 'Minta petunjuk'}</button>
    <div className="baris"><input aria-label="Pertanyaan" value={t} placeholder="Tulis pertanyaanmu" onChange={e => setT(e.target.value)} onKeyDown={e => e.key === 'Enter' && kirim()} /><button onClick={kirim}>Kirim</button></div>
  </section>)
}
