// Efek suara memakai berkas di public/audio/sfx; sintesis Web Audio menjadi cadangan.
export const KUNCI_BUNYI = 'db-audio'
export const BUNYI_BAWAAN = { utama: 80, musik: 25, efek: 80, musikBisu: false, efekBisu: false }

const BERKAS_SFX = new Set(['klik', 'benar', 'salah', 'petunjuk', 'naik', 'baris'])
let pref = { ...BUNYI_BAWAAN }
let interaksi = false
let pendengarTerpasang = false
let bgm = null
let musikGagal = false
const cacheSfx = {}
const sfxGagal = {}
let ctx

const jepit = n => Math.max(0, Math.min(100, Math.round(Number(n) || 0)))

export function rapikanPreferensi(x = {}) {
  const p = { ...BUNYI_BAWAAN, ...(x || {}) }
  return {
    utama: jepit(p.utama),
    musik: jepit(p.musik),
    efek: jepit(p.efek),
    musikBisu: Boolean(p.musikBisu),
    efekBisu: Boolean(p.efekBisu),
  }
}

export function volumeAkhir(p, jalur) {
  const r = rapikanPreferensi(p)
  if (r.utama <= 0) return 0
  if (jalur === 'musik') return r.musikBisu ? 0 : (r.utama * r.musik) / 10000
  return r.efekBisu ? 0 : (r.utama * r.efek) / 10000
}

export function bacaPreferensi() {
  try {
    const mentah = JSON.parse(localStorage.getItem(KUNCI_BUNYI) || 'null')
    if (mentah) return rapikanPreferensi(mentah)
    if (localStorage.getItem('db-bunyi') === 'mati') return rapikanPreferensi({ ...BUNYI_BAWAAN, musikBisu: true, efekBisu: true })
  } catch { /* localStorage tidak tersedia */ }
  return { ...BUNYI_BAWAAN }
}

export function terapkanPreferensi(p) {
  pref = rapikanPreferensi(p)
  try { localStorage.setItem(KUNCI_BUNYI, JSON.stringify(pref)) } catch { /* kuota penuh */ }
  sinkronMusik()
  return pref
}

function elemenBgm() {
  if (bgm || musikGagal || typeof Audio === 'undefined') return bgm
  bgm = new Audio('/audio/bgm.mp3')
  bgm.loop = true
  bgm.preload = 'none'
  bgm.addEventListener('error', () => { musikGagal = true; bgm = null })
  return bgm
}

function sinkronMusik() {
  if (typeof document === 'undefined') return
  const v = volumeAkhir(pref, 'musik')
  const boleh = interaksi && v > 0 && document.visibilityState !== 'hidden'
  if (!boleh) {
    if (bgm && !bgm.paused) bgm.pause()
    return
  }
  const el = elemenBgm()
  if (!el) return
  el.volume = v
  if (el.paused) el.play().catch(() => { /* menunggu interaksi berikutnya */ })
}

// Dipanggil sekali dari App: BGM baru mulai setelah interaksi pertama dan berhenti saat tab tidak aktif.
export function pasangAudio() {
  if (typeof document === 'undefined' || pendengarTerpasang) return
  pendengarTerpasang = true
  const mulai = () => { interaksi = true; sinkronMusik() }
  document.addEventListener('pointerdown', mulai, { passive: true })
  document.addEventListener('keydown', mulai)
  document.addEventListener('visibilitychange', sinkronMusik)
  sinkronMusik()
}

function nada(c, freq, mulai, durasi, tipe = 'sine', vol = 0.05) {
  const o = c.createOscillator(), g = c.createGain()
  o.type = tipe
  o.frequency.value = freq
  g.gain.setValueAtTime(0.0001, mulai)
  g.gain.exponentialRampToValueAtTime(Math.max(0.0002, vol), mulai + 0.015)
  g.gain.exponentialRampToValueAtTime(0.0001, mulai + durasi)
  o.connect(g).connect(c.destination)
  o.start(mulai)
  o.stop(mulai + durasi + 0.02)
}

function mainkanSintesis(jenis, faktor = 1) {
  const AC = typeof window !== 'undefined' && (window.AudioContext || window.webkitAudioContext)
  if (!AC) return
  try {
    ctx ||= new AC()
    if (ctx.state === 'suspended') ctx.resume()
    const t = ctx.currentTime
    const f = Math.max(0.01, faktor)
    if (jenis === 'benar') { nada(ctx, 523.25, t, 0.12, 'sine', 0.05 * f); nada(ctx, 659.25, t + 0.1, 0.12, 'sine', 0.05 * f); nada(ctx, 783.99, t + 0.2, 0.22, 'sine', 0.05 * f) }
    else if (jenis === 'salah') { nada(ctx, 196, t, 0.16, 'triangle', 0.06 * f); nada(ctx, 155.56, t + 0.13, 0.24, 'triangle', 0.06 * f) }
    else if (jenis === 'petunjuk') { nada(ctx, 440, t, 0.1, 'sine', 0.05 * f); nada(ctx, 587.33, t + 0.09, 0.16, 'sine', 0.05 * f) }
    else if (jenis === 'naik') { nada(ctx, 523.25, t, 0.1, 'sine', 0.05 * f); nada(ctx, 659.25, t + 0.09, 0.1, 'sine', 0.05 * f); nada(ctx, 783.99, t + 0.18, 0.1, 'sine', 0.05 * f); nada(ctx, 1046.5, t + 0.27, 0.22, 'sine', 0.05 * f) }
    else if (jenis === 'baris') { nada(ctx, 880, t, 0.05, 'square', 0.025 * f) }
    else { nada(ctx, 660, t, 0.05, 'square', 0.02 * f) }
  } catch { /* audio tidak tersedia */ }
}

export function mainkan(jenis) {
  const p = rapikanPreferensi(pref)
  const v = volumeAkhir(p, 'efek')
  if (v <= 0) return
  if (typeof Audio === 'undefined' || !BERKAS_SFX.has(jenis) || sfxGagal[jenis]) {
    mainkanSintesis(jenis, v)
    return
  }
  let el = cacheSfx[jenis]
  if (!el) {
    el = new Audio(`/audio/sfx/${jenis}.ogg`)
    el.preload = 'auto'
    el.addEventListener('error', () => { sfxGagal[jenis] = true })
    cacheSfx[jenis] = el
  }
  el.volume = Math.min(1, v)
  try { el.currentTime = 0 } catch { /* belum siap */ }
  const janji = el.play()
  if (janji?.catch) janji.catch(() => {
    if (el.error) { sfxGagal[jenis] = true; mainkanSintesis(jenis, v) }
  })
}
