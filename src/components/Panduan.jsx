import { useState } from 'react'
export default function Panduan() {
  const [buka, setBuka] = useState(true)
  if (!buka) return <p><button onClick={() => setBuka(true)}>Buka panduan</button></p>
  return (<section className="materi" aria-label="Panduan awal">
    <div className="baris" style={{ justifyContent: 'space-between' }}>
      <h2>Cara memakai DebugBuddy</h2>
      <button onClick={() => setBuka(false)}>Tutup panduan</button>
    </div>
    <ol>
      <li>Pilih soal di daftar <b>Soal</b>.</li>
      <li>Tekan <b>Jalankan</b> untuk melihat hasil kodemu.</li>
      <li>Bingung? Tekan <b>Minta petunjuk</b>.</li>
      <li>Perbaiki kode, lalu tekan <b>Jalankan</b> lagi sampai muncul <b>Lolos</b>.</li>
    </ol>
  </section>)
}
