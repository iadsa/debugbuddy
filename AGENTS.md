# DebugBuddy — catatan untuk agen

`PRD.md` adalah sumber kebenaran produk. Baca dulu sebelum mengubah fitur.

Aturan yang tidak boleh dilanggar (PRD bagian 5):

1. Petunjuk tingkat 1-3 tidak boleh memuat kode perbaikan lengkap.
2. Penjelasan AI harus merujuk keluaran eksekusi Pyodide yang dikirim sistem, bukan menebak.
3. Keputusan adaptasi (A1-A6) diambil JavaScript di `src/logic/`, bukan oleh Gemini.
4. Data ke Gemini dan Sheets tidak memuat identitas siswa (hanya `profil_id` P1-P6 dan `session_id` acak).

Batas teknis:

- Kunci Gemini hanya di Script Properties Apps Script, tidak pernah di front-end atau repo.
- Kode Python dieksekusi di browser (Pyodide). Kode C++ (soal ber-`bahasa: "cpp"`) dikompilasi lewat API publik Wandbox dari browser (`runCpp` di `src/components/CodeRunner.jsx`) karena tidak ada compiler C++ ringan di browser — ini pengecualian aturan PRD, butuh internet.
- Prompt tutor per bahasa ada di `apps-script/Code.gs` (`SISTEM.python` / `SISTEM.cpp`); front-end mengirim `bahasa` saat minta petunjuk.
- Front-end memanggil Apps Script dengan `fetch` + `Content-Type: text/plain` (hindari preflight CORS).
- `VITE_GAS_URL` kosong harus tetap jalan dengan petunjuk bawaan.

Cakupan: Python dasar kelas X (input/print, variabel, if-elif-else, for/while/range, list sederhana). Di luar itu ditolak.

`docs/panduan-guru.md` berisi kunci jawaban untuk guru. Jangan pernah diimpor ke aplikasi atau ditampilkan ke siswa.
