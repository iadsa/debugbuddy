// Allowlist ketat agar nama, email, user_id, profil_id, dan token sesi tidak pernah masuk ke Gemini.
export function susunPayloadGemini(data = {}) {
  const hasil = {
    kode: String(data.kode || '').slice(0, 2500),
    bahasa: data.bahasa === 'c' ? 'c' : 'python',
    keluaran: String(data.keluaran || '').slice(0, 1000),
    jenis: String(data.jenis || '').slice(0, 80),
    konsep: String(data.konsep || '').slice(0, 80),
    level: Number(data.level || 1),
  }
  if (data.pertanyaan) hasil.pertanyaan = String(data.pertanyaan).slice(0, 300)
  if (Array.isArray(data.riwayat)) {
    hasil.riwayat = data.riwayat.slice(-4).map(r => ({
      dari: r?.dari === 'siswa' ? 'siswa' : 'tutor',
      teks: String(r?.teks || '').slice(0, 300),
    }))
  }
  return hasil
}

export const bolehGuru = (peran, modeDemo = false) => modeDemo || peran === 'guru' || peran === 'dev'

export const bolehModeUji = (peran, modeDemo = false) => modeDemo || peran === 'dev'

export const idLogUji = profil => `uji-${String(profil || 'P1').replace(/[^a-zA-Z0-9_-]/g, '')}`

export const gabungKemajuan = (lokal = {}, server = []) => {
  const hasil = { ...lokal }
  for (const row of server) {
    if (!row?.soal_id || row.soal_id === '__adapt__') continue
    if (row.status === 'selesai' || hasil[row.soal_id] !== 'selesai') {
      hasil[row.soal_id] = row.status || 'belum'
    }
  }
  return hasil
}
