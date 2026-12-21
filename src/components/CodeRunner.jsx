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
