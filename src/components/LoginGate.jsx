import { useEffect, useRef, useState } from 'react'
import { LoaderCircle, ShieldCheck } from 'lucide-react'
import { GOOGLE_CLIENT_ID, masukGoogle, simpanProfilAkun } from '../api'
import kurikulum from '../data/kurikulum.json'

function muatSkripGsi() {
  if (window.google?.accounts?.id) return Promise.resolve()
  return new Promise((resolve, reject) => {
    const ada = document.querySelector('script[data-gsi]')
    if (ada) {
      ada.addEventListener('load', () => resolve(), { once: true })
      ada.addEventListener('error', () => reject(new Error('gagal')), { once: true })
      return
    }
    const s = document.createElement('script')
    s.src = 'https://accounts.google.com/gsi/client'
    s.async = true
    s.defer = true
    s.dataset.gsi = '1'
    s.onload = () => resolve()
    s.onerror = () => reject(new Error('gagal'))
    document.head.appendChild(s)
  })
}

export function LoginCard({ pesanSesi, onBerhasil, onBatal }) {
  const tombolRef = useRef(null)
  const [sibuk, setSibuk] = useState(false)
  const [galat, setGalat] = useState('')
  const [siap, setSiap] = useState(false)

  useEffect(() => {
    let aktif = true
    muatSkripGsi()
      .then(() => {
        if (!aktif || !tombolRef.current || !GOOGLE_CLIENT_ID) return
        window.google.accounts.id.initialize({
          client_id: GOOGLE_CLIENT_ID,
          callback: async resp => {
            setSibuk(true)
            setGalat('')
            const j = await masukGoogle(resp.credential)
            setSibuk(false)
            if (!j?.ok) {
              setGalat(j?.pesan || 'Gagal masuk dengan Google. Coba lagi.')
              return
            }
            onBerhasil(j.sesi_token, j.profil)
          },
        })
        tombolRef.current.innerHTML = ''
        window.google.accounts.id.renderButton(tombolRef.current, {
          theme: 'outline',
          size: 'large',
          shape: 'pill',
          text: 'signin_with',
          locale: 'id',
        })
        setSiap(true)
      })
      .catch(() => {
        if (aktif) setGalat('Layanan masuk Google tidak dapat dimuat. Periksa koneksi internetmu.')
      })
    return () => { aktif = false }
  }, [onBerhasil])

  return (
    <section className="kartu anim-naik mx-auto max-w-md p-6 sm:p-7" aria-labelledby="judul-masuk">
      <div className="flex items-center gap-2.5 text-aksen">
        <ShieldCheck size={22} aria-hidden="true" />
        <h2 id="judul-masuk" className="text-xl font-extrabold tracking-tight text-teks">Masuk ke DebugBuddy</h2>
      </div>
      {pesanSesi && (
        <p role="alert" className="mt-4 rounded-2xl border-l-4 border-kuningGaris bg-kuningLembut/70 p-3 text-sm">
          {pesanSesi} Draf kodemu tetap tersimpan.
        </p>
      )}
      <p className="mt-3 text-sm text-redup">
        Gunakan akun Google untuk menyimpan kemajuan belajarmu lintas perangkat. Akun guru dibuat oleh pengembang dan memakai tombol yang sama.
      </p>
      <div className="mt-5 flex min-h-11 flex-col items-center justify-center">
        {!siap && !galat && <p className="flex items-center gap-2 text-sm text-redup"><LoaderCircle size={16} className="animate-spin" aria-hidden="true" /> Memuat tombol Google...</p>}
        <div ref={tombolRef} className={sibuk ? 'pointer-events-none opacity-60' : ''} />
        {sibuk && <p className="mt-2 flex items-center gap-2 text-xs text-redup"><LoaderCircle size={14} className="animate-spin" aria-hidden="true" /> Memverifikasi akun...</p>}
      </div>
      {galat && <p role="alert" className="mt-4 rounded-2xl border border-bahaya/40 bg-bahayaLembut/70 p-3 text-sm text-bahaya">{galat}</p>}
      <div className="mt-5 space-y-1.5 border-t border-garis pt-4 text-xs text-redup">
        <p>Nama dan email hanya disimpan di data pengguna dan tidak pernah dikirim ke AI (Gemini).</p>
        <p>Siswa di bawah 18 tahun sebaiknya memakai akun sekolah atau atas izin sekolah.</p>
      </div>
      {onBatal && (
        <div className="mt-4">
          <button type="button" className="btn w-full" onClick={onBatal}>Kembali</button>
        </div>
      )}
    </section>
  )
}

export function PersetujuanCard({ profil, onSelesai }) {
  const kelasAktif = kurikulum.kelas.filter(k => k.aktif)
  const [kelas, setKelas] = useState(profil?.kelas || kelasAktif[0]?.nama || 'Kelas X')
  const [kodeKelas, setKodeKelas] = useState(profil?.kode_kelas || '')
  const [setuju, setSetuju] = useState(false)
  const [sibuk, setSibuk] = useState(false)
  const [galat, setGalat] = useState('')

  async function simpan(e) {
    e.preventDefault()
    if (!setuju) {
      setGalat('Centang persetujuan terlebih dahulu.')
      return
    }
    setSibuk(true)
    setGalat('')
    const j = await simpanProfilAkun({ kelas, kode_kelas: kodeKelas.trim() })
    setSibuk(false)
    if (!j?.ok) {
      setGalat(j?.pesan || 'Gagal menyimpan data kelas.')
      return
    }
    onSelesai(j.profil)
  }

  return (
    <form onSubmit={simpan} className="kartu anim-naik mx-auto max-w-md space-y-4 p-6 sm:p-7" aria-labelledby="judul-setuju">
      <div>
        <h2 id="judul-setuju" className="text-xl font-extrabold tracking-tight">Sebelum mulai belajar</h2>
        <p className="mt-1 text-sm text-redup">Hai, {profil?.nama || 'siswa'}. Lengkapi kelas dan baca catatan privasi singkat ini.</p>
      </div>

      <div>
        <label htmlFor="pilih-kelas-akun" className="mb-1.5 block text-sm font-semibold">Kelas</label>
        <select id="pilih-kelas-akun" className="pilih" value={kelas} onChange={e => setKelas(e.target.value)}>
          {kelasAktif.map(k => <option key={k.id} value={k.nama}>{k.nama} (Fase {k.fase})</option>)}
        </select>
      </div>

      <div>
        <label htmlFor="input-kode-kelas" className="mb-1.5 block text-sm font-semibold">Kode kelas <span className="font-normal text-redup">(dari guru, bila ada)</span></label>
        <input
          id="input-kode-kelas"
          type="text"
          className="pilih font-mono"
          placeholder="Mis. X-IPA-1"
          maxLength={40}
          value={kodeKelas}
          onChange={e => setKodeKelas(e.target.value)}
        />
      </div>

      <label className="flex cursor-pointer items-start gap-3 rounded-2xl border border-garis bg-latar p-3.5 text-sm">
        <input type="checkbox" className="mt-0.5 h-4 w-4 shrink-0 accent-[#1c5c3f]" checked={setuju} onChange={e => setSetuju(e.target.checked)} />
        <span>Saya paham data latihan saya dibaca oleh guru kelas, dan saya tidak akan menulis data pribadi di dalam kode.</span>
      </label>

      {galat && <p role="alert" className="rounded-2xl border border-bahaya/40 bg-bahayaLembut/70 p-3 text-sm text-bahaya">{galat}</p>}

      <button type="submit" className="btn btn-utama min-h-11 w-full" disabled={sibuk}>
        {sibuk ? <><LoaderCircle size={16} className="animate-spin" aria-hidden="true" /> Menyimpan...</> : 'Simpan dan mulai'}
      </button>
    </form>
  )
}
