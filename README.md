<p align="center">
  <img src="docs/images/banner-debugbuddy.svg" alt="Banner DebugBuddy - Tutor Debugging Adaptif" width="100%" />
</p>

<h1 align="center">DebugBuddy</h1>

<p align="center">
  <strong>Tutor debugging adaptif untuk siswa kelas X SMA/SMK</strong><br/>
  Bahasa <b>C</b> (utama, Bab 2 Informatika Kelas X Edisi Revisi 2023) &amp; <b>Python</b> (pendamping)<br/>
  <em>Petunjuk bertingkat oleh aturan JavaScript deterministik + kalimat penjelasan dari Gemini AI.</em>
</p>

<p align="center">
  <a href="#2-galeri-tampilan">Galeri Tampilan</a> •
  <a href="#3-fitur-lengkap">Fitur Lengkap</a> •
  <a href="#4-arsitektur-sistem">Arsitektur</a> •
  <a href="#6-kurikulum-dan-daftar-soal">Kurikulum (72 Soal)</a> •
  <a href="#9-panduan-menjalankan-proyek">Cara Menjalankan</a> •
  <a href="#10-setup-login-google-apps-script-dan-sheets">Setup Backend</a>
</p>

---

## Daftar Isi

1. [Tentang DebugBuddy](#1-tentang-debugbuddy)
2. [Galeri Tampilan](#2-galeri-tampilan)
3. [Fitur Lengkap](#3-fitur-lengkap)
4. [Arsitektur Sistem](#4-arsitektur-sistem)
5. [Alur Belajar & Logika Pedagogis](#5-alur-belajar--logika-pedagogis)
6. [Kurikulum dan Daftar Soal](#6-kurikulum-dan-daftar-soal)
7. [Peran Pengguna & Mode Akses](#7-peran-pengguna--mode-akses)
8. [Struktur Folder Proyek](#8-struktur-folder-proyek)
9. [Panduan Menjalankan Proyek](#9-panduan-menjalankan-proyek)
10. [Setup Login Google, Apps Script, dan Sheets](#10-setup-login-google-apps-script-dan-sheets)
11. [Kontrak Backend (API Endpoint)](#11-kontrak-backend-api-endpoint)
12. [Penyimpanan Data, Privasi & Keamanan](#12-penyimpanan-data-privasi--keamanan)
13. [Deploy ke Netlify](#13-deploy-ke-netlify)
14. [Pengujian & Gerbang Kualitas](#14-pengujian--gerbang-kualitas)
15. [Aturan Inti & Batasan Proyek](#15-aturan-inti--batasan-proyek)
16. [Tanya Jawab & Pemecahan Masalah](#16-tanya-jawab--pemecahan-masalah)
17. [Kredit Aset & Istilah](#17-kredit-aset--istilah)

---

## 1. Tentang DebugBuddy

**DebugBuddy** adalah aplikasi web satu halaman (*Single Page Application*) yang dirancang sebagai **Asisten Belajar Cerdas (*Intelligent Learning Assistant*)** untuk UAS mata kuliah *Artificial Intelligence dalam Teknologi Pendidikan*.

Masalah yang diselesaikan:
- Siswa pemula sering bingung membaca pesan error dari *compiler* atau *interpreter*.
- Guru tidak selalu sempat membimbing 30–36 siswa satu per satu saat praktikum.
- Chat AI umum cenderung langsung memberi **jawaban jadi**, sehingga siswa tidak belajar menemukan kesalahan sendiri.
- Guru membutuhkan data ringkas tentang konsep apa yang paling sering salah di kelasnya.

Solusi DebugBuddy:
1. **Siswa menjalankan kode nyata** — Python lewat **Pyodide (WebAssembly)** di browser, C lewat **Wandbox API (`gcc-head-c`)**.
2. **Keputusan pedagogis diambil oleh kode JavaScript** — bukan diserahkan ke AI. Klasifikasi error, tangga petunjuk, adaptasi level (A1–A6), dan pencegahan kebocoran jawaban semuanya terukur dan bisa diuji.
3. **AI (Gemini) hanya merangkai kalimat penjelasan** yang ramah, merujuk keluaran eksekusi nyata, dan tidak pernah menerima identitas siswa.

| Komponen | Teknologi / Detail |
| --- | --- |
| Front-end | React 18, Vite 6, Tailwind CSS v4, `lucide-react` |
| Font lokal | Plus Jakarta Sans + Caveat (`public/fonts/`) |
| Bahasa pemrograman | **C** (utama, 8 topik / 39 soal) & **Python** (pendamping, 7 topik / 33 soal) |
| Eksekusi Python | Pyodide 0.26.4 (WebAssembly) di Web Worker (`public/py-worker.js`) |
| Eksekusi C | Wandbox API publik (`gcc-head-c`) via `runC()` di `src/components/CodeRunner.jsx` |
| Backend & AI | Google Apps Script (`apps-script/Code.gs`) + Gemini API |
| Autentikasi | Google Identity Services (OAuth 2.0) + `sesi_token` server |
| Basis data | Google Sheets (6 sheet) + salinan lokal `localStorage` / `sessionStorage` |
| Hosting | Netlify (`npm run build`, output `dist`) |
| Bahasa antarmuka | Bahasa Indonesia (sapaan *"kamu"*) |

### Dokumen Pendamping

- [PRD.md](PRD.md) — spesifikasi produk, aturan inti, dan rencana evaluasi.
- [DESIGN.md](DESIGN.md) — arah visual, palet warna, tipografi, dan pola komponen.
- [AGENTS.md](AGENTS.md) — aturan singkat untuk kontributor dan agen.
- [docs/rancangan-v2.md](docs/rancangan-v2.md) — rancangan lengkap fase 0–4.
- [docs/CREDITS.md](docs/CREDITS.md) — lisensi CC0 dan atribusi aset audio BGM/SFX.
- [docs/panduan-guru.md](docs/panduan-guru.md) — panduan khusus guru (**memuat kunci jawaban**, jangan diimpor ke aplikasi siswa).

---

## 2. Galeri Tampilan

### Beranda Desktop (1440 × 900)
Hero carousel menampilkan contoh nyata soal **C** dan **Python** dari `src/data/kurikulum.json`, lengkap dengan karakter **Adsa & Gita**, perbandingan keluaran, petunjuk awal, dan alur 3 langkah.

![Tampilan desktop beranda DebugBuddy](docs/images/hero-desktop.jpg)

### Tampilan Mobile (390 × 844) & Perbandingan Responsif

| Mobile (390 × 844) | Perbandingan Desktop vs Mobile |
| --- | --- |
| ![Tampilan mobile beranda DebugBuddy](docs/images/hero-mobile.jpg) | ![Perbandingan responsif desktop dan mobile DebugBuddy](docs/images/overview-responsive.jpg) |

---

## 3. Fitur Lengkap

Seluruh fase rencana v2 (Fase 0 sampai 4) serta pembaruan Ruang Mengajar, Asisten AI Guru, AnimasiAlur, dan Kuis interaktif sudah terimplementasi di kode.

| Area | Fitur Utama | File Terkait |
| --- | --- | --- |
| **Beranda & Panduan** | Hero carousel C/Python (auto-geser 8 detik, panah, titik, swipe, keyboard), karakter Adsa & Gita, tombol **Buku panduan** (dialog), panduan 4 langkah di tab Latihan. | `Hero.jsx`, `BukuPanduan.jsx`, `Panduan.jsx`, `Adsa.jsx`, `Gita.jsx` |
| **Alur Belajar & Materi** | Pilih kelas (X aktif; XI/XII *Segera hadir*), pilih bahasa (C/Python), 15 topik sesuai buku resmi, rujukan halaman, contoh kode, dan 2 soal cek paham per topik. | `Belajar.jsx`, `Materi.jsx`, `src/data/kurikulum.json`, `src/data/topik/` |
| **Animasi Alur Kode** | Visualisasi eksekusi kode langkah demi langkah (*Putar / Jeda / Maju / Mundur / Ulang*) menampilkan baris aktif, narasi, kotak memori variabel, dan layar keluaran. | `AnimasiAlur.jsx`, `src/data/animasiAlur.js` |
| **Editor & Runner Kode** | Pewarnaan sintaks C/Python (Dracula-style), gutter nomor baris, **penanda baris error otomatis**, perbandingan keluaran dua kolom, fitur **Tebak Baris**, dan pesan ramah dari `errorRamah.json`. | `CodeEditor.jsx`, `CodeRunner.jsx`, `highlight.js`, `latihan.js`, `errorRamah.json` |
| **Telusur Kode Python** | Panel *Trace* langkah demi langkah berbasis `sys.settrace` di Pyodide untuk melihat perubahan nilai variabel per baris. | `TracePanel.jsx`, `public/py-worker.js` |
| **Tutor Chat (Adsa)** | Petunjuk bertingkat **Level 1–3**, tanya jawab AI berbasis keluaran nyata, penjaga kebocoran `bocor()`, dan penolakan permintaan jawaban jadi (aturan A6). | `TutorChat.jsx`, `hintLadder.js`, `tanya.js`, `classifyError.js` |
| **Kuis Interaktif** | Mode **Santai** & **Tantangan** (timer 20 detik, 3 nyawa, streak ×2 mulai 3 benar beruntun, bantuan eliminasi 1 opsi salah, simpan skor tertinggi di `localStorage`). | `Quiz.jsx`, `src/data/kuis.json`, `misconceptions.json` |
| **Login Google & Peran** | Login Google Identity Services (OAuth 2.0), verifikasi server, `sesi_token` di `sessionStorage`, persetujuan profil + `kode_kelas`, serta **Mode Demo** otomatis jika `.env` kosong. | `LoginGate.jsx`, `src/api.js`, `privasi.js` |
| **Dashboard Guru** | Ringkasan metrik kelas dari Google Sheets (atau `localStorage` pada mode demo), grafik batang error per topik, filter kelas/topik/tanggal, rincian per siswa, dan **3 unduhan CSV rapi**. | `TeacherDashboard.jsx`, `src/logic/csv.js` |
| **Ruang Mengajar Guru** | Baca materi per topik dengan indikator jumlah error kelas, tautan cepat ke **PDF buku resmi Kemendikdasmen** dan **Katalog SIBI**, serta pratinjau halaman buku. | `PustakaGuru.jsx` |
| **Asisten AI Guru** | Panel chat AI khusus guru yang tersambung dengan topik aktif dan ringkasan error kelas **secara anonim** (tanpa nama/email/ID siswa). | `AsistenGuru.jsx`, `apps-script/Code.gs` (`chat_guru`) |
| **Audio BGM & SFX** | Musik latar dan efek suara CC0 di `public/audio/` dengan panel 3 slider (utama, musik, efek) + tombol bisu, tersimpan di `localStorage`, dilengkapi cadangan sintesis Web Audio. | `AudioPanel.jsx`, `src/audio.js`, `docs/CREDITS.md` |

> **Catatan penting:** `src/data/prompts/tutor.txt` hanya salinan acuan. Prompt sistem yang benar-benar dipakai saat runtime berada di `apps-script/Code.gs` (`SISTEM.c` dan `SISTEM.python`).

---

## 4. Arsitektur Sistem

![Diagram Arsitektur Sistem DebugBuddy](docs/images/arsitektur-sistem.svg)

### Pembagian Tanggung Jawab

| Lapisan | Tanggung Jawab | Batasan Ketat |
| --- | --- | --- |
| **Browser (React + JS)** | Render UI, eksekusi Python (Pyodide), panggil Wandbox (C), klasifikasi error, aturan A1–A6, filter kebocoran jawaban, log lokal. | **Tidak boleh** menyimpan kunci Gemini atau menentukan peran user sendiri. |
| **Google Apps Script** | Verifikasi ID token Google, manajemen `sesi_token`, filter privasi `susunPayloadGemini()`, batas laju hint (`cekBatasHint`), baca/tulis Sheets. | **Tidak boleh** mengambil keputusan adaptasi pedagogis A1–A6. |
| **Gemini API** | Merangkai kalimat petunjuk tutor C/Python dan menjawab diskusi guru dari ringkasan anonim. | **Tidak pernah** menerima nama, email, atau `user_id` siswa. |
| **Google Sheets** | Menyimpan data `pengguna`, `kelas`, `kemajuan`, `log_interaksi`, `log_kuis`, dan `bank_soal`. | Nama & email **hanya** ada di sheet `pengguna`. |
| **Pyodide / Wandbox** | Menjalankan kode Python (lokal di Web Worker) dan kode C (via internet). | Tidak menerima data identitas siswa. |

---

## 5. Alur Belajar & Logika Pedagogis

![Alur Belajar Siswa dan Tangga Petunjuk Adaptif](docs/images/alur-belajar-adaptif.svg)

### Aturan Adaptasi (A1–A6)

Semua keputusan adaptasi dijalankan secara deterministik oleh JavaScript di `src/logic/`:

| Kode | Kondisi | Keputusan Sistem | Lokasi Kode |
| --- | --- | --- | --- |
| **A1** | Siswa masih mendapat error yang sama / butuh bantuan lanjutan | Naikkan tingkat petunjuk (`1 → 2 → 3`) | `hintLadder.js` (`nextHint`) |
| **A2** | Petunjuk sudah mencapai Level 3 | Tetap di Level 3 (tidak pernah membocorkan kunci) | `hintLadder.js` (`nextHint`) |
| **A3** | Siswa salah berulang pada konsep yang sama | Tampilkan **kartu materi prasyarat** dari `misconceptions.json` | `adaptRules.js` (`salah`) |
| **A4** | Siswa berhasil lolos dengan cepat | Naikkan level tantangan soal berikutnya | `adaptRules.js` (`benar`) |
| **A5** | Skor kuis diagnostik rendah pada miskonsepsi tertentu | Berikan rekomendasi **topik remedial** | `adaptRules.js` (`remedial`) |
| **A6** | Siswa meminta jawaban jadi / kode perbaikan lengkap | **Tolak dengan sopan** dan arahkan kembali ke petunjuk | `hintLadder.js` (`mintaJawaban`), `tanya.js` |

### Klasifikasi Error (`src/logic/classifyError.js`)

| Jenis Error | Contoh Penyebab Umum | Kode Miskonsepsi |
| --- | --- | --- |
| `SyntaxError` | Titik koma (`;`) hilang di C, titik dua (`:`) hilang di Python, indentasi salah | `struktur_blok` |
| `NameError` | Variabel belum dideklarasikan atau salah ketik nama | `variabel_belum_dibuat` |
| `TypeError` | `input()` (teks) dijumlahkan langsung dengan angka | `input_teks` |
| Logika kondisi | Memakai `=` (penugasan) padahal seharusnya `==` (perbandingan) | `assign_vs_banding` |
| *Off-by-one* | `i < n` atau `range(1, n)` padahal perlu sampai `n` | `batas_range` |
| *Infinite loop* | Variabel perulangan `while` tidak diperbarui hingga waktu habis | `while_tanpa_pembaruan` |

### Penjaga Kebocoran Jawaban (`bocor()`)

Sebelum teks petunjuk dari Gemini ditampilkan ke siswa, `src/logic/hintLadder.js` memeriksa apakah respons mengandung pola kode perbaikan lengkap. Jika terdeteksi bocor, sistem otomatis memakai petunjuk lokal yang aman dari data soal.

---

## 6. Kurikulum dan Daftar Soal

Total saat ini: **15 topik aktif (Kelas X)** dan **72 soal latihan** (ditambah **5 soal kuis diagnostik** di `src/data/kuis.json`). Kelas XI dan XII ditampilkan sebagai *Segera hadir*.

### Bahasa C — Utama (8 Topik, 39 Soal)

| Kode | Topik | Jumlah Soal | Rujukan Buku Resmi Informatika Kelas X (Rev. 2023) |
| --- | --- | :---: | --- |
| `c1` | Struktur program dan `printf` | 4 | Bab 2 B, contoh program C, hlm. 55–56 |
| `c2` | Variabel, tipe data, dan ekspresi | 6 | Bab 2 B.2, hlm. 47–51 |
| `c3` | Masukan dengan `scanf` | 5 | Bab 2 B.2 & Aktivitas 10.2-04-U, hlm. 51–52, 56 |
| `c4` | Operator relasional dan logika | 4 | Bab 2 B.2, Tabel 2.10, hlm. 51 |
| `c5` | Percabangan `if-else` | 6 | Bab 2 B.3, hlm. 53–56; Aktivitas 10.2-05-U, hlm. 59–62 |
| `c6` | `switch-case` dan percabangan bersarang | 4 | Bab 2 B.3 b dan c, hlm. 57–58 |
| `c7` | Perulangan | 6 | Bab 2 B.4, hlm. 62–72 |
| `c8` | Fungsi | 4 | Bab 2 B.5, hlm. 73–78 |
| | **Subtotal C** | **39** | |

### Bahasa Python — Pendamping (7 Topik, 33 Soal)

| Kode | Topik | Jumlah Soal | Rujukan Buku Resmi Informatika Kelas X (Rev. 2023) |
| --- | --- | :---: | --- |
| `py1` | `print` dan error dasar | 4 | Bab 1 B, Aktivitas 10.1-03-P, hlm. 9–10 |
| `py2` | Variabel, tipe data, `input`, dan ekspresi | 6 | Bab 2 B.2 (padanan C), hlm. 47–51 |
| `py3` | Percabangan | 6 | Bab 2 B.3 (padanan C), hlm. 53–58 |
| `py4` | Perulangan `for` | 5 | Bab 2 B.4 (padanan C), hlm. 62–72 |
| `py5` | Perulangan `while` | 5 | Bab 2 B.4 (padanan C), hlm. 62–72 |
| `py6` | Fungsi | 4 | Bab 2 B.5 (padanan C), hlm. 73–78 |
| `py7` | List sederhana (pengayaan) | 3 | Pengayaan; padanan Bab 2 B.2 dan B.4, hlm. 47–51, 62–72 |
| | **Subtotal Python** | **33** | |

> **Solusi referensi** untuk ke-72 soal disimpan di `tools/solusi/` (`.c` dan `.py`) dan **tidak pernah dibundel** ke dalam `src/` atau `public/`.

---

## 7. Peran Pengguna & Mode Akses

![Pembagian Peran Siswa, Guru, dan Dev](docs/images/peran-dan-fitur.svg)

Peran (`siswa`, `guru`, `dev`) ditentukan **sepenuhnya oleh server** dari sheet `pengguna`. Tidak ada tombol atau API untuk mengubah peran dari browser.

### Mode Demo vs Mode Terhubung

| Kondisi `.env` | Perilaku Aplikasi |
| --- | --- |
| `VITE_GAS_URL` atau `VITE_GOOGLE_CLIENT_ID` **kosong** | **Mode Demo aktif otomatis** tanpa wajib login. Semua latihan, materi, animasi, kuis, dan audio tetap berjalan; log disimpan di `localStorage`; petunjuk memakai fallback lokal. |
| Keduanya **diisi lengkap** | **Mode Terhubung aktif.** Wajib login Google; kemajuan tersinkron lintas perangkat via Sheets; tutor & Asisten AI Guru memanggil Gemini; Dashboard Guru membaca data kelas dari server. |

---

## 8. Struktur Folder Proyek

```text
debugbuddy/
├─ index.html                       Halaman tunggal, mount #root
├─ vite.config.js                   Konfigurasi React + Tailwind v4 Vite
├─ netlify.toml                     Konfigurasi deploy Netlify (dist/)
├─ package.json                     Skrip: dev, build, test
├─ .env.example                     Contoh variabel lingkungan front-end
├─ README.md                        Dokumentasi utama ini
├─ PRD.md                           Spesifikasi produk & aturan inti
├─ DESIGN.md                        Sistem desain, warna, tipografi
├─ AGENTS.md                        Catatan aturan untuk agen/kontributor
├─ apps-script/
│  └─ Code.gs                       Backend Web App: auth, Gemini, Sheets, CSV, AI Guru
├─ docs/
│  ├─ CREDITS.md                    Lisensi & kredit aset audio CC0
│  ├─ panduan-guru.md               Panduan guru & kunci jawaban (PRIVAT, jangan diimpor!)
│  ├─ rancangan-v2.md               Rancangan teknis fase 0–4
│  ├─ images/                       Banner, tangkapan layar, & diagram SVG untuk README
│  └─ tangkapan-layar/              Arsip perbandingan tampilan fase 0
├─ public/
│  ├─ py-worker.js                  Web Worker Pyodide + pelacak sys.settrace
│  ├─ audio/                        BGM (bgm.mp3) & SFX (sfx/*.ogg) berlisensi CC0
│  └─ fonts/                        Font lokal Plus Jakarta Sans & Caveat
├─ src/
│  ├─ main.jsx                      Titik masuk React
│  ├─ App.jsx                       State utama, header, navigasi tab, alur latihan
│  ├─ api.js                        Pemanggil Apps Script, sesi_token, draf kode, log
│  ├─ audio.js                      Pengelola volume BGM/SFX & cadangan sintesis Web Audio
│  ├─ styles.css                    Tailwind v4 + token warna + animasi
│  ├─ components/
│  │  ├─ Hero.jsx                   Beranda + hero carousel C/Python
│  │  ├─ BukuPanduan.jsx            Dialog buku panduan siswa
│  │  ├─ Panduan.jsx                Panduan awal 4 langkah
│  │  ├─ LoginGate.jsx              Kartu login Google & persetujuan kelas
│  │  ├─ Belajar.jsx                Pemilih kelas, bahasa, topik, & daftar soal
│  │  ├─ Materi.jsx                 Halaman materi, contoh kode, cek paham
│  │  ├─ AnimasiAlur.jsx            Simulasi eksekusi kode langkah demi langkah
│  │  ├─ CodeEditor.jsx             Editor kode + highlight + penanda baris + tebak baris
│  │  ├─ CodeRunner.jsx             Runner Python (worker) & C (Wandbox API)
│  │  ├─ TracePanel.jsx             Panel telusur variabel Python (sys.settrace)
│  │  ├─ TutorChat.jsx              Panel chat tutor Adsa + tangga petunjuk
│  │  ├─ Quiz.jsx                   Kuis interaktif (Santai & Tantangan)
│  │  ├─ TeacherDashboard.jsx       Dashboard analitik guru + filter + ekspor 3 CSV
│  │  ├─ PustakaGuru.jsx            Ruang Mengajar guru + tautan PDF resmi
│  │  ├─ AsistenGuru.jsx            Chatbot AI khusus guru (ringkasan anonim)
│  │  ├─ AudioPanel.jsx             Popover kontrol volume & bisu
│  │  ├─ Pilih.jsx                  Dropdown kustom (inline & popover)
│  │  ├─ Adsa.jsx / Gita.jsx        Ilustrasi SVG karakter tutor (4 ekspresi)
│  │  └─ Ikon.jsx                   Ikon SVG inline
│  ├─ logic/
│  │  ├─ classifyError.js           Klasifikasi error Python & C (gcc)
│  │  ├─ hintLadder.js              nextHint, mintaJawaban, bocor()
│  │  ├─ adaptRules.js              Aturan adaptasi A3, A4, A5
│  │  ├─ tanya.js                   Perencanaan & perapian pertanyaan siswa
│  │  ├─ latihan.js                 Penanda baris error, tebak baris, bandingkan output
│  │  ├─ highlight.js               Tokenizer syntax highlight Python & C
│  │  ├─ kemajuan.js                Simpan/muat kemajuan belajar lokal
│  │  ├─ privasi.js                 Sanitasi payload Gemini & aturan peran
│  │  └─ csv.js                     Ringkasan siswa & generator 3 jenis CSV
│  └─ data/
│     ├─ kurikulum.json             Daftar kelas, bahasa, dan contoh hero carousel
│     ├─ bahasa.js                  Helper penggabungan metadata bahasa
│     ├─ topik.js                   Loader otomatis semua file topik via import.meta.glob
│     ├─ topik/{c,python}/*.json    15 topik + materi + 72 soal latihan
│     ├─ animasiAlur.js             Data skenario animasi alur eksekusi
│     ├─ errorRamah.json            Terjemahan pesan error ramah untuk pemula
│     ├─ kuis.json                  5 soal kuis diagnostik
│     ├─ misconceptions.json        Kartu materi prasyarat per miskonsepsi
│     └─ prompts/tutor.txt          Salinan acuan prompt (tidak dibaca runtime)
├─ tools/
│  └─ solusi/                       72 solusi referensi (.c / .py) khusus pengujian
└─ tests/
   ├─ audio.test.js                 Uji preferensi audio
   ├─ bahasa.test.js                Uji penggabungan data bahasa
   ├─ csv.test.js                   Uji ringkasan siswa & pembuatan CSV
   ├─ highlight.test.js             Uji tokenizer syntax highlight C/Python
   ├─ latihan.test.js               Uji parse lokasi error, tebak baris, bandingkan output
   ├─ logic.test.js                 Uji klasifikasi error, kemajuan, & aturan A1–A6
   ├─ privasi.test.js               Uji sanitasi payload Gemini & peran
   ├─ soal.test.js                  Gerbang kualitas 72 soal (gagal awal, solusi lolos, anti-bocor)
   └─ tanya.test.js                 Uji perencanaan tanya-jawab tutor
```

---

## 9. Panduan Menjalankan Proyek

### Prasyarat

- **Node.js** versi 18+ (disarankan Node 20–24) dan **npm**.
- Koneksi internet (dibutuhkan untuk mengunduh Pyodide dari CDN pertama kali dan memanggil API Wandbox saat menjalankan kode C).

### Langkah Cepat (Mode Demo — Tanpa Backend)

```bash
# 1. Masuk ke folder proyek
cd debugbuddy

# 2. Pasang dependensi
npm install

# 3. Salin contoh environment (opsional, biarkan kosong untuk Mode Demo)
cp .env.example .env

# 4. Jalankan server pengembangan
npm run dev
```

Buka URL yang tampil di terminal (biasanya `http://localhost:5173`).

### Perintah yang Tersedia

| Perintah | Fungsi |
| --- | --- |
| `npm run dev` | Menjalankan server pengembangan Vite dengan hot reload |
| `npm run build` | Mem-build aplikasi ke folder `dist/` untuk produksi |
| `npm test` | Menjalankan seluruh unit test di `tests/*.test.js` (memakai `node --test`) |

---

## 10. Setup Login Google, Apps Script, dan Sheets

Ikuti 6 langkah ini jika ingin mengaktifkan **login Google, Gemini AI, penyimpanan lintas perangkat, dan Dashboard Guru berbasis server**.

### Langkah 1 — Buat OAuth 2.0 Client ID (Google Cloud Console)
1. Buka Google Cloud Console → *APIs & Services* → *Credentials*.
2. Buat **OAuth 2.0 Client ID** bertipe *Web application*.
3. Tambahkan *Authorized JavaScript origins*:
   - `http://localhost:5173`
   - Domain produksi Netlify Anda (mis. `https://nama-app.netlify.app`)

### Langkah 2 — Atur OAuth Consent Screen
1. Isi informasi dasar aplikasi dengan scope `openid`, `email`, dan `profile`.
2. Ubah status publikasi dari *Testing* ke **Production** sebelum dipakai oleh siswa agar semua akun Google bisa masuk.

### Langkah 3 — Siapkan Google Sheets & Apps Script
1. Buat file Google Sheets baru, catat **ID spreadsheet** dari URL-nya.
2. Buka *Extensions* → *Apps Script*, lalu tempel isi file `apps-script/Code.gs`.
3. Buka *Project Settings* → **Script Properties**, tambahkan:

| Kunci | Nilai | Wajib? |
| --- | --- | :---: |
| `GEMINI_KEY` | API key dari Google AI Studio | Ya |
| `GEMINI_MODEL` | Nama model Gemini (mis. `gemini-2.0-flash`) | Ya |
| `SHEET_ID` | ID Google Sheets | Ya |
| `GOOGLE_CLIENT_ID` | Sama persis dengan `VITE_GOOGLE_CLIENT_ID` | Ya |
| `DOMAIN_DIIZINKAN` | Batasi domain email (mis. `sekolah.sch.id`) | Opsional |

### Langkah 4 — Jalankan `setup()` & Deploy Web App
1. Di editor Apps Script, jalankan fungsi **`setup()`** sekali. Ini otomatis membuat 6 sheet:
   - `pengguna`, `kelas`, `kemajuan`, `log_interaksi`, `log_kuis`, dan `bank_soal`.
2. Klik *Deploy* → *New deployment* → pilih *Web app*:
   - **Execute as:** `Me`
   - **Who has access:** `Anyone`
3. Salin URL Web App yang berakhiran `/exec`.

### Langkah 5 — Isi `.env` di Front-end
```env
VITE_GAS_URL=https://script.google.com/macros/s/XXXX/exec
VITE_GOOGLE_CLIENT_ID=1234567890-xxxxx.apps.googleusercontent.com
```
Restart `npm run dev` (atau deploy ulang di Netlify) setelah mengubah `.env`.

### Langkah 6 — Tambahkan Akun Guru & Kode Kelas (Khusus Dev)
1. Di sheet **`kelas`**, tambahkan baris: `kode_kelas`, `nama_kelas`, `email_guru`.
2. Di sheet **`pengguna`**, ubah kolom `peran` menjadi `guru` untuk email guru (atau `dev` untuk akun pengembang).

---

## 11. Kontrak Backend (API Endpoint)

Front-end selalu mengirim `POST` ke `VITE_GAS_URL` dengan `Content-Type: text/plain` (untuk menghindari *preflight* CORS) berisi JSON `{ action, sesi_token, ... }`.

| `action` | Memerlukan Token? | Peran | Fungsi |
| --- | :---: | --- | --- |
| `masuk` | Tidak (`id_token`) | Semua | Verifikasi ID token Google (`aud`, `iss`, `exp`, `email_verified`), kembalikan `sesi_token` & `profil` |
| `keluar` | Ya | Semua | Cabut `sesi_token` dari `CacheService` di server |
| `profil` | Ya | Semua | Simpan `kelas` & `kode_kelas` setelah persetujuan awal |
| `kemajuan_baca` | Ya | Semua | Ambil progres soal user dari sheet `kemajuan` |
| `kemajuan_simpan` | Ya | Semua | Simpan progres soal user ke sheet `kemajuan` (allowlist `status`, `soal_id`, batas angka) |
| `hint` | Ya | Semua | Minta petunjuk bertingkat ke Gemini (`cekBatasHint` + `LockService`, filter privasi, `bocorKode`) |
| `feedback` | Ya | Semua | Minta umpan balik AI atas keluaran kode nyata (`bocorKode` server-side) |
| `log` | Ya | Semua | Tambah baris ke `log_interaksi` atau `log_kuis` (allowlist `hasil`) |
| `quiz` | Ya | Semua | Baca cadangan soal dari `bank_soal` (null-safe jika sheet belum ada) |
| `chat_guru` | Ya | `guru` / `dev` | Asisten AI Guru memakai ringkasan error kelas **anonim** + konteks topik |
| `stats` | Ya | `guru` / `dev` | Agregasi data kelas untuk grafik Dashboard Guru |
| `daftar_siswa` | Ya | `guru` / `dev` | Daftar kemajuan siswa dalam kelas guru terkait |
| `ekspor` | Ya | `guru` / `dev` | Unduh CSV rapi (interaksi, kuis, atau ringkasan) |

---

## 12. Penyimpanan Data, Privasi & Keamanan

### Penyimpanan di Browser

| Storage | Kunci | Isi |
| --- | --- | --- |
| `sessionStorage` | `db-sesi-token` | Token sesi login aktif (hilang saat tab ditutup) |
| `sessionStorage` | `db-profil-akun` | Info profil tampilan sesi |
| `sessionStorage` | `db-draf-kode` | Draf kode yang sedang ditulis siswa per `soalId` |
| `localStorage` | `db-log` | Salinan log interaksi & kuis lokal (untuk mode demo & cadangan) |
| `localStorage` | `db-audio` | Preferensi volume utama, musik, efek, dan status bisu |
| `localStorage` | `db-kuis-best-v1` | Skor tertinggi Kuis mode Tantangan |

### Jaminan Privasi

- `susunPayloadGemini()` di `apps-script/Code.gs` **membuang** seluruh field identitas (`nama`, `email`, `user_id`, token) sebelum memanggil Gemini.
- Di Google Sheets, nama dan email **hanya** tersimpan di sheet `pengguna`. Sheet `kemajuan`, `log_interaksi`, dan `log_kuis` hanya memakai `user_id` acak.
- Asisten AI Guru (`chat_guru`) hanya menerima agregat/ringkasan anonim kelas.
- Siswa tetap diimbau tidak menuliskan nama asli atau data pribadi di dalam isi kode atau pertanyaan chat.

### Pengamanan yang Sudah Diterapkan

![Lapisan Keamanan dan Status Audit DebugBuddy](docs/images/keamanan-debugbuddy.svg)

- **Akses guru *fail-closed*:** hanya peran `dev` yang dapat melihat seluruh siswa. Akun `guru` tanpa pemetaan `kode_kelas` di sheet `kelas` otomatis menerima daftar kosong (`kumpulkanDataGuru()` di `apps-script/Code.gs`).
- **Validasi token Google ketat:** `verifikasiIdToken()` memeriksa `aud`, `iss` (`accounts.google.com`), `exp`, `email_verified`, serta opsional `DOMAIN_DIIZINKAN`.
- **Pencabutan sesi & pembersihan lokal:** tombol **Keluar** memanggil `action: 'keluar'` untuk menghapus token di `CacheService` (`src/api.js`), sekaligus membersihkan `db-draf-kode` dan `db-log` dari browser.
- **Rate limit tahan *race condition*:** `cekBatasHint()` memakai `LockService.getScriptLock()` dengan jendela tetap (maks. 30 permintaan AI / 10 menit per user).
- **Penjaga kebocoran AI di server & klien:** `bocorKode()` di `Code.gs` dan `bocor()` di `src/logic/hintLadder.js` menyaring potongan kode pada petunjuk tingkat 1–3.
- **Validasi allowlist & error generik:** `simpanKemajuan()` dan `log` memvalidasi `status`, `hasil`, pola `soal_id`, serta batas angka; endpoint `quiz` *null-safe*; blok `catch` mengembalikan pesan error generik tanpa membocorkan detail internal.
- **Anti *formula injection* & XSS:** `amanSel()` (`Code.gs`) dan `lindungiRumus()` (`src/logic/csv.js`) mengamankan ekspor CSV/Sheets; tidak ada `dangerouslySetInnerHTML`, `eval()`, atau `new Function()` di `src/` maupun `public/`.

### Hal Keamanan yang Masih Perlu Diperhatikan

| Prioritas | Area | Catatan Tindak Lanjut |
| --- | --- | --- |
| Tinggi (jika publik) | `docs/panduan-guru.md` & `tools/solusi/` | Pastikan repo GitHub **private** dan pindahkan panduan guru ke Google Docs privat. |
| Sedang | `netlify.toml` | Tambahkan *security headers* (`Content-Security-Policy`, `X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy`). |
| Sedang | `log`, `kemajuan_simpan`, `profil` | Tambahkan *rate limit* untuk mencegah spam baris Sheets atau tebak `kode_kelas`. |
| Sedang | Pencabutan peran | Sesi cache berlaku 6 jam; penurunan peran `guru → siswa` baru berlaku setelah sesi habis atau logout. |
| Rendah | `py-worker.js` & `runC` | Pyodide dimuat dari CDN jsDelivr tanpa SRI; kode C dikirim ke `wandbox.org`. |

### Skill Keamanan Proyek (`.agents/skills/`)

Repositori ini juga menyertakan **39 skill keamanan siber** (`01-recon-osint` hingga `39-security-report-qa`) dari `Masriyan/Claude-Code-CyberSecurity-Skill` di dalam `.agents/skills/`. Skill yang paling relevan untuk audit DebugBuddy antara lain: `09-web-security`, `16-ai-llm-security`, `28-identity-access-review`, `29-secret-rotation-review`, `36-data-retention-audit`, dan `38-threat-model-review`.

> **Penting:** setelah mengubah `apps-script/Code.gs`, selalu lakukan **Deploy → Manage deployments → Edit → New version** agar perbaikan aktif di server.

---

## 13. Deploy ke Netlify

Proyek sudah menyertakan [netlify.toml](netlify.toml) dengan konfigurasi:
- **Build command:** `npm run build`
- **Publish directory:** `dist`

Langkah deploy:
1. Hubungkan repositori GitHub (disarankan **private**) ke Netlify.
2. Pada menu *Site configuration* → *Environment variables*, tambahkan:
   - `VITE_GAS_URL`
   - `VITE_GOOGLE_CLIENT_ID`
3. Tambahkan domain Netlify ke *Authorized JavaScript origins* di Google Cloud Console.
4. Trigger deploy dan pastikan aplikasi dapat login serta menjalankan kode C & Python.

---

## 14. Pengujian & Gerbang Kualitas

Jalankan pengujian otomatis dengan:

```bash
npm test
```

Suite uji (`tests/*.test.js`) menggunakan `node --test`:
- `logic.test.js` — klasifikasi error Python & C, kemajuan topik, aturan A1–A6.
- `soal.test.js` — gerbang kualitas untuk seluruh **72 soal** (kode awal gagal, solusi referensi di `tools/solusi/` lolos, petunjuk lolos `bocor()`).
- `latihan.test.js` — parse lokasi error Python/C, penilaian tebak baris, perbandingan keluaran, isi `errorRamah.json`.
- `privasi.test.js` — `susunPayloadGemini()`, aturan peran, `idLogUji()`, penggabungan kemajuan.
- `csv.test.js` — `ringkasSiswa`, `saringBaris`, dan pembuat CSV rapi.
- `highlight.test.js` — keutuhan teks pada tokenizer syntax highlight Python dan C.
- `tanya.test.js` — perencanaan pertanyaan dan balasan tutor.
- `audio.test.js` & `bahasa.test.js` — preferensi audio dan penggabungan metadata bahasa.

> **Catatan:** Uji eksekusi C di `soal.test.js` membutuhkan koneksi internet ke Wandbox API (kecuali bila compiler lokal tersedia).

---

## 15. Aturan Inti & Batasan Proyek

Aturan yang **tidak boleh dilanggar** (sesuai [PRD.md](PRD.md) bagian 5 dan [AGENTS.md](AGENTS.md)):

1. Petunjuk tingkat 1–3 **tidak boleh** memuat kode perbaikan lengkap.
2. Penjelasan AI **harus merujuk keluaran eksekusi nyata** yang dikirim sistem, bukan menebak.
3. Keputusan adaptasi **A1–A6 diambil oleh JavaScript** di `src/logic/`, bukan oleh Gemini.
4. Identitas siswa (nama, email, `user_id`) **tidak pernah** dikirim ke Gemini.
5. Solusi referensi dan kunci jawaban **tidak boleh** ada di `src/` atau `public/` (hanya di `tools/solusi/`).
6. Peran pengguna (`siswa`, `guru`, `dev`) ditentukan **server** dari sheet `pengguna`.

Batasan yang perlu diketahui:
- Eksekusi **C** membutuhkan akses internet ke API publik Wandbox.
- Pemuatan pertama **Python (Pyodide)** membutuhkan unduhan WebAssembly dari CDN.
- File `docs/panduan-guru.md` memuat kunci jawaban; pastikan repositori GitHub bersifat **private** dan pindahkan ke Google Docs privat sebelum rilis kelas.
- Seluruh 72 soal disarankan tetap ditinjau ulang oleh guru pengampu sebelum dipakai di kelas nyata.

---

## 16. Tanya Jawab & Pemecahan Masalah

<details>
<summary><b>Kenapa tombol Login Google tidak muncul?</b></summary>

Pastikan `VITE_GOOGLE_CLIENT_ID` sudah diisi di `.env` dan server dev sudah di-restart. Jika memang sengaja kosong, DebugBuddy berjalan dalam **Mode Demo** tanpa login. Pastikan juga `http://localhost:5173` sudah terdaftar di *Authorized JavaScript origins* Google Cloud Console.
</details>

<details>
<summary><b>Kenapa kode C gagal dijalankan / timeout?</b></summary>

Kode C dikompilasi menggunakan layanan eksternal Wandbox (`gcc-head-c`). Pastikan komputer/jaringan siswa memiliki koneksi internet dan tidak memblokir domain `wandbox.org`.
</details>

<details>
<summary><b>Kenapa petunjuk AI tidak merespons dan kembali ke teks lokal?</b></summary>

Itu adalah perilaku *graceful fallback* yang disengaja. Kemungkinan `VITE_GAS_URL` kosong, kuota Gemini sedang habis, atau `cekBatasHint()` di Apps Script sedang membatasi permintaan beruntun. Periksa log eksekusi di dashboard Google Apps Script.
</details>

<details>
<summary><b>Bagaimana cara membuat akun Guru?</b></summary>

Tidak ada menu ubah peran di aplikasi demi keamanan. Pengembang (`dev`) harus menambahkan atau mengubah nilai kolom `peran` menjadi `guru` di sheet `pengguna`, dan mengisi `email_guru` yang cocok di sheet `kelas`.
</details>

<details>
<summary><b>Saya sudah mengubah prompt di <code>src/data/prompts/tutor.txt</code>, kok tidak berubah?</b></summary>

File tersebut hanya salinan dokumentasi. Prompt aktif berada di `apps-script/Code.gs` pada objek `SISTEM.c` dan `SISTEM.python`. Setelah mengubah `Code.gs`, lakukan **Deploy → Manage deployments → Edit → New version**.
</details>

---

## 17. Kredit Aset & Istilah

### Kredit Audio (CC0 1.0 — Domain Publik)
Rincian lengkap ada di [docs/CREDITS.md](docs/CREDITS.md).
- **Musik latar (`bgm.mp3`):** *Calm Loop* oleh **wipics** (OpenGameArt, CC0 1.0).
- **Efek suara (`sfx/*.ogg`):** paket *Interface Sounds 1.0* oleh **Kenney** (CC0 1.0).

### Daftar Istilah Ringkas

| Istilah | Arti |
| --- | --- |
| **Pyodide** | Python yang dijalankan langsung di dalam browser memakai WebAssembly. |
| **Wandbox** | Layanan API kompilasi kode online yang dipakai untuk menjalankan bahasa C. |
| **Tangga Petunjuk** | Sistem bantuan bertingkat (Level 1 → 2 → 3) agar siswa tetap berpikir mandiri. |
| **Miskonsepsi** | Kesalahan pemahaman konsep yang berulang (mis. `=` dianggap sama dengan `==`). |
| **Trace / Telusur** | Menjalankan kode baris demi baris sambil melihat perubahan nilai variabel. |
| **Mode Demo** | Mode otomatis tanpa login dan tanpa backend saat `.env` belum dikonfigurasi. |

---

<p align="center">
  Dibuat untuk UAS <b>Artificial Intelligence dalam Teknologi Pendidikan</b> — DebugBuddy
</p>
