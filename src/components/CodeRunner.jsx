import { useEffect, useRef, useState } from 'react'
export function useRunner() {
  const w = useRef(), [status, set] = useState('memuat')
  const buat = () => {
    set('memuat'); w.current = new Worker('/py-worker.js')
    w.current.onmessage = e => set(e.data.gagal ? 'gagal' : 'siap')
    w.current.onerror = () => set('gagal')
  }
  useEffect(() => { buat(); return () => w.current.terminate() }, [])
  const run = (kode, stdin) => new Promise(res => {
    const t = setTimeout(() => { w.current.terminate(); buat(); res({ timeout: true, output: '', error: 'Waktu eksekusi habis (5 detik). Perulangan mungkin tidak berhenti.' }) }, 5000)
    w.current.onmessage = e => { clearTimeout(t); res(e.data) }
    w.current.postMessage({ kode, stdin })
  })
  return { status, run }
}
// C++ tidak punya compiler ringan di browser, jadi dikompilasi lewat API publik Wandbox.
// Wandbox sering menolak sementara saat sibuk, jadi dicoba ulang dua kali.
export async function runCpp(kode, stdin) {
  for (let coba = 0; coba < 3; coba++) {
    try {
      const r = await fetch('https://wandbox.org/api/compile.json', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ code: kode, stdin, compiler: 'gcc-head', options: 'warning,c++17' }),
        signal: AbortSignal.timeout(12000),
      })
      const j = await r.json(), ce = j.compiler_error || ''
      if (/OCI runtime|Resource temporarily/.test(ce)) throw new Error('sibuk')
      return { output: j.program_output || '', error: /error:/.test(ce) ? ce : (j.program_error || '') }
    } catch (e) {
      if (e.name === 'TimeoutError') return { timeout: true, output: '', error: 'Waktu eksekusi habis (12 detik). Perulangan mungkin tidak berhenti.' }
      if (coba === 2) return { output: '', error: 'Gagal menghubungi server kompilasi C++ (butuh internet).' }
      await new Promise(r => setTimeout(r, 1500 * (coba + 1)))
    }
  }
}
