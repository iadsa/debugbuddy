import { useRef, useState } from 'react'
import { LoaderCircle, SendHorizontal, ShieldCheck, Sparkles } from 'lucide-react'
import { tanyaAiGuru } from '../api'

export default function AsistenGuru({ modeDemo, filter, konteksTopik = null, idPanel = 'panel-ai-guru' }) {
  const [pesan, setPesan] = useState([
    {
      dari: 'asisten',
      teks: 'Halo! Pilih topik di sebelah kiri, lalu tanyakan ide penjelasan, contoh tracing di papan tulis, atau analisis error kelas.',
    },
  ])
  const [teks, setTeks] = useState('')
  const [sibuk, setSibuk] = useState(false)
  const [galat, setGalat] = useState('')
  const akhirRef = useRef(null)

  const saran = konteksTopik
    ? [
        `Ringkas topik "${konteksTopik.judul}" jadi 4 poin untuk slide kelas.`,
        `Buatkan 1 contoh penelusuran (tracing) sederhana untuk "${konteksTopik.judul}" di papan tulis.`,
        `Berikan analogi sehari-hari yang mudah dipahami siswa kelas X untuk "${konteksTopik.judul}".`,
        `Kaitkan kesalahan terbanyak kelas saya dengan topik "${konteksTopik.judul}".`,
      ]
    : [
        'Konsep apa yang paling perlu dibahas ulang berdasarkan data kelas?',
        'Buatkan contoh analogi sederhana untuk menjelaskan kesalahan terbanyak.',
        'Susun aktivitas 10 menit di awal kelas untuk latihan penelusuran (tracing).',
        'Bagaimana cara menjelaskan perbedaan if-else di C dan Python?',
      ]

  const payloadKonteks = konteksTopik
    ? {
        id: konteksTopik.id,
        judul: konteksTopik.judul,
        bahasa: konteksTopik.bahasa,
        rujukan: konteksTopik.rujukan,
        tujuan: konteksTopik.materi?.tujuan || [],
        salahUmum: konteksTopik.materi?.salahUmum || [],
      }
    : null

  async function kirim(isi) {
    const pertanyaan = String(isi ?? teks).trim()
    if (!pertanyaan || sibuk) return
    if (modeDemo) {
      setGalat('Mode demo aktif: hubungkan Google Client ID dan Apps Script agar Asisten AI Guru dapat memanggil Gemini.')
      return
    }
    setGalat('')
    setTeks('')
    const riwayatKirim = pesan.slice(-4)
    setPesan(prev => [...prev, { dari: 'guru', teks: pertanyaan }])
    setSibuk(true)
    const j = await tanyaAiGuru(pertanyaan, riwayatKirim, filter, payloadKonteks)
    setSibuk(false)
    if (!j?.ok || !j.teks) {
      setGalat(j?.pesan || 'Gagal mendapat jawaban dari AI. Coba lagi sebentar.')
      return
    }
    setPesan(prev => [...prev, { dari: 'asisten', teks: j.teks }])
    setTimeout(() => akhirRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' }), 50)
  }

  return (
    <section
      id={idPanel}
      aria-label="Asisten AI Guru"
      className="kartu flex flex-col p-4 sm:p-5 lg:sticky lg:top-20"
    >
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div>
          <h2 className="flex items-center gap-2 text-base font-extrabold tracking-tight">
            <Sparkles size={18} className="text-aksen" aria-hidden="true" />
            Asisten AI Guru
          </h2>
          <p className="mt-0.5 text-xs text-redup">Tersambung dengan topik dan ringkasan kelas anonim.</p>
        </div>
        <span className="chip bg-aksenLembut text-aksen">
          <ShieldCheck size={13} aria-hidden="true" /> Anonim
        </span>
      </div>

      {konteksTopik && (
        <div className="mt-3 rounded-2xl border-l-4 border-l-aksen bg-aksenLembut/45 px-3 py-2 text-xs">
          <p className="font-bold text-teks">Konteks aktif: {konteksTopik.judul}</p>
          <p className="mt-0.5 text-redup">{konteksTopik.rujukan}</p>
        </div>
      )}

      <div className="mt-3 flex flex-wrap gap-1.5">
        {saran.map((s, idx) => (
          <button
            key={`${konteksTopik?.id || 'umum'}-${idx}`}
            type="button"
            disabled={sibuk}
            onClick={() => kirim(s)}
            className="rounded-full border border-garis bg-latar px-3 py-1 text-left text-[11px] font-medium transition hover:border-aksen hover:text-aksen disabled:opacity-50"
          >
            {idx === 0 && konteksTopik ? 'Ringkas untuk slide' :
             idx === 1 && konteksTopik ? 'Contoh tracing papan tulis' :
             idx === 2 && konteksTopik ? 'Analogi kelas X' :
             idx === 3 && konteksTopik ? 'Kaitkan dgn error kelas' : s}
          </button>
        ))}
      </div>

      <div className="mt-3 h-72 space-y-2.5 overflow-y-auto rounded-2xl border border-garis bg-latar p-3 lg:h-[22rem]" aria-live="polite">
        {pesan.map((m, i) => (
          <div key={i} className={`flex ${m.dari === 'guru' ? 'justify-end' : 'justify-start'}`}>
            <div
              className={`anim-chat max-w-[90%] rounded-2xl px-3 py-2 text-sm leading-relaxed whitespace-pre-wrap ${
                m.dari === 'guru'
                  ? 'bg-aksen text-aksenTeks'
                  : 'border border-garis bg-kartu text-teks'
              }`}
            >
              {m.teks}
            </div>
          </div>
        ))}
        {sibuk && (
          <div className="flex items-center gap-2 text-xs text-redup">
            <LoaderCircle size={14} className="animate-spin" aria-hidden="true" /> Menyiapkan jawaban...
          </div>
        )}
        <div ref={akhirRef} />
      </div>

      {galat && (
        <p role="alert" className="mt-2.5 rounded-2xl border border-bahaya/40 bg-bahayaLembut px-3 py-2 text-xs text-bahaya">
          {galat}
        </p>
      )}

      <form
        onSubmit={e => { e.preventDefault(); kirim() }}
        className="mt-3 flex items-center gap-2"
      >
        <label htmlFor="input-ai-guru" className="sr-only">Tulis pertanyaan untuk asisten guru</label>
        <input
          id="input-ai-guru"
          type="text"
          maxLength={500}
          className="pilih flex-1 text-xs"
          placeholder={konteksTopik ? `Tanya soal ${konteksTopik.judul}...` : 'Tulis pertanyaan...'}
          value={teks}
          onChange={e => setTeks(e.target.value)}
          disabled={sibuk}
        />
        <button type="submit" className="btn btn-utama min-h-10 shrink-0 px-3.5 text-xs" disabled={sibuk || !teks.trim()}>
          <SendHorizontal size={15} aria-hidden="true" /> Kirim
        </button>
      </form>

      <p className="mt-2 text-[11px] text-redup">
        Nama, email, dan ID siswa tidak pernah dikirim ke Gemini.
      </p>
    </section>
  )
}
