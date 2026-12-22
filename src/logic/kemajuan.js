export const KUNCI_KEMAJUAN = 'db-kemajuan-v1'

export const statusSoal = (kemajuan, id) => kemajuan[id] || 'belum'

export const jumlahSelesai = (kemajuan, topik) => topik.soal.filter(s => kemajuan[s.id] === 'selesai').length

export function bacaKemajuan() {
  try { return JSON.parse(localStorage.getItem(KUNCI_KEMAJUAN)) || {} } catch { return {} }
}

export function simpanKemajuan(kemajuan) {
  try { localStorage.setItem(KUNCI_KEMAJUAN, JSON.stringify(kemajuan)) } catch {}
}
