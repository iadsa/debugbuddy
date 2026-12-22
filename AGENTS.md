# DebugBuddy — catatan untuk agen

`PRD.md` adalah sumber kebenaran produk. `docs/rancangan-v2.md` memuat rancangan rinci v2, fase 0-4, dan prompt tiap fase. Baca keduanya sebelum mengubah fitur.

Aturan yang tidak boleh dilanggar (PRD bagian 5):

1. Petunjuk tingkat 1-3 tidak boleh memuat kode perbaikan lengkap.
2. Penjelasan AI harus merujuk keluaran eksekusi nyata yang dikirim sistem (Pyodide untuk Python, Wandbox untuk C), bukan menebak.
3. Keputusan adaptasi (A1-A6) diambil JavaScript di `src/logic/`, bukan oleh Gemini.
4. Identitas siswa (nama, email, `user_id`) tidak pernah dikirim ke Gemini. Di Sheets, nama dan email hanya ada di sheet `pengguna`; log dan kemajuan memakai `user_id` acak.
5. Solusi referensi dan kunci jawaban tidak boleh ada di `src/` atau `public/`. Solusi soal disimpan di `tools/solusi/<id>.py` atau `.c` dan hanya dipakai skrip uji.
6. Peran pengguna (siswa, guru, dev) ditentukan server dari sheet `pengguna`. Tidak ada endpoint untuk mengubah peran; akun guru hanya ditambahkan dev.

Batas teknis:

- Kunci Gemini hanya di Script Properties Apps Script, tidak pernah di front-end atau repo.
- Kode Python dieksekusi di browser (Pyodide). Kode C dikompilasi lewat API publik Wandbox dengan compiler bahasa C (`runCpp` di `src/components/CodeRunner.jsx` menjadi runner C) karena tidak ada compiler C ringan di browser. Ini butuh internet.
- C adalah bahasa utama (sesuai Bab 2 buku Informatika SMA Kelas X Edisi Revisi 2023), Python pendamping. C++ tidak dipakai lagi.
- Prompt tutor per bahasa ada di `apps-script/Code.gs` (`SISTEM.c` / `SISTEM.python`); front-end mengirim `bahasa` saat minta petunjuk.
- Login memakai Google Identity Services. Browser mengirim ID token ke action `masuk`, Apps Script memverifikasinya dan mengembalikan `sesi_token` yang disimpan di sessionStorage. Semua action lain wajib membawa `sesi_token`.
- Front-end memanggil Apps Script dengan `fetch` + `Content-Type: text/plain` (hindari preflight CORS).
- `VITE_GAS_URL` atau `VITE_GOOGLE_CLIENT_ID` kosong harus tetap jalan dalam mode demo tanpa login.

Cakupan: materi dan latihan C serta Python kelas X sesuai buku resmi (lihat `docs/rancangan-v2.md` bagian 4.4 dan 4.5). Kelas XI dan XII tampil sebagai Segera hadir. Di luar itu ditolak.

`docs/panduan-guru.md` berisi kunci jawaban untuk guru. Jangan pernah diimpor ke aplikasi atau ditampilkan ke siswa. Repo harus private dan file ini dipindah ke Google Docs privat; riwayat commit lama masih menyimpannya.

Urutan pengerjaan v2: fase 0 (ikon, kuning, teks hero), fase 1 (kurikulum, materi, soal), fase 2 (akun Google, peran, CSV), fase 3 (latihan interaktif), fase 4 (audio, hero carousel). Satu fase per sesi, commit di akhir fase, lalu jalankan `npm test` dan `npm run build`.

## Alur skill (otomatis tiap sesi)

- **Ponytail aktif di setiap sesi (level full).** Muat skill `ponytail` sebelum menulis atau mengubah kode; tetap aktif sampai saya bilang "stop ponytail" atau "normal mode".
- **Arah desain satu-satunya: `design-taste-frontend` + `DESIGN.md`.** Jangan pakai skill lain untuk memilih style, palet, atau font.
- **Permintaan UI/web/desain (tanpa menyebut skill apa pun) dijalankan berurutan:**
  1. `design-taste-frontend` — baca `DESIGN.md`; skripnya di `.agents/skills/design-taste-frontend/scripts/` (Node 24 tersedia).
  2. Bangun atau perbaiki UI-nya.
  3. `antislop` + `antislop-ui` (mode during).
  4. `antislop-human` + `wcag` (target WCAG 2.2 AA, sitasi nomor SC) + `antislop-layoutmobile`.
  5. `antislop-copywriting` untuk teks, `antislop-code` untuk komentar.
  6. Tutup dengan laporan Delivery Gate `antislop`.
- **Tugas lain:** teks saja → `antislop-copywriting`; komentar saja → `antislop-code`; audit UI → `antislop` (mode after) + `wcag` + `antislop-human`.
- **Pembagian:** `wcag` = rujukan normatif (nomor SC, level); `antislop-human` = tindakan perbaikan.
- **`shadcn`** hanya dipakai kalau `components.json` sudah ada (saat ini belum).
- Skill aktif: `design-taste-frontend`, `antislop`, `antislop-ui`, `antislop-human`, `antislop-layoutmobile`, `antislop-copywriting`, `antislop-code`, `wcag`, kondisional `shadcn`. Shortcut: `/ui <permintaan>` dan `/audit <target>` di `.opencode/commands/`.

<!-- antislop:start -->
## antislop

Untuk pekerjaan UI, teks, aksesibilitas, layout mobile, komentar kode, atau pixel clone dari referensi, baca file skill yang terpasang ini langsung (pakai path ini walau ada skill global bernama sama):

- Filter inti, UI, teks, atau komentar kode: `antislop` — `.agents/skills/antislop/SKILL.md`
- UI / visual: `antislop-ui` — `.agents/skills/antislop-ui/SKILL.md`
- Copy & teks: `antislop-copywriting` — `.agents/skills/antislop-copywriting/SKILL.md`
- Aksesibilitas untuk pengguna nyata: `antislop-human` — `.agents/skills/antislop-human/SKILL.md`
- Mobile / responsif: `antislop-layoutmobile` — `.agents/skills/antislop-layoutmobile/SKILL.md`
- Komentar kode: `antislop-code` — `.agents/skills/antislop-code/SKILL.md`

Sebelum mulai kerja UI, web, teks, atau komentar kode, ikuti bagian "Two Usage Modes" di skill inti secara berurutan: instruksi sesi eksplisit dulu, lalu preferensi global, lalu tanya. Instruksi sesi selalu menang. Untuk mode yang sudah pasti, ucapkan `antislop active: <mode> (session override).` atau `antislop active: <mode> (global preference).` sekali sebelum menyajikan temuan atau mengedit. Untuk tugas tanpa permukaan UI, teks, antarmuka, atau komentar, jangan muat atau terapkan antislop dan jangan tanya soal mode.

Hanya pilihan eksplisit antislop selama/sesudah yang menetapkan mode sesi. Permintaan meninjau, mengaudit, atau menghindari edit file tidak memilih mode; baca preferensi global dalam kasus itu. Mode skill lain tidak menetapkan mode antislop.

Kalau mode belum pasti, tanyakan during/after dan akhiri respons; tunggu jawabannya sebelum review UI, perencanaan, atau konsep apa pun. Untuk tugas baca-saja, taruh pemberitahuan mode aktif hanya di awal jawaban akhir, jangan di pesan progres. Untuk tugas mengedit, umumkan sebelum edit pertama dan hilangkan dari jawaban akhir.

Untuk memperbarui antislop nanti: `npx antislop-ai --update`, atau jalankan `npx antislop-ai` dan pilih Overwrite them.
<!-- antislop:end -->
