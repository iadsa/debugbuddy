import kurikulum from './kurikulum.json' with { type: 'json' }

export const DAFTAR_BAHASA = kurikulum.bahasa.map(b => b.nama)

export function gabungBahasa(daftar) {
  if (daftar.length <= 1) return daftar[0] ?? ''
  if (daftar.length === 2) return `${daftar[0]} dan ${daftar[1]}`
  return `${daftar.slice(0, -1).join(', ')}, dan ${daftar.at(-1)}`
}
