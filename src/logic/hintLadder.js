// Tingkat hanya naik bila ada percobaan salah baru sejak petunjuk terakhir (A1, A2).
export function nextHint({ level, gagal, gagalSaatHint }) {
  if (level === 0) return 1
  return gagal > gagalSaatHint ? Math.min(level + 1, 4) : level
}
export const mintaJawaban = t => /(jawaban|solusi|kode (yang )?(benar|jadi|lengkap)|kerjakan|buatkan|perbaikin?\s*(dong|kan))/i.test(t)
// Tolak keluaran AI yang tampak memuat kode perbaikan pada tingkat 1-3.
export const bocor = (teks, level) => level < 4 && (
  /```/.test(teks) ||
  /^\s*(for|while|if|elif|else|print|def)\b.*[:)]\s*$/m.test(teks) ||
  /^\s*\w+\s*=\s*\S+/m.test(teks) ||
  /^\s*\w+\s*(\+\+|--|\+=|-=|\*=|\/=|%=)/m.test(teks) ||
  /^\s*#\s*include\b/m.test(teks) ||
  /^\s*(int|float|void|char|double)\s+\w+\s*(\(|=|;)/m.test(teks) ||
  /^\s*(printf|scanf|return|switch|case|break|if|else|for|while)\b.*[;{}]\s*$/m.test(teks)
)
