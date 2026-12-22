import { Download } from 'lucide-react'
import { bacaLog } from '../api'
const hitung = (a, k) => Object.entries(a.reduce((m, r) => (r[k] && (m[r[k]] = (m[r[k]] || 0) + 1), m), {})).sort((x, y) => y[1] - x[1])
function Batang({ judul, data }) {
  return (<section className="kartu p-4 sm:p-5">
    <h2 className="mb-3 text-base font-semibold">{judul}</h2>
    {data.length ? data.map(([n, v], i) => <div className="mb-2 flex items-center gap-3 text-sm last:mb-0" key={n}>
      <span className="w-28 shrink-0 truncate text-redup sm:w-40">{n}</span>
      <div className="h-2.5 flex-1 overflow-hidden rounded-full bg-kartu2"><i className="anim-batang block h-full rounded-full bg-aksen" style={{ width: `${v / data[0][1] * 100}%`, animationDelay: `${i * 60}ms` }} /></div>
      <b className="w-6 text-right font-mono">{v}</b>
    </div>) : <p className="text-sm text-redup">Belum ada data.</p>}
  </section>)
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
  return (<div className="space-y-5">
    <p className="kartu anim-naik border-l-4 border-l-kuningGaris bg-kuningLembut/70 p-4 text-sm">{sulit[0] ? `Konsep tersulit: ${sulit[0][0]}. Bahas ulang dengan contoh penelusuran sebelum praktikum berikutnya.` : 'Jalankan latihan dulu agar data muncul.'}</p>
    <div className="grid gap-5 md:grid-cols-2">
      <Batang judul="Jenis error" data={hitung(salah, 'jenis_error')} />
      <Batang judul="Konsep sulit" data={sulit} />
      <div className="md:col-span-2"><Batang judul="Petunjuk per profil" data={hitung(inter.filter(r => r.hasil === 'petunjuk'), 'profil_id')} /></div>
    </div>
    <div className="flex flex-wrap items-center gap-3">
      <button className="btn btn-utama" onClick={ekspor} disabled={!log.length}><Download size={18} aria-hidden="true" /> Unduh CSV</button>
      <p className="text-xs text-redup">Data dari browser ini. Data semua perangkat ada di Google Sheets.</p>
    </div>
  </div>)
}
