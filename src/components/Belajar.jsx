import { ArrowLeft, CheckCircle2, ChevronRight, Circle, Clock } from 'lucide-react'
import kurikulum from '../data/kurikulum.json'
import { semuaTopik, topikBahasa } from '../data/topik'
import { jumlahSelesai, statusSoal } from '../logic/kemajuan'
import Materi from './Materi'

function PilihKelas({ onPilihKelas }) {
  return (<div className="mx-auto max-w-4xl space-y-5">
    <header>
      <h2 className="text-2xl font-extrabold tracking-tight sm:text-3xl">Pilih kelas</h2>
      <p className="mt-1 text-sm text-redup">Materi dan latihan mengikuti buku Informatika SMA/MA/SMK/MAK Kelas X Edisi Revisi 2023. Kelas lain menyusul.</p>
    </header>
    <div className="grid gap-4 sm:grid-cols-3">
      {kurikulum.kelas.map(k => k.aktif ? (
        <button key={k.id} type="button" onClick={() => onPilihKelas(k.id)} className="kartu flex min-h-36 flex-col items-start p-5 text-left transition hover:border-aksen">
          <span className="text-xl font-extrabold">{k.nama}</span>
          <span className="mt-1 text-sm text-redup">Fase {k.fase} · {k.bahasa.map(id => kurikulum.bahasa.find(b => b.id === id)?.nama).join(', ')}</span>
          <span className="mt-auto inline-flex items-center gap-1 pt-4 text-sm font-semibold text-aksen">Mulai <ChevronRight size={16} aria-hidden="true" /></span>
        </button>
      ) : (
        <button key={k.id} type="button" disabled className="kartu flex min-h-36 flex-col items-start border-dashed p-5 text-left opacity-60">
          <span className="text-xl font-extrabold">{k.nama}</span>
          <span className="chip mt-3 bg-kartu2 text-redup"><Clock size={12} aria-hidden="true" /> Segera hadir</span>
        </button>
      ))}
    </div>
  </div>)
}

function PilihBahasa({ kelasId, onPindah, onPilihBahasa }) {
  const kelas = kurikulum.kelas.find(k => k.id === kelasId)
  const daftar = kurikulum.bahasa.filter(b => kelas?.bahasa?.includes(b.id))
  return (<div className="mx-auto max-w-4xl space-y-5">
    <div><button type="button" className="btn" onClick={() => onPindah('kelas')}><ArrowLeft size={16} aria-hidden="true" /> Kembali ke pilih kelas</button></div>
    <header>
      <p className="text-xs font-semibold text-redup">{kelas?.nama || 'Kelas X'}</p>
      <h2 className="mt-1 text-2xl font-extrabold tracking-tight sm:text-3xl">Pilih bahasa</h2>
      <p className="mt-1 text-sm text-redup">C sesuai buku Bab 2 sebagai bahasa utama, Python sebagai pendamping.</p>
    </header>
    <div className="grid gap-4 sm:grid-cols-2">
      {daftar.map(b => (
        <button key={b.id} type="button" onClick={() => onPilihBahasa(b.id)} className="kartu flex min-h-36 flex-col items-start p-5 text-left transition hover:border-aksen">
          <span className="flex flex-wrap items-center gap-2">
            <span className="text-xl font-extrabold">{b.nama}</span>
            <span className={`chip ${b.peran === 'utama' ? 'bg-aksenLembut text-aksen' : 'bg-kuning text-kuningTeks'}`}>{b.peran === 'utama' ? 'Bahasa utama' : 'Pendamping'}</span>
          </span>
          <span className="mt-2 text-sm text-redup">{b.keterangan}</span>
          <span className="mt-auto inline-flex items-center gap-1 pt-4 text-sm font-semibold text-aksen">Lihat topik <ChevronRight size={16} aria-hidden="true" /></span>
        </button>
      ))}
    </div>
  </div>)
}

function PilihTopik({ bahasaId, kemajuan, onPindah, onPilihTopik }) {
  const bahasa = kurikulum.bahasa.find(b => b.id === bahasaId)
  const daftar = topikBahasa(bahasaId)
  return (<div className="mx-auto max-w-4xl space-y-5">
    <div><button type="button" className="btn" onClick={() => onPindah('bahasa')}><ArrowLeft size={16} aria-hidden="true" /> Kembali ke pilih bahasa</button></div>
    <header>
      <p className="text-xs font-semibold text-redup">{bahasa?.nama}</p>
      <h2 className="mt-1 text-2xl font-extrabold tracking-tight sm:text-3xl">Pilih topik</h2>
      <p className="mt-1 text-sm text-redup">Topik disusun berurutan mengikuti Bab 2 buku. Kamu bisa mulai dari topik mana pun.</p>
    </header>
    <ol className="grid gap-3">
      {daftar.map(t => {
        const selesai = jumlahSelesai(kemajuan, t)
        const total = t.soal.length
        return (<li key={t.id}>
          <button type="button" onClick={() => onPilihTopik(t.id)} className="kartu flex w-full flex-col gap-4 p-5 text-left transition hover:border-aksen sm:flex-row sm:items-center">
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-aksenLembut font-mono text-sm font-bold text-aksen">{t.urutan}</span>
            <span className="min-w-0 flex-1">
              <span className="block font-bold">{t.judul}</span>
              <span className="mt-0.5 block text-xs text-redup">{t.rujukan}</span>
            </span>
            <span className="w-full sm:w-52">
              <span className="flex items-center justify-between gap-2 text-xs font-semibold text-redup">
                <span>{selesai} dari {total} soal selesai</span>
                <ChevronRight size={15} aria-hidden="true" />
              </span>
              <span role="progressbar" aria-label={`Kemajuan ${t.judul}`} aria-valuemin={0} aria-valuemax={total} aria-valuenow={selesai} className="mt-1.5 block h-2 w-full overflow-hidden rounded-full bg-kartu2">
                <span className="block h-full rounded-full bg-aksen transition-all duration-500" style={{ width: `${total ? selesai / total * 100 : 0}%` }} />
              </span>
            </span>
          </button>
        </li>)
      })}
    </ol>
  </div>)
}

function DaftarSoal({ topik, bahasa, kemajuan, onPindah, onMulai }) {
  const total = topik.soal.length
  const selesai = jumlahSelesai(kemajuan, topik)
  return (<div className="mx-auto max-w-4xl space-y-5">
    <div className="flex flex-wrap items-center gap-3">
      <button type="button" className="btn" onClick={() => onPindah('materi')}><ArrowLeft size={16} aria-hidden="true" /> Kembali ke materi</button>
      <span className="chip bg-aksenLembut text-aksen">{bahasa?.nama}</span>
    </div>
    <header className="kartu anim-naik p-5 sm:p-6">
      <p className="text-xs text-redup">{topik.rujukan}</p>
      <h2 className="mt-1 text-2xl font-extrabold tracking-tight sm:text-3xl">{topik.judul}</h2>
      <div className="mt-4 flex items-center gap-3">
        <div role="progressbar" aria-label={`Kemajuan ${topik.judul}`} aria-valuemin={0} aria-valuemax={total} aria-valuenow={selesai} className="h-2 flex-1 overflow-hidden rounded-full bg-kartu2">
          <div className="h-full rounded-full bg-aksen transition-all duration-500" style={{ width: `${total ? selesai / total * 100 : 0}%` }} />
        </div>
        <span className="shrink-0 text-sm font-semibold">{selesai} dari {total} soal selesai</span>
      </div>
    </header>
    <ol className="grid gap-3">
      {topik.soal.map((q, i) => {
        const status = statusSoal(kemajuan, q.id)
        const gaya = status === 'selesai' ? 'bg-okLembut text-ok' : status === 'dicoba' ? 'bg-kuningLembut text-kuningTeks' : 'bg-kartu2 text-redup'
        const label = status === 'selesai' ? 'Selesai' : status === 'dicoba' ? 'Dicoba' : 'Belum'
        const Ikon = status === 'selesai' ? CheckCircle2 : status === 'dicoba' ? Clock : Circle
        return (<li key={q.id}>
          <button type="button" onClick={() => onMulai(q.id)} className="kartu flex w-full items-start gap-4 p-4 text-left transition hover:border-aksen sm:p-5">
            <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-latar font-mono text-sm font-bold text-redup">{i + 1}</span>
            <span className="min-w-0 flex-1">
              <span className="flex flex-wrap items-center gap-2">
                <span className="font-bold">{q.judul}</span>
                <span className="chip bg-aksenLembut text-aksen">Level {q.level}</span>
                <span className={`chip ${gaya}`}><Ikon size={13} aria-hidden="true" /> {label}</span>
              </span>
              <span className="mt-1 block text-sm text-redup">{q.tugas}</span>
            </span>
            <ChevronRight size={18} className="mt-1 shrink-0 text-redup" aria-hidden="true" />
          </button>
        </li>)
      })}
    </ol>
  </div>)
}

export default function Belajar({ layar, kelasId, bahasaId, topikId, kemajuan, onPindah, onPilihKelas, onPilihBahasa, onPilihTopik, onMulai, runner }) {
  const bahasaAktif = kurikulum.bahasa.find(b => b.id === bahasaId)
  const topikAktif = semuaTopik.find(t => t.id === topikId)

  if (layar === 'kelas') return <PilihKelas onPilihKelas={onPilihKelas} />
  if (layar === 'bahasa') return <PilihBahasa kelasId={kelasId} onPindah={onPindah} onPilihBahasa={onPilihBahasa} />
  if (layar === 'topik') return <PilihTopik bahasaId={bahasaId} kemajuan={kemajuan} onPindah={onPindah} onPilihTopik={onPilihTopik} />
  if (layar === 'materi' && topikAktif && bahasaAktif) return <Materi topik={topikAktif} bahasa={bahasaAktif} runner={runner} onKembali={() => onPindah('topik')} onLanjut={() => onPindah('daftar')} />
  if (layar === 'daftar' && topikAktif) return <DaftarSoal topik={topikAktif} bahasa={bahasaAktif} kemajuan={kemajuan} onPindah={onPindah} onMulai={onMulai} />
  return null
}
