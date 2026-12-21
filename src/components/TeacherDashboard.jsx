import { bacaLog } from '../api'
const hitung = (a, k) => Object.entries(a.reduce((m, r) => (r[k] && (m[r[k]] = (m[r[k]] || 0) + 1), m), {})).sort((x, y) => y[1] - x[1])
function Batang({ judul, data }) {
  return (<section><h2>{judul}</h2>{data.length ? data.map(([n, v]) => <div className="batang" key={n}><span>{n}</span><i style={{ width: `${v / data[0][1] * 50}%` }} /><b>{v}</b></div>) : <p>Belum ada data.</p>}</section>)
}
export default function TeacherDashboard() {
  const log = bacaLog(), inter = log.filter(r => r.sheet === 'log_interaksi')
  const salah = inter.filter(r => r.hasil === 'salah'), sulit = hitung(salah, 'konsep')
  const ekspor = () => {
    const k = [...new Set(log.flatMap(Object.keys))]
    const sel = v => `"${String(v ?? '').replace(/^[=+\-@]/, "'$&").replaceAll('"', '""')}"`
    const a = document.createElement('a')
    a.href = URL.createObjectURL(new Blob([[k, ...log.map(r => k.map(c => r[c]))].map(r => r.map(sel).join(',')).join('\n')], { type: 'text/csv' }))
    a.download = 'log-debugbuddy.csv'; a.click()
  }
  return (<div>
    <p>{sulit[0] ? `Konsep tersulit: ${sulit[0][0]}. Bahas ulang dengan contoh penelusuran sebelum praktikum berikutnya.` : 'Jalankan latihan dulu agar data muncul.'}</p>
    <Batang judul="Jenis error" data={hitung(salah, 'jenis_error')} />
    <Batang judul="Konsep sulit" data={sulit} />
    <Batang judul="Petunjuk per profil" data={hitung(inter.filter(r => r.hasil === 'petunjuk'), 'profil_id')} />
    <button onClick={ekspor} disabled={!log.length}>Unduh CSV</button>
    <p className="kecil">Data dari browser ini. Data semua perangkat ada di Google Sheets.</p>
  </div>)
}
