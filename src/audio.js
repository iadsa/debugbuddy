// Efek suara disintesis Web Audio API, tanpa berkas audio.
let ctx
function nada(c, freq, mulai, durasi, tipe = 'sine', vol = 0.05) {
  const o = c.createOscillator(), g = c.createGain()
  o.type = tipe
  o.frequency.value = freq
  g.gain.setValueAtTime(0.0001, mulai)
  g.gain.exponentialRampToValueAtTime(vol, mulai + 0.015)
  g.gain.exponentialRampToValueAtTime(0.0001, mulai + durasi)
  o.connect(g).connect(c.destination)
  o.start(mulai)
  o.stop(mulai + durasi + 0.02)
}
export function mainkan(jenis) {
  const AC = typeof window !== 'undefined' && (window.AudioContext || window.webkitAudioContext)
  if (!AC) return
  try {
    ctx ||= new AC()
    if (ctx.state === 'suspended') ctx.resume()
    const t = ctx.currentTime
    if (jenis === 'benar') { nada(ctx, 523.25, t, 0.12); nada(ctx, 659.25, t + 0.1, 0.12); nada(ctx, 783.99, t + 0.2, 0.22) }
    else if (jenis === 'salah') { nada(ctx, 196, t, 0.16, 'triangle', 0.06); nada(ctx, 155.56, t + 0.13, 0.24, 'triangle', 0.06) }
    else if (jenis === 'petunjuk') { nada(ctx, 440, t, 0.1); nada(ctx, 587.33, t + 0.09, 0.16) }
    else { nada(ctx, 660, t, 0.05, 'square', 0.02) }
  } catch { /* audio tidak tersedia */ }
}
