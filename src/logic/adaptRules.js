export const awal = { level: 1, streakMis: null, nMis: 0, streakMandiri: 0 }
export function salah(s, mis) {
  const n = s.streakMis === mis ? s.nMis + 1 : 1
  const a3 = n >= 3
  return { state: { ...s, streakMandiri: 0, streakMis: mis, nMis: a3 ? 0 : n, level: a3 ? Math.max(1, s.level - 1) : s.level }, materi: a3 ? mis : null }
}
export function benar(s, hint) {
  const n = hint <= 1 ? s.streakMandiri + 1 : 0
  const a4 = n >= 3
  return { state: { ...s, streakMis: null, nMis: 0, streakMandiri: a4 ? 0 : n, level: a4 ? Math.min(3, s.level + 1) : s.level }, naik: a4 && s.level < 3 }
}
export function remedial(jawaban) {
  const k = {}
  for (const j of jawaban) { k[j.konsep] ??= [0, 0]; k[j.konsep][0] += j.benar ? 1 : 0; k[j.konsep][1]++ }
  return Object.keys(k).filter(x => k[x][0] / k[x][1] < 0.6)
}
