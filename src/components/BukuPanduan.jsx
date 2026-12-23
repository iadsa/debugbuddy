import { useEffect, useRef } from 'react'
import { X } from 'lucide-react'
import Gita from './Gita'

const langkah = [
  ['Pilih kelas dan topik', 'Di tab Latihan, pilih kelas X, bahasa C atau Python, lalu topik yang ingin dipelajari.'],
  ['Baca materi', 'Pelajari tujuan, contoh kode yang bisa dicoba, dan kesalahan umum. Tekan Lewati materi bila sudah paham.'],
  ['Jalankan kode', 'Pilih soal, tekan Jalankan, lalu bandingkan Keluaran dengan Diharapkan dan baca pesan error bila ada.'],
  ['Minta petunjuk dan perbaiki', 'Bingung? Tekan Minta petunjuk. Adsa memberi petunjuk bertahap. Perbaiki kode sampai muncul Lolos, lalu tekan Berikutnya.'],
]

export default function BukuPanduan({ buka, onTutup }) {
  const ref = useRef(null)
  useEffect(() => {
    const d = ref.current
    if (!d) return
    if (buka && !d.open) d.showModal()
    if (!buka && d.open) d.close()
  }, [buka])
  return (<dialog ref={ref} onClose={onTutup} onClick={e => { if (e.target === ref.current) onTutup() }} aria-labelledby="judul-buku-panduan" className="buku-panduan m-auto w-[min(92vw,42rem)] rounded-3xl border border-garis bg-kartu p-0 text-teks">
    <div className="flex max-h-[86svh] flex-col">
      <div className="flex items-center gap-3 border-b border-garis p-4 sm:p-5">
        <Gita ekspresi="menyapa" ukuran={58} className="shrink-0" />
        <div className="min-w-0 flex-1">
          <p className="text-[11px] font-bold tracking-wide text-aksen uppercase">Panduan siswa</p>
          <h2 id="judul-buku-panduan" className="text-lg leading-tight font-extrabold">Buku panduan DebugBuddy</h2>
        </div>
        <button type="button" className="btn-ikon shrink-0" aria-label="Tutup buku panduan" onClick={onTutup}><X size={18} aria-hidden="true" /></button>
      </div>

      <div className="overflow-y-auto p-4 sm:p-5">
        <ol className="grid gap-2.5 sm:grid-cols-2">
          {langkah.map(([judul, isi], i) => <li key={judul} className="flex gap-2.5 rounded-2xl border border-garis bg-latar p-3">
            <span className={`grid h-6 w-6 shrink-0 place-items-center rounded-full font-mono text-xs font-bold ${i % 2 ? 'bg-kuning text-kuningTeks' : 'bg-aksen text-aksenTeks'}`}>{i + 1}</span>
            <div>
              <p className="text-sm font-bold">{judul}</p>
              <p className="mt-0.5 text-sm leading-relaxed text-redup">{isi}</p>
            </div>
          </li>)}
        </ol>

        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          <div className="rounded-2xl border border-garis bg-latar p-3.5 text-sm">
            <p className="font-bold">Tanya Adsa</p>
            <p className="mt-1 leading-relaxed text-redup">Setelah kode dijalankan, tulis pertanyaan di kolom <b>Tulis pertanyaanmu</b> (maks. 300 karakter). Pertanyaan yang meminta jawaban jadi akan ditolak.</p>
          </div>
          <div className="rounded-2xl border border-garis bg-latar p-3.5 text-sm">
            <p className="font-bold">Tombol lain</p>
            <p className="mt-1 leading-relaxed text-redup"><b>Kuis</b> untuk menguji pemahaman, <b>Guru</b> untuk rekap aktivitas dan unduh CSV, ikon bulan/matahari untuk tema, dan ikon speaker untuk mengatur volume musik serta efek suara.</p>
          </div>
        </div>

        <p className="mt-4 rounded-2xl border-l-4 border-kuningGaris bg-kuningLembut/70 p-3.5 text-sm">
          <b>Catatan:</b> Adsa adalah tutor AI dan bisa keliru. Cocokkan selalu dengan keluaran program. Jangan menulis data pribadi di kolom pertanyaan.
        </p>
      </div>
    </div>
  </dialog>)
}
