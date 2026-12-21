export function classifyError(kode, r, soal) {
  if (r.timeout) return { jenis: 'InfiniteLoop', miskonsepsi: 'while_tanpa_pembaruan' }
  if (/^\s*(if|elif|while)\s+[\w\[\]]+\s*=(?!=)/m.test(kode)) return { jenis: 'SyntaxError', miskonsepsi: 'assign_vs_banding' }
  if (r.error) {
    const jenis = r.error.split(':')[0]
    const peta = { SyntaxError: 'struktur_blok', IndentationError: 'struktur_blok', NameError: 'variabel_belum_dibuat', TypeError: 'input_teks' }
    return { jenis, miskonsepsi: peta[jenis] || soal.konsep }
  }
  return { jenis: 'Logika', miskonsepsi: /range\(/.test(kode) ? 'batas_range' : soal.konsep }
}
