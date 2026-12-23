const LABEL_HASIL = {
  benar: 'Benar',
  salah: 'Salah',
  petunjuk: 'Petunjuk',
  tanya: 'Tanya',
  tebak_baris: 'Tebak baris',
}

export function lindungiRumus(nilai) {
  const teks = String(nilai ?? '')
  return /^[=+\-@\t\r]/.test(teks) ? `'${teks}` : teks
}

export function selCsv(nilai, pemisah = ';') {
  const aman = lindungiRumus(nilai).replaceAll('"', '""')
  if (aman.includes('"') || aman.includes(pemisah) || aman.includes('\n') || aman.includes('\r')) {
    return `"${aman}"`
  }
  return aman
}

export function formatWaktuLokal(iso) {
  if (!iso) return ''
  const d = new Date(iso)
  if (Number.isNaN(d.getTime())) return String(iso)
  const p = n => String(n).padStart(2, '0')
  return `${p(d.getDate())}/${p(d.getMonth() + 1)}/${d.getFullYear()} ${p(d.getHours())}:${p(d.getMinutes())}`
}

export function labelYaTidak(v) {
  return v === true || v === 'true' || v === 'Ya' || v === 1 ? 'Ya' : 'Tidak'
}

export function labelHasil(h) {
  return LABEL_HASIL[String(h || '').toLowerCase()] || String(h || '')
}

export function topikDariSoal(soalId) {
  const m = String(soalId || '').match(/^([a-z]+\d+)/i)
  return m ? m[1].toUpperCase() : ''
}

export function saringBaris(rows, filter = {}) {
  const { kelas = '', topik = '', dari = '', sampai = '' } = filter
  const tsDari = dari ? new Date(`${dari}T00:00:00`).getTime() : null
  const tsSampai = sampai ? new Date(`${sampai}T23:59:59.999`).getTime() : null
  return rows.filter(r => {
    if (kelas && String(r.kelas || r.kode_kelas || '') !== kelas) return false
    if (topik) {
      const t = String(r.topik || topikDariSoal(r.soal_id)).toLowerCase()
      if (t !== topik.toLowerCase()) return false
    }
    if (tsDari || tsSampai) {
      const ts = new Date(r.timestamp).getTime()
      if (Number.isNaN(ts)) return false
      if (tsDari && ts < tsDari) return false
      if (tsSampai && ts > tsSampai) return false
    }
    return true
  })
}

export function ringkasSiswa(interaksi = [], daftarSiswa = []) {
  const peta = new Map()
  for (const s of daftarSiswa) {
    const id = s.user_id || s.profil_id || s.nama
    peta.set(id, {
      user_id: id,
      nama: s.nama || id,
      kelas: s.kelas || s.kode_kelas || '-',
      selesaiSet: new Set(),
      totalPetunjuk: 0,
      jmlPetunjuk: 0,
      totalPercobaan: 0,
      salahKonsep: {},
    })
  }
  for (const r of interaksi) {
    const id = r.user_id || r.profil_id || 'anonim'
    if (!peta.has(id)) {
      peta.set(id, {
        user_id: id,
        nama: r.nama || id,
        kelas: r.kelas || r.kode_kelas || '-',
        selesaiSet: new Set(),
        totalPetunjuk: 0,
        jmlPetunjuk: 0,
        totalPercobaan: 0,
        salahKonsep: {},
      })
    }
    const item = peta.get(id)
    if (r.nama && item.nama === id) item.nama = r.nama
    if (r.kelas && item.kelas === '-') item.kelas = r.kelas
    item.totalPercobaan += Number(r.jumlah_percobaan || 0) || (r.hasil === 'salah' || r.hasil === 'benar' ? 1 : 0)
    if (r.hasil === 'benar' && r.soal_id) item.selesaiSet.add(r.soal_id)
    if (r.hasil === 'petunjuk') {
      item.totalPetunjuk += Number(r.level_petunjuk || 0)
      item.jmlPetunjuk += 1
    }
    if (r.hasil === 'salah' && r.konsep) {
      item.salahKonsep[r.konsep] = (item.salahKonsep[r.konsep] || 0) + 1
    }
  }
  return [...peta.values()].map(item => {
    const konsepUrut = Object.entries(item.salahKonsep).sort((a, b) => b[1] - a[1])
    return {
      user_id: item.user_id,
      nama: item.nama,
      kelas: item.kelas,
      soal_selesai: item.selesaiSet.size,
      rata_petunjuk: item.jmlPetunjuk ? Number((item.totalPetunjuk / item.jmlPetunjuk).toFixed(2)) : 0,
      konsep_tersulit: konsepUrut[0]?.[0] || '-',
      total_percobaan: item.totalPercobaan,
    }
  }).sort((a, b) => a.nama.localeCompare(b.nama, 'id'))
}

function susunCsv(header, baris, pemisah = ';') {
  const sep = pemisah === ',' ? ',' : ';'
  const semua = [header, ...baris]
  return '\uFEFF' + semua.map(r => r.map(v => selCsv(v, sep)).join(sep)).join('\r\n')
}

export function buatCsvInteraksi(rows, pemisah = ';') {
  const header = ['Waktu', 'Nama', 'Kelas', 'Soal', 'Topik', 'Jenis error', 'Konsep', 'Level petunjuk', 'Percobaan', 'Hasil']
  const baris = rows.map(r => [
    formatWaktuLokal(r.timestamp),
    r.nama || r.user_id || r.profil_id || '',
    r.kelas || r.kode_kelas || '',
    r.soal_id || '',
    r.topik || topikDariSoal(r.soal_id),
    r.jenis_error || '',
    r.konsep || '',
    r.level_petunjuk ?? '',
    r.jumlah_percobaan ?? '',
    labelHasil(r.hasil),
  ])
  return susunCsv(header, baris, pemisah)
}

export function buatCsvKuis(rows, pemisah = ';') {
  const header = ['Waktu', 'Nama', 'Kelas', 'Soal', 'Jawaban', 'Benar', 'Miskonsepsi']
  const baris = rows.map(r => [
    formatWaktuLokal(r.timestamp),
    r.nama || r.user_id || r.profil_id || '',
    r.kelas || r.kode_kelas || '',
    r.soal_id || '',
    r.jawaban || '',
    labelYaTidak(r.benar),
    r.miskonsepsi_terpetakan || '',
  ])
  return susunCsv(header, baris, pemisah)
}

export function buatCsvRingkasan(ringkasan, pemisah = ';') {
  const header = ['Nama', 'Kelas', 'Soal selesai', 'Rata-rata petunjuk', 'Konsep tersulit', 'Total percobaan']
  const baris = ringkasan.map(s => [
    s.nama || '',
    s.kelas || '',
    s.soal_selesai ?? 0,
    s.rata_petunjuk ?? 0,
    s.konsep_tersulit || '-',
    s.total_percobaan ?? 0,
  ])
  return susunCsv(header, baris, pemisah)
}
