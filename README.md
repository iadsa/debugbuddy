# DebugBuddy

Tutor debugging Python (dan C++) untuk siswa kelas X SMA/SMK. Siswa menulis atau menempel kode, menjalankannya, lalu mendapat **petunjuk bertingkat** yang mengarahkan mereka menemukan sendiri kesalahannya — bukan jawaban jadi. Semua keputusan pedagogis (klasifikasi error, naik tingkat petunjuk, adaptasi level) diambil oleh kode JavaScript yang bisa diuji; AI (Gemini) hanya dipakai untuk menyusun kalimat petunjuk, variasi soal, dan umpan balik.

Proyek 2 (Intelligent Learning Assistant) untuk UAS mata kuliah *Artificial Intelligence dalam Teknologi Pendidikan*.

- Spesifikasi lengkap: [PRD.md](PRD.md)
- Aturan untuk kontributor/agen: [AGENTS.md](AGENTS.md)
- Panduan guru (berisi kunci jawaban, **jangan ditampilkan ke siswa**): [docs/panduan-guru.md](docs/panduan-guru.md)

---

## Daftar isi

1. [Deskripsi produk](#1-deskripsi-produk)
2. [Fitur](#2-fitur)
3. [Arsitektur sistem](#3-arsitektur-sistem)
4. [Struktur folder](#4-struktur-folder)
5. [Cara menjalankan](#5-cara-menjalankan)
6. [Flow program](#6-flow-program)
7. [Aturan pedagogis dan logika](#7-aturan-pedagogis-dan-logika)
8. [Format data](#8-format-data)
9. [Backend: Google Apps Script dan Google Sheets](#9-backend-google-apps-script-dan-google-sheets)
10. [Deploy ke Netlify](#10-deploy-ke-netlify)
11. [Pengujian](#11-pengujian)
12. [Batasan dan risiko yang diketahui](#12-batasan-dan-risiko-yang-diketahui)

---

## 1. Deskripsi produk

| Item | Keterangan |
| --- | --- |
| Nama | DebugBuddy |
| Jenis | Aplikasi web satu halaman (React 18 + Vite 6, JSX, Tailwind CSS v4, lucide-react), tanpa login; tema terang/gelap dan efek suara dapat diatur |
| Sasaran | Siswa kelas X SMA/SMK (Fase E), mata pelajaran Informatika |
| Pengguna kedua | Guru Informatika (dashboard pemantauan) |
| Topik | Python dasar: `input`/`print`, variabel, `if-elif-else`, `for`, `while`, `range`, list sederhana; ditambah latihan C++ dasar (`iostream`, `cin`, `cout`, `if`, `for`, `while`) |
| Eksekusi kode | Python: Pyodide (WebAssembly) di dalam Web Worker browser. C++: API publik Wandbox (gcc-head, C++17) |
| Komponen AI | Gemini API (tier gratis) lewat Google Apps Script |
| Penyimpanan | Google Sheets (lewat Apps Script) + salinan log di `localStorage` browser |
| Hosting | Netlify (`npm run build`, folder `dist`) |

**Masalah yang disasar.** Siswa pemula menghadapi pesan error tanpa bekal membacanya; guru tidak sanggup memberi bantuan individual ke 30–36 siswa sekaligus; guru tidak punya data konsep mana yang paling sulit; dan chat AI biasa cenderung memberi jawaban jadi.

**Jenis kesalahan yang dilatih.**

| Jenis | Contoh pemicu | Miskonsepsi |
| --- | --- | --- |
| `SyntaxError` | Titik dua hilang, titik koma hilang, indentasi salah | `struktur_blok` |
| `NameError` | Variabel dipakai sebelum dibuat / salah ketik nama | `variabel_belum_dibuat` |
| `TypeError` | `input()` (teks) dijumlah dengan angka; `std::string + int` | `input_teks` |
| Kesalahan logika | `=` dipakai sebagai `==` | `assign_vs_banding` |
| Off-by-one | `range(1, n)` atau `i < n` padahal perlu sampai `n` | `batas_range` |
| Infinite loop | Variabel `while` tidak diubah | `while_tanpa_pembaruan` |

**Empat aturan inti yang tidak boleh dilanggar** (PRD bagian 5):

1. Petunjuk tingkat 1–3 tidak boleh memuat kode perbaikan lengkap.
2. Penjelasan AI harus merujuk pada keluaran eksekusi nyata yang dikirim sistem, bukan menebak.
3. Keputusan adaptasi (A1–A6) diambil JavaScript, bukan oleh Gemini.
4. Data yang dikirim ke Gemini dan Sheets tidak memuat identitas siswa (hanya `profil_id` simulasi P1–P6 dan `session_id` acak).

---

## 2. Fitur

| ID | Fitur | Status di kode |
| --- | --- | --- |
| F1 | Editor dan runner kode | Ada: `src/App.jsx` + `src/components/CodeRunner.jsx` + `public/py-worker.js` (Python), `runCpp` (C++) |
| F2 | Klasifikasi error | Ada: `src/logic/classifyError.js` |
| F3 | Tutor petunjuk bertingkat | Ada: tombol **Minta petunjuk** memanggil Apps Script `hint`, dengan fallback petunjuk lokal `soal.petunjuk[level-1]` |
| F4 | Penegak aturan petunjuk | Ada: `nextHint`, `mintaJawaban`, `bocor` di `src/logic/hintLadder.js` |
| F5 | Adaptasi level | Ada: `src/logic/adaptRules.js` (A1–A6) |
| F6 | Kuis diagnostik miskonsepsi | Ada versi lokal: 5 soal di `src/data/kuis.json`; variasi soal dari Gemini belum dipakai |
| F7 | Umpan balik formatif | Sebagian: umpan balik langsung setelah jawaban salah/benar dan kartu materi; ringkasan akhir sesi oleh AI belum ada |
| F8 | Pencatatan log | Ada: `catat()` di `src/api.js` menulis ke `localStorage` dan (bila `VITE_GAS_URL` diisi) ke Google Sheets |
| F9 | Dashboard guru | Ada versi browser: `src/components/TeacherDashboard.jsx` membaca `localStorage`; belum memanggil action `stats` |
| F10 | Materi prasyarat singkat | Ada: kartu `materi` di `src/data/misconceptions.json`, tampil saat aturan A3 terpicu |
| F11 | Ekspor data CSV | Ada: tombol **Unduh CSV** di dashboard guru |
| F12 | Mode uji profil simulasi | Sebagian: pilihan profil P1–P6 dan pilihan soal skenario; belum otomatis per profil, S6/S7 diuji manual |
| — | Panduan awal siswa | Ada: `src/components/Panduan.jsx`, tampil di tab Latihan |
| — | Latihan C++ | Ada: 4 soal `C1`–`C4` di `src/data/soal.json` (di luar cakupan PRD) |

---

## 3. Arsitektur sistem

```
┌──────────────────────────── Browser siswa / guru ────────────────────────────┐
│                                                                              │
│  React (Vite, JSX)  src/App.jsx                                              │
│   ├─ tab Latihan ── Panduan, editor kode, CodeRunner, TutorChat              │
│   │     ├─ Python → Web Worker (public/py-worker.js) → Pyodide (CDN)         │
│   │     └─ C++    → fetch POST https://wandbox.org/api/compile.json          │
│   ├─ tab Kuis ───── src/components/Quiz.jsx                                  │
│   ├─ tab Guru ───── src/components/TeacherDashboard.jsx ← localStorage       │
│   └─ logika pasti ─ src/logic/{classifyError,hintLadder,adaptRules}.js       │
│                                                                              │
└───────────────────────────────┬──────────────────────────────────────────────┘
                                │ fetch POST, Content-Type: text/plain (JSON)
                                │ VITE_GAS_URL
                                ▼
┌────────────────── Google Apps Script Web App (apps-script/Code.gs) ──────────┐
│  doPost(e): validasi panjang ≤ 8000, JSON.parse, pilih action                │
│   ├─ hint / feedback → gemini(isi, bahasa) → Gemini API (kunci di Script    │
│   │                     Properties) → teks petunjuk                          │
│   ├─ log             → appendRow ke sheet log_interaksi / log_kuis           │
│   ├─ quiz            → baca sheet bank_soal (filter konsep)                  │
│   └─ stats           → agregasi jumlah 'salah' per konsep dari log_interaksi │
└───────────────────────────────┬──────────────────────────────────────────────┘
                                ▼
                    Google Sheets: log_interaksi, log_kuis, bank_soal
```

Poin penting:

- **Hanya Apps Script yang memegang kunci Gemini** (`Script Properties: GEMINI_KEY, SHEET_ID, GEMINI_MODEL`). Tidak ada kunci di front-end atau repo.
- **Kode siswa tidak pernah dikirim ke Gemini.** Yang dikirim hanya kode, keluaran eksekusi, jenis error, level petunjuk, konsep, dan riwayat singkat — tanpa identitas.
- **Kode Python dieksekusi di browser** (Pyodide di Web Worker). **Kode C++ dikirim ke wandbox.org** karena tidak ada compiler C++ ringan di browser — ini pengecualian aturan PRD dan butuh internet.
- **Front-end tetap berfungsi tanpa backend.** Jika `VITE_GAS_URL` kosong atau Apps Script gagal, `call()` mengembalikan `null` dan aplikasi memakai petunjuk lokal `soal.petunjuk`.

---

## 4. Struktur folder

```
debugbuddy/
├─ index.html                     Halaman tunggal, mount #root
├─ vite.config.js                 Plugin React
├─ netlify.toml                   build: npm run build, publish: dist
├─ package.json                   scripts: dev, build, test; deps: react, react-dom
├─ .env.example                   contoh VITE_GAS_URL
├─ PRD.md                         spesifikasi produk
├─ AGENTS.md                      aturan ringkas untuk kontributor/agen
├─ docs/
│  └─ panduan-guru.md             kunci jawaban + cara membantu siswa (khusus guru)
├─ public/
│  ├─ py-worker.js                Web Worker: muat Pyodide, jalankan kode Python
│  └─ fonts/                      Plus Jakarta Sans + Caveat (dimuat lokal, tanpa CDN)
├─ apps-script/
│  └─ Code.gs                     Web App Apps Script: hint, feedback, log, quiz, stats
├─ src/
│  ├─ main.jsx                    createRoot(...).render(<App />)
│  ├─ App.jsx                     state utama, tab, tema, suara, alur jalankan/petunjuk/tanya
│  ├─ api.js                      call() ke Apps Script, catat() log, bacaLog(), sesi
│  ├─ audio.js                    efek suara Web Audio API (benar, salah, petunjuk, klik)
│  ├─ styles.css                  Tailwind v4 + token warna tema terang/gelap + animasi
│  ├─ components/
│  │  ├─ CodeRunner.jsx           useRunner() (Python worker) + runCpp() (Wandbox)
│  │  ├─ CodeEditor.jsx          editor kode bertema Dracula (textarea + overlay highlight)
│  │  ├─ TutorChat.jsx            panel chat tutor + tombol Minta petunjuk
│  │  ├─ Quiz.jsx                 kuis pilihan ganda berurutan
│  │  ├─ TeacherDashboard.jsx     grafik dari localStorage + ekspor CSV
│  │  ├─ Panduan.jsx              panduan awal 4 langkah (bisa ditutup/dibuka)
│  │  ├─ Hero.jsx                 halaman pembuka: judul, tombol mulai/buku panduan/guru, contoh kode
│  │  ├─ BukuPanduan.jsx          dialog buku panduan siswa dari halaman pembuka
│  │  ├─ Adsa.jsx                 tokoh Adsa (SVG, 4 ekspresi) untuk hero & chat tutor
│  │  ├─ Gita.jsx                 tokoh Gita (SVG, 4 ekspresi) untuk hero, panduan, kuis, materi
│  │  └─ Ikon.jsx                 ikon SVG inline (tema, suara)
│  ├─ logic/
│  │  ├─ classifyError.js         klasifikasi error Python & C++
│  │  ├─ hintLadder.js            nextHint, mintaJawaban, bocor
│  │  ├─ tanya.js                 rencanaTanya & balasanTutor (validasi pertanyaan, bocor, error AI)
│  │  ├─ highlight.js             tokenizer pewarnaan sintaks Python/C++ untuk CodeEditor
│  │  └─ adaptRules.js            awal, salah (A3), benar (A4), remedial (A5)
│  └─ data/
│     ├─ soal.json                10 soal latihan (6 Python S*, 4 C++ C*)
│     ├─ kuis.json                5 soal kuis diagnostik
│     ├─ misconceptions.json      kartu materi per kunci miskonsepsi
│     └─ prompts/tutor.txt        salinan prompt sistem tutor (acuan Code.gs)
└─ tests/
   └─ logic.test.js               tes node:test untuk logika
```

---

## 5. Cara menjalankan

```bash
npm install
npm run dev      # server pengembangan Vite
npm test         # tes logika (node --test tests/*.test.js)
npm run build    # build produksi ke dist/
```

- Tanpa `VITE_GAS_URL` aplikasi tetap jalan memakai petunjuk lokal `soal.petunjuk`; log hanya tersimpan di `localStorage`.
- Perlu internet untuk memuat Pyodide (CDN jsdelivr, versi 0.26.4) dan untuk menjalankan soal C++ (Wandbox).
- Variabel lingkungan: salin `.env.example` menjadi `.env`, isi `VITE_GAS_URL` dengan URL Web App Apps Script (di Netlify: Site settings → Environment variables).

---

## 6. Flow program

### 6.1 Saat halaman dibuka

1. `src/main.jsx` me-render `<App />`.
2. `App` menyiapkan state awal:
   - `tab = 'Latihan'`, `profil = 'P1'`
   - `s = soal[0]` (soal pertama), `kode = soal[0].kode`
   - `h = { level: 0, gagal: 0, gagalSaatHint: 0 }` (status petunjuk untuk soal aktif)
   - `ad = awal = { level: 1, streakMis: null, nMis: 0, streakMandiri: 0 }` (status adaptasi)
   - `pesan = []`, `kartu = null`, `hasil = null`, `sibuk = false`
3. `useRunner()` membuat Web Worker `/py-worker.js`. Worker memuat Pyodide dari CDN, lalu mengirim `{ siap: true }` (atau `{ gagal: true }` bila gagal). Status tombol: `memuat` → `siap` / `gagal`.
4. Tab **Latihan** menampilkan `<Panduan />` (4 langkah, bisa ditutup dan dibuka lagi lewat tombol **Buka panduan**), lalu dua kolom: editor + tombol **Jalankan** di kiri, `TutorChat` di kanan.

### 6.2 Tab Latihan: memilih soal

- Dropdown **Soal** berisi semua entri `soal.json` dengan label `Level <level> [C++]: <judul>`.
- `buka(id)` memilih soal dan mereset: `s` (soal), `kode`, `hasil`, `h` (status petunjuk), `pesan`, `kartu`. Status adaptasi `ad` tidak direset saat ganti soal, hanya saat ganti profil.
- Mengganti **Profil uji** (P1–P6) mereset `ad = awal` dan membuka `soal[0]`.

### 6.3 Tab Latihan: menekan **Jalankan**

Tombol aktif bila tidak `sibuk`; untuk soal Python juga hanya bila Pyodide `siap` (untuk C++ tidak menunggu Pyodide).

```
jalankan()
  │
  ├─ setSibuk(true)
  ├─ pilih runner: s.bahasa === 'cpp' ? runCpp : run (worker Pyodide)
  ├─ semua = Promise.all(s.kasus.map(([masuk]) => runner(kode, masuk)))
  │     setiap kasus dijalankan paralel dengan stdin = masuk
  ├─ cari indeks pertama yang GAGAL:
  │     x.timeout || x.error || x.output.trim() !== harapan
  ├─ lolos = (tidak ada yang gagal)
  ├─ r = lolos ? semua[0] : { ...semua[i], masuk, harap }
  ├─ setSibuk(false)
  │
  ├─ JIKA LOLOS:
  │    a = benar(ad, h.level)        → aturan A4 (naik level bila 3× berturut-turut selesai dengan petunjuk ≤ 1)
  │    setAd(a.state); setHasil({ ...r, lolos: true })
  │    log('benar')                  → catat ke log_interaksi
  │    tutor: "Benar. Programmu lolos semua uji. <materi konsep> [Kamu naik level...]"
  │
  └─ JIKA GAGAL:
       c = classifyError(kode, r, s) → { jenis, miskonsepsi }
       a = salah(ad, c.miskonsepsi)  → aturan A3 (miskonsepsi sama 3× berturut-turut → materi prasyarat + level turun)
       setAd(a.state); setH({ ...h, gagal: h.gagal + 1 })
       setHasil({ ...r, ...c })
       log('salah', c.jenis)
       bila a.materi → setKartu(materi[a.materi])  → tampil kotak "Pelajari dulu."
```

Output yang ditampilkan di `<pre>`: `output`, lalu `error` (plus `baris` untuk Python), lalu `Lolos` atau `Diharapkan: <harap> untuk masukan <masuk>`.

#### Runner Python (`useRunner` di `CodeRunner.jsx` + `public/py-worker.js`)

- Worker memuat `pyodide.js` v0.26.4 dari jsdelivr, lalu `loadPyodide()`.
- Saat menerima `{ kode, stdin }`, worker menjalankan kode dengan:
  - `input` diganti `lambda p="": next(data)` dari `stdin.split("\n")` (jadi `input()` membaca baris dari kasus uji);
  - `stdout` ditangkap dengan `contextlib.redirect_stdout` ke `io.StringIO`;
  - error ditangkap: `SyntaxError` → `"SyntaxError: <msg>"` + `lineno`; error lain → `"<NamaError>: <str>"` + baris terakhir di file `"kode"`;
  - keluaran dipotong maksimal 4000 karakter.
- Balasan worker: `{ output, error, baris }`.
- `run()` di sisi React memberi batas waktu **5 detik**. Bila lewat: worker di-`terminate()`, worker baru dibuat, hasil `{ timeout: true, output: '', error: 'Waktu eksekusi habis (5 detik). Perulangan mungkin tidak berhenti.' }`.

#### Runner C++ (`runCpp` di `CodeRunner.jsx`)

- `POST https://wandbox.org/api/compile.json` dengan body `{ code, stdin, compiler: 'gcc-head', options: 'warning,c++17' }`.
- Batas waktu **12 detik** per percobaan (`AbortSignal.timeout`). Bila habis → `{ timeout: true, error: 'Waktu eksekusi habis (12 detik)...' }` (infinite loop terdeteksi sebagai timeout).
- Wandbox kadang membalas error `OCI runtime ... Resource temporarily unavailable` saat sibuk; balasan itu dianggap gagal sementara dan **dicoba ulang hingga 3 kali** (jeda 1,5 dtk lalu 3 dtk).
- Bila `compiler_error` memuat `error:` → dianggap error kompilasi (`error = compiler_error`); selain itu hanya `program_error` yang dipakai (peringatan kompiler diabaikan).
- Bila ketiga percobaan gagal → `{ error: 'Gagal menghubungi server kompilasi C++ (butuh internet).' }`.
- Hasil disamakan bentuknya dengan runner Python: `{ output, error }`.

### 6.4 Tab Latihan: menekan **Minta petunjuk**

Tombol hanya aktif bila `hasil` ada dan belum lolos (`aktif = hasil && !hasil.lolos`).

```
petunjuk()
  │
  ├─ level = nextHint(h)
  │     level 0 → 1
  │     gagal > gagalSaatHint → min(level + 1, 4)
  │     selain itu → level tetap   (A1: hanya naik setelah ada percobaan salah baru)
  ├─ call('hint', { kode, bahasa, keluaran: output + "\n" + error,
  │                jenis, level, konsep, riwayat: pesan.slice(-4) })
  │     → Apps Script menyusun prompt + memanggil Gemini
  │     → { ok: true, teks } atau null bila gagal / VITE_GAS_URL kosong
  ├─ pilih teks: j?.teks && !bocor(j.teks, level) ? j.teks : s.petunjuk[level - 1]
  │     bocor() menolak keluaran AI tingkat 1–3 yang memuat ``` atau baris kode
  ├─ ucap('tutor', teks)
  ├─ setH({ ...h, level, gagalSaatHint: h.gagal })
  ├─ log('petunjuk', hasil.jenis, level)
  └─ bila level === h.level dan level < 4:
        tutor: "Ubah dan jalankan kodemu dulu untuk membuka petunjuk berikutnya."
```

Tangga petunjuk (4 tingkat): 1 pertanyaan pemantik → 2 cara menelusuri → 3 penjelasan konsep → 4 contoh serupa (bukan jawaban soal). Teks lokal tiap tingkat ada di `soal.petunjuk[0..3]`.

### 6.5 Tab Latihan: bertanya di chat

`tanya(t)` selalu menggemakan pertanyaan siswa, lalu membalas tanpa memanggil AI:

- Bila `mintaJawaban(t)` cocok (regex `/jawaban|solusi|kode (yang )?(benar|jadi|lengkap)|kerjakan|buatkan|perbaikin?\s*(dong|kan)/i`) → **aturan A6**: "Aku tidak memberi jawaban jadi." + mengulang petunjuk pada tingkat berjalan (atau menyuruh menjalankan kode dulu).
- Selain itu → "Jalankan kodemu, lalu tekan Minta petunjuk agar aku bisa melihat hasilnya."
- Dicatat sebagai `log('tanya', hasil?.jenis)`.

### 6.6 Tab Kuis

`Quiz.jsx` menerima `profil`, di-`key={profil}` sehingga berganti profil mereset kuis.

1. Soal ditampilkan berurutan dari `kuis.json` (`kuis[hasil.length]`), masing-masing 3 opsi.
2. Saat siswa memilih opsi `i`:
   - `benar = i === q.kunci`; opsi salah membawa kode miskonsepsi (`mis`).
   - `catat('log_kuis', { profil_id, soal_id, jawaban, benar, miskonsepsi_terpetakan: mis || '' })`.
3. Setelah 5 soal: skor "Benar X dari 5", rekomendasi remedial untuk konsep dengan skor < 60% (`remedial()` → aturan A5) memakai kartu `materi`, daftar miskonsepsi yang terpetakan, dan tombol **Ulangi kuis**.

### 6.7 Tab Guru

`TeacherDashboard.jsx` membaca `localStorage['db-log']` (log dari browser yang sama):

- `log_interaksi` dengan `hasil === 'salah'` → grafik **Jenis error** (`jenis_error`) dan **Konsep sulit** (`konsep`).
- Baris `hasil === 'petunjuk'` → grafik **Petunjuk per profil** (`profil_id`).
- Rekomendasi singkat: konsep tersulit teratas.
- **Unduh CSV** (`log-debugbuddy.csv`): semua baris log, kolom = gabungan semua kunci, nilai di-escape dan diberi awalan `'` bila diawali `= + - @` (mencegah formula injection).
- Catatan di UI: data ini dari browser ini; data semua perangkat ada di Google Sheets.

### 6.8 Pencatatan log (`src/api.js`)

```js
catat(sheet, baris)
  row = { timestamp: ISO sekarang, session_id: sesi (UUID 8 karakter pertama), ...baris }
  localStorage['db-log'] ← [...log lama, { sheet, ...row }]     (try/catch, aman bila penuh)
  call('log', { sheet, row })                                  (fire-and-forget ke Apps Script)
```

`call(action, data)`:

- Bila `VITE_GAS_URL` kosong → `null`.
- `POST` dengan `Content-Type: text/plain` berisi JSON `{ action, ...data }` (menghindari preflight CORS), timeout 15 detik.
- Mengembalikan `j` hanya jika `j.ok === true`; error jaringan/timeout → `null`.

### 6.9 Backend: `apps-script/Code.gs`

Satu endpoint `doPost(e)`:

| Langkah | Perilaku |
| --- | --- |
| Validasi | `e.postData.contents.length > 8000` → error |
| Parse | `JSON.parse`, lalu cabang berdasarkan `d.action` |
| `hint` / `feedback` | `gemini(JSON.stringify(d), d.bahasa)` → `{ ok: true, teks }` |
| `log` | hanya `sheet` `log_interaksi` atau `log_kuis`; `appendRow` sesuai urutan `KOLOM[sheet]`; tiap sel `String(...).slice(0, 200)` dan diawali `'` bila diawali `= + - @` |
| `quiz` | ambil `bank_soal`, kembalikan baris dengan `konsep` (kolom ke-3) sama |
| `stats` | hitung baris `log_interaksi` dengan `hasil === 'salah'` per `konsep` → `{ ok: true, konsep: { ... } }` |
| lainnya | `{ ok: false }` |

`gemini(isi, bahasa)` memanggil `https://generativelanguage.googleapis.com/v1beta/models/<GEMINI_MODEL>:generateContent` dengan header `x-goog-api-key: GEMINI_KEY`, `systemInstruction` sesuai `SISTEM[bahasa]` (`python` default, atau `cpp`), dan isi prompt = JSON data dari front-end. Semua error ditangkap dan dibalas `{ ok: false }`.

---

## 7. Aturan pedagogis dan logika

### 7.1 Klasifikasi error (`src/logic/classifyError.js`)

Urutan pengecekan untuk semua bahasa:

1. `r.timeout` → `{ jenis: 'InfiniteLoop', miskonsepsi: 'while_tanpa_pembaruan' }`.
2. Pola penugasan di syarat:
   - Python: `^\s*(if|elif|while)\s+[\w\[\]]+\s*=(?!=)` (per baris)
   - C++: `\bif\s*\(\s*[\w.[\]]+\s*=(?!=)`
   → `{ jenis: 'SyntaxError', miskonsepsi: 'assign_vs_banding' }`.
3. Bila ada `r.error`:
   - **Python**: ambil nama error sebelum `:` → `SyntaxError`/`IndentationError` → `struktur_blok`; `NameError` → `variabel_belum_dibuat`; `TypeError` → `input_teks`; lainnya → `soal.konsep`.
   - **C++**: ambil pesan setelah `error:` dari output gcc:
     - `was not declared` / `undeclared` → `NameError` / `variabel_belum_dibuat`
     - `no match for 'operator` / `invalid operands` / `conversion from` → `TypeError` / `input_teks`
     - `expected` / `without a previous` → `SyntaxError` / `struktur_blok`
     - lainnya → `CompileError` / `soal.konsep`
4. Tidak ada error (program jalan tapi keluaran salah):
   - Python: kode memuat `range(` → `batas_range`; selain itu `soal.konsep`.
   - C++: pola `for (...; ...; < var ;` → `batas_range`; selain itu `soal.konsep`.
   - `jenis` selalu `'Logika'`.

### 7.2 Aturan adaptasi (`src/logic/adaptRules.js`)

| ID | Kondisi | Implementasi |
| --- | --- | --- |
| A1 | Salah lagi pada soal sama setelah petunjuk tingkat 1 | `nextHint`: naik satu tingkat bila `gagal > gagalSaatHint` |
| A2 | Sudah tingkat 3 dan masih salah | `nextHint`: `min(level + 1, 4)`; tingkat 4 = contoh serupa |
| A3 | Miskonsepsi sama 3× berturut-turut | `salah()`: `streakMis === mis` → `nMis + 1`; `n >= 3` → `materi = mis`, `level = max(1, level - 1)`, `nMis` direset, `streakMandiri = 0` |
| A4 | 3 latihan berturut-turut selesai dengan petunjuk tingkat 0–1 | `benar(state, hint)`: `hint <= 1` menambah `streakMandiri`; `>= 3` → `level = min(3, level + 1)`, `streakMandiri` direset; `naik` true bila level benar-benar naik |
| A5 | Skor kuis satu konsep < 60% | `remedial(jawaban)`: konsep dengan rasio benar < 0,6 dikembalikan untuk ditampilkan sebagai materi ulang |
| A6 | Siswa meminta jawaban jadi | `mintaJawaban(teks)` di `hintLadder.js`; tutor menolak sopan dan mengulang petunjuk tingkat berjalan |

Level latihan: 1 Dasar, 2 Menengah, 3 Lanjut (lihat label level di `soal.json`).

### 7.3 Penjaga kebocoran jawaban (`src/logic/hintLadder.js`)

```js
bocor(teks, level) = level < 4 && (
  /```/.test(teks) ||
  /^\s*(for|while|if|elif|else|print|def)\b.*[:)]\s*$/m.test(teks) ||
  /^\s*\w+\s*=\s*\S+/m.test(teks)
)
```

Keluaran Gemini yang terdeteksi `bocor` pada tingkat 1–3 diganti petunjuk lokal `soal.petunjuk[level-1]`.

### 7.4 Kartu materi (`src/data/misconceptions.json`)

Kunci: `struktur_blok`, `variabel_belum_dibuat`, `input_teks`, `assign_vs_banding`, `batas_range`, `while_tanpa_pembaruan`, `percabangan`, `perulangan`, `dasar`, `list`. Dipakai sebagai `materi[s.konsep]` pada pesan "Benar" dan `materi[a.materi]` saat A3 terpicu.

---

## 8. Format data

### 8.1 `src/data/soal.json`

Array objek soal:

| Field | Tipe | Keterangan |
| --- | --- | --- |
| `id` | string | `S1`–`S8` (Python), `C1`–`C4` (C++) |
| `bahasa` | string? | `"cpp"` untuk C++; tidak ada = Python |
| `level` | 1–3 | level latihan |
| `konsep` | string | kunci konsep/miskonsepsi utama |
| `judul` | string | nama di dropdown |
| `tugas` | string | instruksi untuk siswa |
| `kode` | string | kode awal yang bermasalah |
| `kasus` | `[[stdin, output_harapan], ...]` | kasus uji; `output_harapan` dibandingkan setelah `trim()` |
| `petunjuk` | string[4] | petunjuk lokal tingkat 1–4 (fallback tanpa AI) |

### 8.2 `src/data/kuis.json`

| Field | Tipe | Keterangan |
| --- | --- | --- |
| `id` | string | `K1`–`K5` |
| `konsep` | string | konsep yang diukur |
| `soal` | string | teks soal |
| `opsi` | `[[teks, miskonsepsi|null], ...]` | opsi jawaban; opsi salah membawa kode miskonsepsi |
| `kunci` | number | indeks opsi benar |

### 8.3 Bentuk data hasil eksekusi (`r`)

| Field | Asal | Keterangan |
| --- | --- | --- |
| `output` | Pyodide / Wandbox | stdout (Python dipotong 4000 karakter) |
| `error` | Pyodide / Wandbox | `"<Jenis>: <pesan>"` atau teks error gcc; string kosong bila tidak ada |
| `baris` | Pyodide | nomor baris error (opsional) |
| `timeout` | `run()` / `runCpp()` | `true` bila melewati batas waktu |
| `masuk`, `harap` | `App.jalankan()` | ditambahkan pada kasus yang gagal |
| `jenis`, `miskonsepsi` | `classifyError()` | ditambahkan saat gagal |

---

## 9. Backend: Google Apps Script dan Google Sheets

### 9.1 Langkah aktivasi

1. Buat Google Spreadsheet baru.
2. Buka `script.google.com` → proyek baru → tempel isi `apps-script/Code.gs`.
3. Buka Project Settings → Script Properties, isi:
   - `GEMINI_KEY` — kunci API Gemini (Google AI Studio)
   - `SHEET_ID` — ID spreadsheet dari URL-nya
   - `GEMINI_MODEL` — nama model Gemini yang tersedia di akun (mis. `gemini-2.0-flash`)
4. Jalankan fungsi `setup()` sekali dari editor (membuat tiga sheet beserta header bila belum ada).
5. Deploy → New deployment → Web app: **Execute as: Me**, **Who has access: Anyone**. Salin URL `/exec`.
6. Isi `VITE_GAS_URL` di `.env` (lokal) dan di Environment variables Netlify. **Setiap mengubah `Code.gs`, deploy ulang** agar perubahan (termasuk prompt C++) berlaku.

### 9.2 Struktur sheet (`KOLOM` di Code.gs)

| Sheet | Kolom | Fungsi |
| --- | --- | --- |
| `log_interaksi` | `timestamp, session_id, profil_id, soal_id, jenis_error, konsep, level_petunjuk, jumlah_percobaan, hasil` | log latihan & petunjuk (`hasil` = `benar` / `salah` / `petunjuk` / `tanya`) |
| `log_kuis` | `timestamp, session_id, profil_id, soal_id, jawaban, benar, miskonsepsi_terpetakan` | hasil kuis diagnostik |
| `bank_soal` | `soal_id, level, konsep, teks_soal, kode_awal, kunci, pengecoh_dan_miskonsepsi` | bank soal untuk action `quiz` |

### 9.3 Kontrak endpoint

| Action | Input dari front-end | Output |
| --- | --- | --- |
| `hint` | `kode, bahasa, keluaran, jenis, level, konsep, riwayat` | `{ ok: true, teks }` |
| `feedback` | data hasil kuis/sesi | `{ ok: true, teks }` |
| `log` | `sheet, row` | `{ ok: true }` |
| `quiz` | `konsep` | `{ ok: true, soal: [[...], ...] }` |
| `stats` | — | `{ ok: true, konsep: { <konsep>: <jumlah salah> } }` |

---

## 10. Deploy ke Netlify

| Pengaturan | Nilai |
| --- | --- |
| Repository | GitHub |
| Build command | `npm run build` (sudah di `netlify.toml`) |
| Publish directory | `dist` |
| Environment variable | `VITE_GAS_URL` = URL Web App Apps Script |
| Deploy | otomatis setiap push |

---

## 11. Pengujian

`npm test` menjalankan `tests/logic.test.js` (Node test runner):

| Tes | Isi |
| --- | --- |
| `klasifikasi` | `=` di syarat if → `assign_vs_banding`; `range(` → `batas_range` |
| `klasifikasi C++` | `was not declared` → `NameError`; `expected ';'` → `struktur_blok`; `no match for 'operator+'` → `TypeError`; `if (nilai = 80)`; `for (...; i < n; ...)` → `batas_range`; timeout → `while_tanpa_pembaruan` |
| `data soal` | tiap soal punya 4 petunjuk, kasus uji berbentuk pasangan, field wajib lengkap; ada soal C++ |
| `A1 A2 A6` | `nextHint` tidak naik tanpa percobaan salah baru, naik sampai 4; `mintaJawaban`; `bocor` |
| `A3 A4 A5` | 3× miskonsepsi sama → materi + level turun; 3× benar tanpa petunjuk → level naik; `remedial` < 60% |

Skenario uji manual dengan profil simulasi (PRD bagian 11): S1–S8. S1–S5, S8 dapat dicoba langsung lewat dropdown soal; S6 (minta jawaban jadi) dan S7 (tiga miskonsepsi sama) diuji manual lewat chat dan pengulangan jawaban salah.

---

## 12. Batasan dan risiko yang diketahui

- **Status terhadap PRD** (belum lengkap):
  - F6: variasi soal Gemini belum dipakai; kuis memakai 5 soal lokal.
  - F7: ringkasan akhir sesi oleh AI belum ada.
  - F9: dashboard membaca data browser (`localStorage`), belum memanggil action `stats`.
  - F12: hanya pilihan profil dan soal skenario, belum otomatis per profil.
  - Materi prasyarat dan soal perlu diverifikasi guru.
- **Endpoint Apps Script terbuka** untuk siapa saja yang tahu URL-nya; pakai hanya untuk data simulasi (tanpa nama/identitas siswa).
- **C++ di luar cakupan PRD**: 4 soal `C1`–`C4` dikompilasi lewat API publik wandbox.org. Butuh internet, 3–12 detik per klik, tanpa jaminan kuota, dan kode C++ terkirim ke server pihak ketiga — jangan pakai untuk data pribadi. Soal `C4` (infinite loop) menunggu 12 detik sebelum dianggap timeout; proses di server Wandbox bisa masih berjalan sebentar setelahnya.
- **Kuis pilihan ganda** (`kuis.json`) masih berbahasa Python.
- **Pyodide** dimuat dari CDN setiap halaman dibuka (di-cache browser); tanpa internet tombol **Jalankan** untuk soal Python tidak aktif.
- **Tanpa `VITE_GAS_URL`**: petunjuk memakai teks lokal, tidak ada panggilan AI, log hanya di `localStorage`.
- **Prompt tutor C++** (`SISTEM.cpp` di `Code.gs`) hanya berlaku setelah `Code.gs` di-deploy ulang.
- Data siswa simulasi (P1–P6) tidak membuktikan efektivitas belajar nyata; lihat keterbatasan di PRD bagian 11.
