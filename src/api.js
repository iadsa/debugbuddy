const URL_GAS = import.meta.env.VITE_GAS_URL
export const GOOGLE_CLIENT_ID = import.meta.env.VITE_GOOGLE_CLIENT_ID || ''
export const MODE_DEMO = !GOOGLE_CLIENT_ID

const KUNCI_SESI = 'db-sesi-token'
const KUNCI_PROFIL = 'db-profil-akun'
const KUNCI_DRAF = 'db-draf-kode'

let onSesiHabis = null
export const aturHandlerSesiHabis = fn => { onSesiHabis = fn }

export function bacaTokenSesi() {
  try { return sessionStorage.getItem(KUNCI_SESI) || '' } catch { return '' }
}

export function simpanSesi(token, profil) {
  try {
    if (token) sessionStorage.setItem(KUNCI_SESI, token)
    else sessionStorage.removeItem(KUNCI_SESI)
    if (profil) sessionStorage.setItem(KUNCI_PROFIL, JSON.stringify(profil))
    else sessionStorage.removeItem(KUNCI_PROFIL)
  } catch {}
}

export function bacaProfilSesi() {
  try { return JSON.parse(sessionStorage.getItem(KUNCI_PROFIL)) || null } catch { return null }
}

export function hapusSesi() {
  simpanSesi('', null)
}

export function bersihkanDataLokalKeluar() {
  try { sessionStorage.removeItem(KUNCI_DRAF) } catch {}
  try { localStorage.removeItem('db-log') } catch {}
}

export async function keluarAkun() {
  if (!MODE_DEMO && bacaTokenSesi()) {
    await call('keluar')
  }
  hapusSesi()
  bersihkanDataLokalKeluar()
}

export function simpanDraf(soalId, kode) {
  if (!soalId) return
  try {
    const semua = JSON.parse(sessionStorage.getItem(KUNCI_DRAF) || '{}')
    semua[soalId] = kode
    sessionStorage.setItem(KUNCI_DRAF, JSON.stringify(semua))
  } catch {}
}

export function bacaDraf(soalId) {
  if (!soalId) return null
  try {
    const semua = JSON.parse(sessionStorage.getItem(KUNCI_DRAF) || '{}')
    return typeof semua[soalId] === 'string' ? semua[soalId] : null
  } catch { return null }
}

export function hapusDraf(soalId) {
  if (!soalId) return
  try {
    const semua = JSON.parse(sessionStorage.getItem(KUNCI_DRAF) || '{}')
    delete semua[soalId]
    sessionStorage.setItem(KUNCI_DRAF, JSON.stringify(semua))
  } catch {}
}

export async function call(action, data = {}, { tanpaToken = false, kembalikanError = false } = {}) {
  if (!URL_GAS) return null
  const token = tanpaToken ? '' : bacaTokenSesi()
  const isi = token ? { action, sesi_token: token, ...data } : { action, ...data }
  try {
    const r = await fetch(URL_GAS, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain' },
      body: JSON.stringify(isi),
      signal: AbortSignal.timeout(25000),
    })
    const j = await r.json()
    if (!j.ok && j.kode === 'SESI_HABIS') {
      hapusSesi()
      onSesiHabis?.(j.pesan || 'Sesi berakhir, silakan masuk kembali.')
    }
    if (kembalikanError) return j
    return j.ok ? j : null
  } catch {
    return kembalikanError ? { ok: false, pesan: 'Gagal terhubung ke server.' } : null
  }
}

export const sesi = crypto.randomUUID().slice(0, 8)
export const bacaLog = () => { try { return JSON.parse(localStorage.getItem('db-log')) || [] } catch { return [] } }

export function catat(sheet, baris) {
  const row = { timestamp: new Date().toISOString(), session_id: sesi, ...baris }
  try { localStorage.setItem('db-log', JSON.stringify([...bacaLog(), { sheet, ...row }])) } catch {}
  if (!MODE_DEMO && bacaTokenSesi()) call('log', { sheet, row })
}

export const masukGoogle = idToken => call('masuk', { id_token: idToken }, { tanpaToken: true, kembalikanError: true })
export const simpanProfilAkun = data => call('profil', { simpan: true, ...data }, { kembalikanError: true })
export const bacaKemajuanServer = () => call('kemajuan_baca')
export const simpanKemajuanServer = data => call('kemajuan_simpan', data)
export const ambilStatsServer = filter => call('stats', { filter }, { kembalikanError: true })
export const ambilDaftarSiswa = filter => call('daftar_siswa', { filter }, { kembalikanError: true })
export const eksporServer = (jenis, filter, pemisah = ';') => call('ekspor', { jenis, filter, pemisah }, { kembalikanError: true })
export const tanyaAiGuru = (pertanyaan, riwayat = [], filter = {}, konteksTopik = null) =>
  call('chat_guru', { pertanyaan, riwayat, filter, konteks_topik: konteksTopik }, { kembalikanError: true })
