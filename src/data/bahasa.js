export const DAFTAR_BAHASA = ['C', 'Python']

export function gabungBahasa(daftar) {
  if (daftar.length <= 1) return daftar[0] ?? ''
  if (daftar.length === 2) return `${daftar[0]} dan ${daftar[1]}`
  return `${daftar.slice(0, -1).join(', ')}, dan ${daftar.at(-1)}`
}
