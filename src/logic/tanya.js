import { mintaJawaban, bocor } from './hintLadder.js'

export const BATAS_TANYA = 300
export const rapikanTanya = t => String(t ?? '').trim().slice(0, BATAS_TANYA)

// Menentukan apakah pertanyaan ditolak, perlu dijalankan dulu, atau dikirim ke AI. Level petunjuk tidak dinaikkan.
export function rencanaTanya(pertanyaan, hasil, level) {
  const teks = rapikanTanya(pertanyaan)
  if (!teks) return null
  if (mintaJawaban(teks)) return { jenis: 'tolak', teks }
  if (!hasil) return { jenis: 'jalankan', teks }
  return { jenis: 'ai', teks, level: Math.min(Math.max(level || 0, 1), 3) }
}

export function balasanTutor(j, level) {
  if (!j?.teks) return { gagal: true, teks: 'Maaf, tutor AI gagal dihubungi. Periksa koneksi internetmu, lalu coba kirim lagi.' }
  if (bocor(j.teks, level)) return { gagal: true, teks: 'Maaf, jawaban AI memuat kode perbaikan sehingga tidak ditampilkan. Coba tanyakan cara menelusuri kesalahannya.' }
  return { gagal: false, teks: j.teks }
}
