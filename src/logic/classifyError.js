export function classifyError(kode, r, soal) {
  if (r.timeout) return { jenis: 'InfiniteLoop', miskonsepsi: 'while_tanpa_pembaruan' }
  if (!r.runtime && /Gagal menghubungi server kompilasi|butuh internet/i.test(String(r.error || ''))) {
    return { jenis: 'Jaringan', miskonsepsi: null, sistem: true }
  }
  const c = soal.bahasa === 'c'
  if (c && r.runtime) {
    const pesan = String(r.error || '')
    if (/division by zero|Floating point exception|SIGFPE/i.test(pesan)) {
      return { jenis: 'ZeroDivisionError', miskonsepsi: soal.konsep }
    }
    return { jenis: 'RuntimeError', miskonsepsi: soal.konsep }
  }
  if (c ? /\bif\s*\(\s*[\w.[\]]+\s*=(?!=)/.test(kode) : /^\s*(if|elif|while)\s+[\w\[\]]+\s*=(?!=)/m.test(kode)) return { jenis: 'SyntaxError', miskonsepsi: 'assign_vs_banding' }
  if (r.error) {
    if (c) {
      const pesan = r.error
      if (/undeclared/.test(pesan)) return { jenis: 'NameError', miskonsepsi: 'variabel_belum_dibuat' }
      if (/implicit declaration/.test(pesan)) return { jenis: 'NameError', miskonsepsi: /implicit declaration of function ['`]?(printf|scanf)/.test(pesan) ? 'include_stdio' : 'prototipe_fungsi' }
      if (/missing terminating|unterminated/.test(pesan)) return { jenis: 'SyntaxError', miskonsepsi: 'kutip_teks' }
      if (/#include expects/.test(pesan)) return { jenis: 'SyntaxError', miskonsepsi: 'include_stdio' }
      if (/format .* expects/.test(pesan)) return { jenis: 'TypeError', miskonsepsi: 'printf_format' }
      if (/void value not ignored/.test(pesan)) return { jenis: 'TypeError', miskonsepsi: 'void_fungsi' }
      if (/too few arguments|too many arguments|incompatible type for argument/.test(pesan)) return { jenis: 'TypeError', miskonsepsi: 'parameter_fungsi' }
      if (/conflicting types/.test(pesan)) return { jenis: 'TypeError', miskonsepsi: 'prototipe_fungsi' }
      if (/expected ';'/.test(pesan)) return { jenis: 'SyntaxError', miskonsepsi: 'titik_koma' }
      if (/expected|stray/.test(pesan)) return { jenis: 'SyntaxError', miskonsepsi: 'struktur_blok' }
      return { jenis: 'CompileError', miskonsepsi: soal.konsep }
    }
    const jenis = r.error.split(':')[0]
    const peta = { SyntaxError: 'struktur_blok', IndentationError: 'struktur_blok', NameError: 'variabel_belum_dibuat', TypeError: 'input_teks' }
    return { jenis, miskonsepsi: peta[jenis] || soal.konsep }
  }
  const offByOne = c ? /\bfor\s*\([^;]*;[^;]*<\s*\w+\s*;/.test(kode) : /range\(/.test(kode)
  return { jenis: 'Logika', miskonsepsi: offByOne ? (c ? 'batas_for' : 'batas_range') : soal.konsep }
}
