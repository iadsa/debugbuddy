export function classifyError(kode, r, soal) {
  if (r.timeout) return { jenis: 'InfiniteLoop', miskonsepsi: 'while_tanpa_pembaruan' }
  const cpp = soal.bahasa === 'cpp'
  if (cpp ? /\bif\s*\(\s*[\w.[\]]+\s*=(?!=)/.test(kode) : /^\s*(if|elif|while)\s+[\w\[\]]+\s*=(?!=)/m.test(kode)) return { jenis: 'SyntaxError', miskonsepsi: 'assign_vs_banding' }
  if (r.error) {
    if (cpp) {
      const pesan = (r.error.match(/error: (.*)/) || [0, r.error])[1]
      const jenis = /was not declared|undeclared/.test(pesan) ? 'NameError' : /no match for 'operator|invalid operands|conversion from/.test(pesan) ? 'TypeError' : /expected|without a previous/.test(pesan) ? 'SyntaxError' : 'CompileError'
      return { jenis, miskonsepsi: { NameError: 'variabel_belum_dibuat', TypeError: 'input_teks', SyntaxError: 'struktur_blok' }[jenis] || soal.konsep }
    }
    const jenis = r.error.split(':')[0]
    const peta = { SyntaxError: 'struktur_blok', IndentationError: 'struktur_blok', NameError: 'variabel_belum_dibuat', TypeError: 'input_teks' }
    return { jenis, miskonsepsi: peta[jenis] || soal.konsep }
  }
  const offByOne = cpp ? /\bfor\s*\([^;]*;[^;]*<\s*\w+\s*;/.test(kode) : /range\(/.test(kode)
  return { jenis: 'Logika', miskonsepsi: offByOne ? 'batas_range' : soal.konsep }
}
