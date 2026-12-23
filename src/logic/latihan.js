export function parseLokasiError(bahasa, hasil) {
  if (!hasil || hasil.lolos || hasil.timeout) return null
  if (bahasa === 'python') {
    const n = Number(hasil.baris)
    if (!Number.isInteger(n) || n < 1) return null
    return { baris: n, kolom: null, pesan: String(hasil.error || '').trim() }
  }
  const teks = String(hasil.error || '')
  if (!teks) return null
  const m = teks.match(/(?:^|\n)[^\n:]+:(\d+)(?::(\d+))?:\s*(?:fatal\s+)?error:\s*([^\n]+)/i)
    || teks.match(/(?:^|\n)[^\n:]+:(\d+)(?::(\d+))?:\s*([^\n]+)/)
  if (!m) return null
  return {
    baris: Number(m[1]),
    kolom: m[2] ? Number(m[2]) : null,
    pesan: m[3].trim(),
  }
}

export function nilaiTebakBaris(nomorBaris, barisSalah = []) {
  const n = Number(nomorBaris)
  const target = (Array.isArray(barisSalah) ? barisSalah : []).map(Number).filter(Number.isInteger)
  if (!Number.isInteger(n) || n < 1 || target.length === 0) {
    return { status: 'bukan', label: 'Bukan di sini', pesan: 'Coba periksa alur program dari atas ke bawah lagi.' }
  }
  if (target.includes(n)) {
    return { status: 'tepat', label: 'Tepat', pesan: 'Kamu menunjuk baris yang tepat untuk diperiksa lebih teliti.' }
  }
  const dekat = target.some(t => Math.abs(t - n) === 1)
  if (dekat) {
    return { status: 'dekat', label: 'Dekat', pesan: 'Hampir kena. Periksa baris tepat di atas atau di bawahnya.' }
  }
  return { status: 'bukan', label: 'Bukan di sini', pesan: 'Masalahnya tidak di baris ini. Coba lacak nilai variabel pada baris lain.' }
}

export function bandingkanKeluaran(keluaran = '', harapan = '') {
  const a = String(keluaran ?? '').replace(/\r\n/g, '\n').replace(/\n$/, '').split('\n')
  const b = String(harapan ?? '').replace(/\r\n/g, '\n').replace(/\n$/, '').split('\n')
  const panjang = Math.max(a.length, b.length)
  const hasil = []
  for (let i = 0; i < panjang; i++) {
    const aktual = i < a.length ? a[i] : null
    const target = i < b.length ? b[i] : null
    const sama = aktual === target
    let catatan = ''
    if (!sama && aktual !== null && target !== null && aktual.trim() === target.trim()) {
      catatan = 'beda spasi'
    } else if (!sama && (aktual === '' || target === '')) {
      catatan = 'baris kosong'
    } else if (!sama && (aktual === null || target === null)) {
      catatan = aktual === null ? 'baris kurang' : 'baris lebih'
    }
    hasil.push({ nomor: i + 1, aktual, target, sama, catatan })
  }
  return hasil
}

export function formatBarisSpasi(teks) {
  if (teks === null || teks === undefined) return '(tidak ada baris)'
  if (teks === '') return '(baris kosong)'
  return teks.replace(/ /g, '·').replace(/\t/g, '→')
}
