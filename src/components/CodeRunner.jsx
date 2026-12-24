import { useEffect, useRef, useState } from 'react'
export function useRunner() {
  const w = useRef(), tunggu = useRef(null), antre = useRef(Promise.resolve()), [status, set] = useState('memuat')
  const buat = () => {
    set('memuat'); w.current = new Worker('/py-worker.js')
    w.current.onmessage = e => {
      if (e.data.siap) set('siap')
      else if (e.data.gagal) set('gagal')
      else tunggu.current?.(e.data)
    }
    w.current.onerror = () => set('gagal')
  }
  useEffect(() => { buat(); return () => w.current.terminate() }, [])
  // Kasus uji dijalankan berurutan pada satu worker agar balasan tidak tertukar.
  const run = (kode, stdin, trace = false) => {
    const kerja = () => new Promise(res => {
      const t = setTimeout(() => {
        tunggu.current = null
        w.current.terminate(); buat()
        res({ timeout: true, output: '', error: 'Waktu eksekusi habis (5 detik). Perulangan mungkin tidak berhenti.' })
      }, 5000)
      tunggu.current = data => { clearTimeout(t); res(data) }
      w.current.postMessage({ kode, stdin, trace })
    })
    const hasil = antre.current.then(kerja)
    antre.current = hasil.catch(() => {})
    return hasil
  }
  return { status, run }
}
// C tidak punya compiler ringan di browser, jadi dikompilasi lewat API publik Wandbox.
// Wandbox sering menolak sementara saat sibuk, jadi dicoba ulang dua kali.
export async function runC(kode, stdin) {
  for (let coba = 0; coba < 3; coba++) {
    try {
      const r = await fetch('https://wandbox.org/api/compile.json', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ code: kode, stdin, compiler: 'gcc-head-c' }),
        signal: AbortSignal.timeout(12000),
      })
      const j = await r.json(), ce = j.compiler_error || ''
      if (/OCI runtime|Resource temporarily/.test(ce)) throw new Error('sibuk')
      const errKompilasi = /error:/.test(ce) ? ce : ''
      const errJalan = j.program_error || ''
      return { output: j.program_output || '', error: errKompilasi || errJalan, runtime: !errKompilasi && Boolean(errJalan) }
    } catch (e) {
      if (e.name === 'TimeoutError') return { timeout: true, output: '', error: 'Waktu eksekusi habis (12 detik). Perulangan mungkin tidak berhenti.' }
      if (coba === 2) return { output: '', error: 'Gagal menghubungi server kompilasi C (butuh internet).' }
      await new Promise(r => setTimeout(r, 1500 * (coba + 1)))
    }
  }
}
