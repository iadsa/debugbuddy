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
  <a href="#2-pembaruan-terbaru">Pembaruan Terbaru</a> •
  <a href="#3-galeri-tampilan-mode-siang--mode-malam">Galeri Siang &amp; Malam</a> •
  <a href="#5-arsitektur-sistem">Arsitektur</a> •
  <a href="#6-alur-belajar--logika-pedagogis">Alur Belajar</a> •
  <a href="#7-kurikulum-dan-daftar-soal">Kurikulum (72 Soal)</a> •
  <a href="#9-skema-google-sheets--rapikansheet">Skema Sheets</a> •
  <a href="#12-setup-login-google-apps-script-dan-sheets">Setup Backend</a> •
  <a href="#19-alur-pengembangan-prompt-utama--alat-ai">Alur &amp; Alat AI</a>
</p>

---

## Daftar Isi

1. [Tentang DebugBuddy](#1-tentang-debugbuddy)
2. [Pembaruan Terbaru](#2-pembaruan-terbaru)
3. [Galeri Tampilan (Mode Siang & Mode Malam)](#3-galeri-tampilan-mode-siang--mode-malam)
4. [Fitur Lengkap](#4-fitur-lengkap)
5. [Arsitektur Sistem](#5-arsitektur-sistem)
6. [Alur Belajar & Logika Pedagogis](#6-alur-belajar--logika-pedagogis)
7. [Kurikulum dan Daftar Soal](#7-kurikulum-dan-daftar-soal)
8. [Peran Pengguna & Mode Akses](#8-peran-pengguna--mode-akses)
9. [Skema Google Sheets & `rapikanSheet()`](#9-skema-google-sheets--rapikansheet)
10. [Struktur Folder Proyek](#10-struktur-folder-proyek)
11. [Panduan Menjalankan Proyek](#11-panduan-menjalankan-proyek)
12. [Setup Login Google, Apps Script, dan Sheets](#12-setup-login-google-apps-script-dan-sheets)
13. [Kontrak Backend (API Endpoint)](#13-kontrak-backend-api-endpoint)
14. [Penyimpanan Data, Privasi & Keamanan](#14-penyimpanan-data-privasi--keamanan)
15. [Deploy ke Netlify](#15-deploy-ke-netlify)
16. [Pengujian & Gerbang Kualitas](#16-pengujian--gerbang-kualitas)
17. [Aturan Inti & Batasan Proyek](#17-aturan-inti--batasan-proyek)
18. [Tanya Jawab & Pemecahan Masalah](#18-tanya-jawab--pemecahan-masalah)
19. [Alur Pengembangan, Prompt Utama & Alat AI](#19-alur-pengembangan-prompt-utama--alat-ai)
20. [Kredit Aset & Istilah](#20-kredit-aset--istilah)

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
| Tema tampilan | **Mode Siang (Terang)** & **Mode Malam (Gelap)** (`db-tema` di `localStorage`) |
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

## 2. Pembaruan Terbaru

Ringkasan perubahan penting terakhir di repositori ini:

| Area | Perubahan | File Terkait |
| --- | --- | --- |
| **Perapian Google Sheets (`rapikanSheet()`)** | Memperbaiki bug `applyRowBanding` yang sebelumnya menimpa header hijau menjadi abu-abu. Sekarang header `#1c5c3f` (teks putih tebal, *wrap*, tinggi 38px) tetap terjaga dengan baris selang-seling putih / `#f3f7f5`, lebar kolom tetap (tidak terpotong walau sheet masih kosong), border tipis `#d7e2dc`, *freeze row* 1, filter, warna tab per kelompok (hijau/biru/kuning), dan dropdown validasi pada `pengguna.peran`, `kemajuan.status`, serta `log_interaksi.hasil`. **Aman untuk Sheet lama** (tidak menghapus baris data). | `apps-script/Code.gs` |
| **Resolusi Konflik & Sinkronisasi Backend** | Membersihkan sisa *merge conflict* di `doPost` dan memastikan semua fitur backend terbaru (termasuk `chat_guru`, `bocorKode`, `LockService`, `keluar`, dan `pastikanSheet`) tetap utuh dan lulus cek sintaks. | `apps-script/Code.gs` |
| **Keamanan & Privasi Lanjutan** | Akses guru *fail-closed* (wajib punya `kode_kelas` di sheet `kelas`), validasi `iss` token Google, pencabutan sesi di `CacheService` saat logout (`keluar`), rate limit tahan *race condition* dengan `LockService`, penyaringan kode bocor di server (`bocorKode()`) dan klien (`bocor()`), serta pemulihan `kemajuan_baca` dari `log_interaksi`. | `apps-script/Code.gs`, `src/api.js`, `src/App.jsx` |
| **Ruang Mengajar & Asisten AI Guru** | Panel baca materi per topik dengan lencana jumlah error kelas, tautan langsung ke **PDF buku resmi Kemendikdasmen** dan **Katalog SIBI**, pratinjau halaman buku, serta chatbot AI khusus guru berbasis ringkasan error **anonim**. | `PustakaGuru.jsx`, `AsistenGuru.jsx`, `TeacherDashboard.jsx` |
| **Kuis Interaktif & Animasi Alur Kode** | Kuis dengan mode **Santai** & **Tantangan** (timer 20 detik, 3 nyawa, streak ×2, bantuan eliminasi 1 opsi salah, skor tertinggi tersimpan lokal), ditambah simulasi eksekusi langkah demi langkah (`AnimasiAlur`) lengkap dengan kotak memori variabel dan layar keluaran. | `Quiz.jsx`, `AnimasiAlur.jsx`, `src/data/animasiAlur.js` |
| **Perbaikan UI Mobile (`AudioPanel` & Header)** | Menambahkan `relative z-30` pada `<header>` agar popover **Pengaturan suara** dan dropdown profil uji tidak lagi tertutup teks Hero di layar HP (`<640px`), menaikkan `z-index` popover ke `z-50`, serta membesarkan tombol bisu musik/efek ke `44×44 px` (`h-11 w-11`). | `src/App.jsx`, `src/components/AudioPanel.jsx` |
| **Dokumentasi & Galeri Mode Siang/Malam** | Penambahan tangkapan layar nyata untuk seluruh alur aplikasi dalam **Mode Siang (Terang)** dan **Mode Malam (Gelap)** serta diagram skema 6 sheet Google Sheets. | `README.md`, `docs/images/*` |

> **Peringatan keamanan Script Properties:** di `apps-script/Code.gs`, fungsi `prop('...')` wajib menerima **nama kunci** (`'SHEET_ID'`, `'GOOGLE_CLIENT_ID'`, `'GEMINI_MODEL'`, `'GEMINI_KEY'`), **bukan** nilai asli. Jangan pernah menempelkan API key Gemini langsung ke dalam kode.

---

## 3. Galeri Tampilan (Mode Siang & Mode Malam)

Seluruh halaman mendukung **Mode Siang (Terang)** dan **Mode Malam (Gelap)** yang dapat diganti kapan saja lewat tombol bulan/matahari di pojok kanan atas (`db-tema` di `localStorage`).

### 3.1 Beranda & Hero Carousel (1440 × 900)
Menampilkan contoh nyata soal **C** dan **Python** dari `src/data/kurikulum.json`, karakter **Adsa & Gita**, perbandingan keluaran, petunjuk awal, dan tombol cepat menuju Latihan, Buku panduan, atau Guru.

| Mode Siang (Terang) | Mode Malam (Gelap) |
| :---: | :---: |
| ![Beranda DebugBuddy Mode Siang](docs/images/hero-siang.jpg) | ![Beranda DebugBuddy Mode Malam](docs/images/hero-malam.jpg) |

### 3.2 Pilih Bahasa (C Utama & Python Pendamping)
Setelah menekan **Mulai latihan** dan memilih **Kelas X** (Kelas XI/XII tampil sebagai *Segera hadir*), siswa memilih bahasa pemrograman yang ingin dipelajari.

| Mode Siang (Terang) | Mode Malam (Gelap) |
| :---: | :---: |
| ![Pilih Bahasa Mode Siang](docs/images/belajar-siang.jpg) | ![Pilih Bahasa Mode Malam](docs/images/belajar-malam.jpg) |

### 3.3 Daftar Topik (Bahasa C — 8 Topik Sesuai Bab 2)
Setiap topik menampilkan nomor urut, rujukan halaman buku resmi Informatika SMA/SMK Kelas X Edisi Revisi 2023, serta progres jumlah soal selesai.

| Mode Siang (Terang) | Mode Malam (Gelap) |
| :---: | :---: |
| ![Daftar Topik C Mode Siang](docs/images/topik-siang.jpg) | ![Daftar Topik C Mode Malam](docs/images/topik-malam.jpg) |

### 3.4 Halaman Materi & Rujukan Buku Resmi
Sebelum berlatih, siswa dapat membaca ringkasan tujuan dan penjelasan konsep, atau membuka tautan langsung ke **Buku resmi (PDF)**.

| Mode Siang (Terang) | Mode Malam (Gelap) |
| :---: | :---: |
| ![Halaman Materi Mode Siang](docs/images/materi-siang.jpg) | ![Halaman Materi Mode Malam](docs/images/materi-malam.jpg) |

### 3.5 Animasi Alur Kode & Contoh Kode Interaktif
Simulasi eksekusi baris demi baris (*Mundur / Putar / Maju / Ulang*) yang menampilkan narasi proses, isi kotak memori variabel, layar keluaran, serta contoh kode yang bisa langsung dicoba.

| Mode Siang (Terang) | Mode Malam (Gelap) |
| :---: | :---: |
| ![Animasi Alur Kode Mode Siang](docs/images/animasi-siang.jpg) | ![Animasi Alur Kode Mode Malam](docs/images/animasi-malam.jpg) |

### 3.6 Daftar Soal per Topik
Menampilkan tingkat kesulitan (`Level 0` s.d. `Level 3`), status penyelesaian (`Belum` / `Dicoba` / `Selesai`), dan ringkasan tugas setiap soal.

| Mode Siang (Terang) | Mode Malam (Gelap) |
| :---: | :---: |
| ![Daftar Soal Mode Siang](docs/images/daftar-soal-siang.jpg) | ![Daftar Soal Mode Malam](docs/images/daftar-soal-malam.jpg) |

### 3.7 Ruang Latihan: Editor Dracula + Tutor Adsa
Area inti tempat siswa menulis dan menjalankan kode C/Python, membaca pesan error ramah, menggunakan fitur **Tebak Baris** atau **Telusur Variabel** (Python), serta berdiskusi bertahap bersama **Adsa**.

| Mode Siang (Terang) | Mode Malam (Gelap) |
| :---: | :---: |
| ![Ruang Latihan Mode Siang](docs/images/latihan-siang.jpg) | ![Ruang Latihan Mode Malam](docs/images/latihan-malam.jpg) |

### 3.8 Kuis Interaktif (Mode Santai & Tantangan)
Kuis diagnostik miskonsepsi dengan pilihan mode **Santai** (tanpa timer) dan **Tantangan** (timer 20 detik, 3 nyawa, streak ×2, bantuan eliminasi 1 opsi salah, serta penyimpanan skor tertinggi lokal).

| Mode Siang (Terang) | Mode Malam (Gelap) |
| :---: | :---: |
| ![Kuis Interaktif Mode Siang](docs/images/kuis-siang.jpg) | ![Kuis Interaktif Mode Malam](docs/images/kuis-malam.jpg) |

### 3.9 Dashboard Analitik Guru (Ringkasan Kelas)
Menampilkan filter kelas/topik/tanggal, 4 kartu metrik utama (siswa tercatat, rata-rata selesai, total percobaan, topik tersulit), grafik batang **Jenis error**, **Konsep sulit**, topik dengan salah terbanyak, serta ekspor **3 CSV rapi**.

| Mode Siang (Terang) | Mode Malam (Gelap) |
| :---: | :---: |
| ![Dashboard Guru Mode Siang](docs/images/guru-siang.jpg) | ![Dashboard Guru Mode Malam](docs/images/guru-malam.jpg) |

### 3.10 Ruang Mengajar & Asisten AI Guru
Ruang khusus guru untuk menelaah materi per topik yang sudah ditandai lencana jumlah error kelas, membuka **PDF buku resmi** / **Katalog SIBI**, pratinjau halaman buku, dan berkonsultasi dengan **Asisten AI Guru** (berbasis data anonim).

| Mode Siang (Terang) | Mode Malam (Gelap) |
| :---: | :---: |
| ![Ruang Mengajar Mode Siang](docs/images/ruang-mengajar-siang.jpg) | ![Ruang Mengajar Mode Malam](docs/images/ruang-mengajar-malam.jpg) |

### 3.11 Tampilan Mobile (390 × 844) & Perbandingan Responsif

| Mobile Siang (390 × 844) | Mobile Malam (390 × 844) |
| :---: | :---: |
| ![Beranda Mobile Mode Siang](docs/images/mobile-siang.jpg) | ![Beranda Mobile Mode Malam](docs/images/mobile-malam.jpg) |

![Perbandingan responsif desktop dan mobile DebugBuddy](docs/images/overview-responsive.jpg)

---

## 4. Fitur Lengkap

| Area | Fitur Utama | File Terkait |
| --- | --- | --- |
| **Beranda & Panduan** | Hero carousel C/Python (auto-geser 8 detik, panah, titik, swipe, keyboard), karakter Adsa & Gita, tombol **Buku panduan** (dialog), panduan 4 langkah di tab Latihan. | `Hero.jsx`, `BukuPanduan.jsx`, `Panduan.jsx`, `Adsa.jsx`, `Gita.jsx` |
| **Tema Siang / Malam** | Sakelar mode terang & gelap di seluruh komponen (`document.documentElement.classList.toggle('dark')`), tersimpan di `localStorage` (`db-tema`), mengikuti preferensi sistem saat kunjungan pertama. | `App.jsx`, `src/styles.css` |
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

> **Catatan penting:** `src/data/prompts/tutor.txt` hanya salinan acuan. Prompt sistem yang benar-benar dipakai saat runtime berada di `apps-script/Code.gs` (`SISTEM.c`, `SISTEM.python`, dan `SISTEM.guru`).

---

## 5. Arsitektur Sistem

![Diagram Arsitektur Sistem DebugBuddy](docs/images/arsitektur-sistem.svg)

### Alur Data End-to-End

1. **Siswa membuka aplikasi** → React memuat kurikulum dari `src/data/topik/{c,python}/*.json`.
2. **Eksekusi kode nyata** → Kode Python dikirim ke Web Worker (`public/py-worker.js`, Pyodide); kode C dikompilasi via Wandbox API (`runC` di `CodeRunner.jsx`).
3. **Evaluasi deterministik di browser** → `classifyError.js` menentukan jenis error & miskonsepsi, `latihan.js` membandingkan keluaran & menandai nomor baris error, `adaptRules.js` menjalankan aturan A3–A5.
4. **Permintaan petunjuk AI (opsional)** → `src/api.js` mengirim `POST` (`Content-Type: text/plain`) ke `VITE_GAS_URL` membawa `sesi_token`, kode, bahasa, keluaran nyata, jenis error, dan level (tanpa identitas).
5. **Verifikasi & penjagaan di Apps Script** → `Code.gs` memvalidasi `sesi_token`, memeriksa batas laju (`LockService`), menyaring field via `susunPayloadGemini()`, memanggil Gemini API, dan menyaring respons lewat `bocorKode()`.
6. **Pencatatan & sinkronisasi** → Kemajuan dan log disimpan ke Google Sheets (`kemajuan`, `log_interaksi`, `log_kuis`) memakai `user_id` acak (atau `localStorage` pada Mode Demo).
7. **Analitik & Ruang Mengajar Guru** → Dashboard Guru memanggil `stats` / `daftar_siswa` / `ekspor` / `chat_guru` yang dibatasi secara *fail-closed* berdasarkan `email_guru` di sheet `kelas`.

### Pembagian Tanggung Jawab

| Lapisan | Tanggung Jawab | Batasan Ketat |
| --- | --- | --- |
| **Browser (React + JS)** | Render UI, eksekusi Python (Pyodide), panggil Wandbox (C), klasifikasi error, aturan A1–A6, filter kebocoran jawaban, log lokal. | **Tidak boleh** menyimpan kunci Gemini atau menentukan peran user sendiri. |
| **Google Apps Script** | Verifikasi ID token Google, manajemen `sesi_token`, filter privasi `susunPayloadGemini()`, batas laju hint (`cekBatasHint`), baca/tulis Sheets, `rapikanSheet()`. | **Tidak boleh** mengambil keputusan adaptasi pedagogis A1–A6. |
| **Gemini API** | Merangkai kalimat petunjuk tutor C/Python dan menjawab diskusi guru dari ringkasan anonim. | **Tidak pernah** menerima nama, email, atau `user_id` siswa. |
| **Google Sheets** | Menyimpan data `pengguna`, `kelas`, `kemajuan`, `log_interaksi`, `log_kuis`, dan `bank_soal`. | Nama & email **hanya** ada di sheet `pengguna`. |
| **Pyodide / Wandbox** | Menjalankan kode Python (lokal di Web Worker) dan kode C (via internet). | Tidak menerima data identitas siswa. |

---

## 6. Alur Belajar & Logika Pedagogis

![Alur Belajar Siswa dan Tangga Petunjuk Adaptif](docs/images/alur-belajar-adaptif.svg)

### Langkah Belajar Siswa di Aplikasi

1. **Beranda (`Hero`)** — Melihat contoh debugging C/Python atau membuka dialog **Buku panduan**.
2. **Pilih Kelas & Bahasa (`Belajar`)** — Memilih Kelas X, lalu **C** (utama) atau **Python** (pendamping).
3. **Pilih Topik & Baca Materi (`Materi` + `AnimasiAlur`)** — Mempelajari tujuan, penjelasan, simulasi alur kode langkah demi langkah, contoh kode, dan cek paham.
4. **Latihan Debugging (`CodeEditor` + `CodeRunner` + `TutorChat`)** — Menjalankan kode nyata, melihat baris error yang disorot otomatis, mencoba **Tebak Baris**, dan meminta petunjuk bertingkat ke **Adsa**.
5. **Kuis Diagnostik (`Quiz`)** — Menguji pemahaman miskonsepsi di mode **Santai** atau **Tantangan**.
6. **Evaluasi Guru (`TeacherDashboard` + `PustakaGuru` + `AsistenGuru`)** — Guru memantau grafik error kelas, membaca topik dengan badge jumlah salah, berdiskusi dengan AI anonim, dan mengekspor 3 CSV.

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

### Penjaga Kebocoran Jawaban (`bocor()` & `bocorKode()`)

Sebelum teks petunjuk dari Gemini ditampilkan ke siswa, baik **server** (`bocorKode()` di `apps-script/Code.gs`) maupun **browser** (`bocor()` di `src/logic/hintLadder.js`) memeriksa apakah respons mengandung pola kode perbaikan lengkap pada Level 1–3. Jika terdeteksi bocor, sistem otomatis memakai petunjuk lokal yang aman dari data soal.

---

## 7. Kurikulum dan Daftar Soal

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

## 8. Peran Pengguna & Mode Akses

![Pembagian Peran Siswa, Guru, dan Dev](docs/images/peran-dan-fitur.svg)

Peran (`siswa`, `guru`, `dev`) ditentukan **sepenuhnya oleh server** dari sheet `pengguna`. Tidak ada tombol atau API untuk mengubah peran dari browser.

### Mode Demo vs Mode Terhubung

| Kondisi `.env` | Perilaku Aplikasi |
| --- | --- |
| `VITE_GAS_URL` atau `VITE_GOOGLE_CLIENT_ID` **kosong** | **Mode Demo aktif otomatis** tanpa wajib login. Semua latihan, materi, animasi, kuis, dashboard demo, dan audio tetap berjalan; log disimpan di `localStorage`; petunjuk memakai fallback lokal. |
| Keduanya **diisi lengkap** | **Mode Terhubung aktif.** Wajib login Google; kemajuan tersinkron lintas perangkat via Sheets; tutor & Asisten AI Guru memanggil Gemini; Dashboard Guru membaca data kelas dari server. |

---

## 9. Skema Google Sheets & `rapikanSheet()`

![Skema 6 Sheet Google Sheets dan rapikanSheet](docs/images/skema-sheets.svg)

Database DebugBuddy terdiri dari **6 sheet** yang dikelompokkan dengan warna tab otomatis saat menjalankan `setup()` atau `rapikanSheet()` di `apps-script/Code.gs`:

- **Tab Hijau (`#1c5c3f`) — Data Inti:** `pengguna`, `kelas`, `kemajuan`.
- **Tab Biru (`#2b6cb0`) — Log Aktivitas:** `log_interaksi`, `log_kuis`.
- **Tab Kuning (`#b7791f`) — Cadangan Soal:** `bank_soal`.

### Yang Dikerjakan `rapikanSheet()` (Aman untuk Sheet Lama)

1. Menghapus banding abu-abu lama dan memasang ulang header hijau `#1c5c3f` (teks putih tebal, *wrap text*, tinggi 38px) dengan baris selang-seling putih / `#f3f7f5`.
2. Mengatur lebar kolom tetap per nama kolom agar tidak sempit/terpotong walau baris data masih kosong.
3. Memberikan border tipis `#d7e2dc`, *freeze row* 1, filter otomatis, dan warna tab per kelompok sheet.
4. Memasang dropdown validasi data pada:
   - `pengguna` kolom `peran`: `siswa`, `guru`, `dev`
   - `kemajuan` kolom `status`: `belum`, `dicoba`, `selesai`
   - `log_interaksi` kolom `hasil`: `benar`, `salah`, `petunjuk`, `tanya`, `tebak_baris`
5. **Tidak menghapus atau mengubah baris data lama.**

> **Catatan:** pastikan urutan kolom di Sheet lama sudah sesuai konstanta `KOLOM` di `apps-script/Code.gs` sebelum menjalankan `rapikanSheet()`, dan biarkan baris data siswa terisi alami dari aplikasi (jangan diisi data palsu agar statistik guru tetap bersih). Sheet **`kelas`** boleh Anda isi sendiri terlebih dahulu (`kode_kelas`, `nama_kelas`, `email_guru`).

---

## 10. Struktur Folder Proyek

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
│  └─ Code.gs                       Backend Web App: auth, Gemini, Sheets, rapikanSheet, CSV, AI Guru
├─ docs/
│  ├─ CREDITS.md                    Lisensi & kredit aset audio CC0
│  ├─ panduan-guru.md               Panduan guru & kunci jawaban (PRIVAT, jangan diimpor!)
│  ├─ rancangan-v2.md               Rancangan teknis fase 0–4
│  ├─ images/                       Banner, diagram SVG, & galeri tangkapan layar Siang/Malam
│  └─ tangkapan-layar/              Arsip perbandingan tampilan fase 0
├─ public/
│  ├─ py-worker.js                  Web Worker Pyodide + pelacak sys.settrace
│  ├─ audio/                        BGM (bgm.mp3) & SFX (sfx/*.ogg) berlisensi CC0
│  └─ fonts/                        Font lokal Plus Jakarta Sans & Caveat
├─ src/
│  ├─ main.jsx                      Titik masuk React
│  ├─ App.jsx                       State utama, header, tema Siang/Malam, navigasi tab, alur latihan
│  ├─ api.js                        Pemanggil Apps Script, sesi_token, draf kode, log
│  ├─ audio.js                      Pengelola volume BGM/SFX & cadangan sintesis Web Audio
│  ├─ styles.css                    Tailwind v4 + token warna Siang/Malam + animasi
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

## 11. Panduan Menjalankan Proyek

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

## 12. Setup Login Google, Apps Script, dan Sheets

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
2. Buka *Extensions* → *Apps Script*, lalu tempel seluruh isi file `apps-script/Code.gs`.
3. Buka *Project Settings* → **Script Properties**, tambahkan **nama kunci** persis seperti tabel berikut:

| Kunci | Nilai | Wajib? |
| --- | --- | :---: |
| `GEMINI_KEY` | API key dari Google AI Studio | Ya |
| `GEMINI_MODEL` | Nama model Gemini (mis. `gemini-2.0-flash`) | Ya |
| `SHEET_ID` | ID Google Sheets | Ya |
| `GOOGLE_CLIENT_ID` | Sama persis dengan `VITE_GOOGLE_CLIENT_ID` | Ya |
| `DOMAIN_DIIZINKAN` | Batasi domain email (mis. `sekolah.sch.id`) | Opsional |

> **Penting:** Jangan mengubah `prop('SHEET_ID')` atau `prop('GEMINI_KEY')` di dalam kode menjadi nilainya langsung — `getProperty(...)` hanya membaca berdasarkan **nama kunci**.

### Langkah 4 — Jalankan `setup()` (atau `rapikanSheet()`) & Deploy Web App
1. Di editor Apps Script, pilih fungsi **`setup`** lalu klik **Run** sekali. Ini otomatis membuat 6 sheet dan memanggil **`rapikanSheet()`** untuk merapikan tampilan dan validasi dropdown. (Jika semua sheet sudah ada dan Anda hanya ingin merapikan tampilannya, jalankan **`rapikanSheet`**.)
2. Klik *Deploy* → *New deployment* (atau *Manage deployments → Edit → New version* jika memperbarui) → pilih *Web app*:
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

## 13. Kontrak Backend (API Endpoint)

Front-end selalu mengirim `POST` ke `VITE_GAS_URL` dengan `Content-Type: text/plain` (untuk menghindari *preflight* CORS) berisi JSON `{ action, sesi_token, ... }`.

| `action` | Memerlukan Token? | Peran | Fungsi |
| --- | :---: | --- | --- |
| `masuk` | Tidak (`id_token`) | Semua | Verifikasi ID token Google (`aud`, `iss`, `exp`, `email_verified`), kembalikan `sesi_token` & `profil` |
| `keluar` | Ya | Semua | Cabut `sesi_token` dari `CacheService` di server |
| `profil` | Ya | Semua | Simpan `kelas` & `kode_kelas` setelah persetujuan awal |
| `kemajuan_baca` | Ya | Semua | Ambil progres soal user dari sheet `kemajuan` (pulih otomatis dari `log_interaksi`) |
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

## 14. Penyimpanan Data, Privasi & Keamanan

### Penyimpanan di Browser

| Storage | Kunci | Isi |
| --- | --- | --- |
| `sessionStorage` | `db-sesi-token` | Token sesi login aktif (hilang saat tab ditutup) |
| `sessionStorage` | `db-profil-akun` | Info profil tampilan sesi |
| `sessionStorage` | `db-draf-kode` | Draf kode yang sedang ditulis siswa per `soalId` |
| `localStorage` | `db-log` | Salinan log interaksi & kuis lokal (untuk mode demo & cadangan) |
| `localStorage` | `db-tema` | Pilihan tema (`terang` / `gelap`) |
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
| Tinggi (bila pernah ter-ekspos) | `GEMINI_KEY` | Jika API key pernah tertempel di kode/chat, segera **revoke & buat ulang** di Google AI Studio lalu simpan hanya di Script Properties. |
| Sedang | `netlify.toml` | Tambahkan *security headers* (`Content-Security-Policy`, `X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy`). |
| Sedang | `log`, `kemajuan_simpan`, `profil` | Tambahkan *rate limit* untuk mencegah spam baris Sheets atau tebak `kode_kelas`. |
| Sedang | Pencabutan peran | Sesi cache berlaku 6 jam; penurunan peran `guru → siswa` baru berlaku setelah sesi habis atau logout. |
| Rendah | `py-worker.js` & `runC` | Pyodide dimuat dari CDN jsDelivr tanpa SRI; kode C dikirim ke `wandbox.org`. |

### Skill Keamanan Proyek (`.agents/skills/`)

Repositori ini juga menyertakan **39 skill keamanan siber** (`01-recon-osint` hingga `39-security-report-qa`) dari `Masriyan/Claude-Code-CyberSecurity-Skill` di dalam `.agents/skills/`. Skill yang paling relevan untuk audit DebugBuddy antara lain: `09-web-security`, `16-ai-llm-security`, `28-identity-access-review`, `29-secret-rotation-review`, `36-data-retention-audit`, dan `38-threat-model-review`.

> **Penting:** setelah mengubah `apps-script/Code.gs`, selalu lakukan **Deploy → Manage deployments → Edit → New version** agar perbaikan aktif di server.

---

## 15. Deploy ke Netlify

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

## 16. Pengujian & Gerbang Kualitas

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

## 17. Aturan Inti & Batasan Proyek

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

## 18. Tanya Jawab & Pemecahan Masalah

<details>
<summary><b>Kenapa tombol Login Google tidak muncul?</b></summary>

Pastikan `VITE_GOOGLE_CLIENT_ID` sudah diisi di `.env` dan server dev sudah di-restart. Jika memang sengaja kosong, DebugBuddy berjalan dalam **Mode Demo** tanpa login. Pastikan juga `http://localhost:5173` sudah terdaftar di *Authorized JavaScript origins* Google Cloud Console.
</details>

<details>
<summary><b>Kenapa Sheet masih terlihat kosong setelah menjalankan <code>setup()</code> / <code>rapikanSheet()</code>?</b></summary>

`setup()` dan `rapikanSheet()` hanya menyiapkan struktur kolom, header hijau `#1c5c3f`, warna tab, filter, *freeze row* 1, dan dropdown validasi. Baris data baru terisi otomatis setelah ada siswa yang login dan mengerjakan latihan. Jangan mengisi baris palsu agar statistik Dashboard Guru tetap akurat — yang boleh Anda isi lebih dulu hanya sheet **`kelas`**.
</details>

<details>
<summary><b>Kenapa request Apps Script gagal padahal saya sudah mengisi ID/Key di dalam <code>prop('...')</code>?</b></summary>

Fungsi `prop()` membaca **nama kunci** dari Script Properties, bukan nilainya langsung. Pastikan di kode tetap tertulis `prop('SHEET_ID')`, `prop('GOOGLE_CLIENT_ID')`, `prop('GEMINI_MODEL')`, dan `prop('GEMINI_KEY')`, sementara nilainya disimpan di **Project Settings → Script Properties**.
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

File tersebut hanya salinan dokumentasi. Prompt aktif berada di `apps-script/Code.gs` pada objek `SISTEM.c`, `SISTEM.python`, dan `SISTEM.guru`. Setelah mengubah `Code.gs`, lakukan **Deploy → Manage deployments → Edit → New version**.
</details>

---

## 19. Alur Pengembangan, Prompt Utama & Alat AI

Proyek ini dikembangkan dengan pendekatan **terstruktur berbasis dokumen spesifikasi (PRD-first)**: ide dimatangkan terlebih dahulu, dirumuskan ke dalam PRD dan Rancangan v2, lalu dieksekusi bertahap fase demi fase memakai bantuan AI agent dengan aturan penjaga yang konsisten.

### Alat, Model AI, dan Infrastruktur yang Digunakan

| Tahap / Peran | Alat / Platform | Model / Detail | Fungsi Utama |
| --- | --- | --- | --- |
| **Ide & Brainstorming** | **Claude** | Diskusi konsep & perancangan | Merumuskan masalah pembelajaran, arsitektur awal, aturan adaptasi A1–A6, dan draf PRD. |
| **Prompt Utama (Spesifikasi)** | **PRD + Rancangan v2** | [PRD.md](PRD.md) & [docs/rancangan-v2.md](docs/rancangan-v2.md) | Menjadi sumber kebenaran fitur, batasan aturan inti, kurikulum buku resmi, dan prompt eksekusi fase 0–4. |
| **Editor Kode** | **VS Code** | Workspace lokal | Menulis, meninjau *diff*, menjalankan build/test, dan mengelola struktur proyek. |
| **Version Control & Remote** | **Git** (GitHub) | Branch, commit per fase, riwayat terkelola | Menyimpan riwayat perubahan, sinkronisasi antar komputer, dan pemicu deploy otomatis ke Netlify. |
| **AI Coding Terminal** | **OpenCode** | **DeepSeek V4.1 Flash 1214 Free** | Implementasi kode, refactor cepat, pengujian otomatis, dan iterasi teknis langsung dari terminal. |
| **AI Assistant & Pengembangan Lanjutan** | **Gemini Pro** | **Gemini Helium · medium** | Penyempurnaan fitur, audit & perbaikan UI mobile, dokumentasi `README.md`, perapian `apps-script/Code.gs`, dan verifikasi visual. |
| **Backend & Database** | **Google Apps Script (`apps-script/Code.gs`)** | Web App + **Google Sheets** (6 sheet) | Autentikasi Google OAuth, `sesi_token`, proxy aman Gemini API, `rapikanSheet()`, pencatatan progres/log, dan ekspor CSV. |

### Penyelarasan PRD Awal (v1) vs Rancangan v2

Dokumen acuan yang dipakai selama pengembangan terdiri dari dua generasi yang saling melengkapi:

| Aspek | PRD Awal (*PRD DebugBuddy: tutor debugging Python*, 21 Des 2026) | Rancangan v2 (*Rancangan DebugBuddy v2*, 22 Des 2026) |
| --- | --- | --- |
| **Bahasa & Kurikulum** | Python dasar saja (`input`/`print`, variabel, `if-elif-else`, `for`, `while`, list). | **C sebagai bahasa utama** (Bab 2 buku resmi *Informatika SMA/MA/SMK/MAK Kelas X Edisi Revisi 2023*, Mushthofa dkk.) dan **Python sebagai pendamping** (Bab 1 & padanan konsep C); C++ dihapus. |
| **Jumlah Soal & Level** | 10 soal awal (Level 1–3). | **72 soal** (39 C + 33 Python) dengan **Level 0 Pemanasan – Level 3 Menantang**, halaman **Materi** per topik, dan gerbang uji otomatis `tests/soal.test.js`. |
| **Akun & Data** | Tanpa login; 6 profil simulasi (`P1–P6`) untuk uji UAS (F12). | **Login Google Identity Services** + `sesi_token` server + peran (`siswa`, `guru`, `dev`) di sheet `pengguna`, **Mode Demo** otomatis jika `.env` kosong, dan `P1–P6` menjadi **Mode uji**. |
| **Privasi** | Tidak ada identitas siswa di sistem. | Nama & email **hanya** di sheet `pengguna`; log memakai `user_id` acak dan payload ke Gemini bebas identitas. |
| **Interaktivitas & Media** | Editor Python, chat tutor, kuis diagnostik, dashboard sederhana. | Penanda baris error otomatis, *Tebak Baris*, *Telusur Kode* Python (`sys.settrace`), **AnimasiAlur**, Kuis **Santai & Tantangan**, **Ruang Mengajar + Asisten AI Guru**, audio **BGM/SFX**, hero carousel, **Mode Siang/Malam**, dan **3 ekspor CSV rapi**. |
| **Indikator Uji Prototipe** | Kebocoran jawaban level 1–3 = **0**, kesesuaian penjelasan ≥ **90%**, aturan adaptasi **100%**, log Sheets **100%**, respons < **10 detik**. | Tetap dipertahankan ditambah gerbang kualitas seluruh 72 soal (kode awal gagal, solusi di `tools/solusi/` lolos, petunjuk 1–3 lulus `bocor()`). |

### Pola Prompt Utama (*Aturan Umum* dari Rancangan v2)

Setiap sesi eksekusi fase 0–4 menggunakan blok *Aturan Umum* berikut sebagai pembuka prompt agar AI agent tetap patuh pada batasan produk:

```text
Kamu bekerja di repo debugbuddy (React 18, Vite 6, Tailwind v4, Apps Script, Gemini).
Sebelum mulai baca AGENTS.md, PRD.md, DESIGN.md, dan README.md, lalu patuhi alur di AGENTS.md.
Aturan inti yang tidak boleh dilanggar: petunjuk tingkat 1-3 tanpa kode perbaikan; keputusan
adaptasi A1-A6 tetap di JavaScript src/logic; kunci API hanya di Script Properties; identitas
siswa tidak pernah dikirim ke Gemini; solusi dan kunci jawaban tidak boleh ada di src/ atau public/.
Jangan menambah dependensi tanpa alasan kuat dan sebutkan alasannya. Teks antarmuka berbahasa
Indonesia, sapaan kamu.
Setelah selesai jalankan npm test dan npm run build, perbarui README.md dan PRD.md bagian yang
berubah, lalu laporkan file yang berubah, hal yang belum selesai, dan hal yang perlu saya uji manual.
```

### Skill Agent yang Digunakan

Daftar skill aktif sesuai [AGENTS.md](AGENTS.md) yang dipakai untuk menjaga kualitas kode, tampilan, aksesibilitas, teks, dan keamanan:

| Kelompok | Skill | Peran |
| --- | --- | --- |
| **Efisiensi & Kualitas Kode** | `ponytail` (level `full`) | Perubahan terkecil yang tuntas, tanpa *over-engineering*, selalu menyertakan cek/verifikasi. |
| **Arah Desain & UI** | `design-taste-frontend` + `DESIGN.md` | Sumber tunggal arah visual, palet warna (Mode Siang/Malam), tipografi, dan ritme tata letak. |
| **Anti-Slop & Poles Antarmuka** | `antislop`, `antislop-ui`, `antislop-copywriting`, `antislop-code` | Menjaga UI bersih tanpa gaya generik AI, teks Bahasa Indonesia natural (sapaan *kamu*), dan komentar kode ringkas. |
| **Aksesibilitas & Mobile** | `antislop-human`, `wcag` (WCAG 2.2 AA), `antislop-layoutmobile` | Target kontras, fokus keyboard, area sentuh minimal `44×44 px`, *reflow* responsif tanpa horizontal scroll. |
| **Kondisional** | `shadcn` | Hanya diaktifkan bila `components.json` tersedia (saat ini proyek memakai komponen kustom ringan). |
| **Audit Keamanan** | `.agents/skills/01-*` s.d. `39-*` (relevan: `09-web-security`, `16-ai-llm-security`, `28-identity-access-review`, `29-secret-rotation-review`, `36-data-retention-audit`, `38-threat-model-review`) | Meninjau batas kepercayaan LLM, autentikasi, rotasi kunci, retensi data, dan pemodelan ancaman. |

### Alur Kerja End-to-End Pengembangan

```text
Claude (Ide & Brainstorming)
  → PRD.md (v1 Python) + docs/rancangan-v2.md (v2 C & Python, Fase 0–4)
  → VS Code + OpenCode (DeepSeek V4.1 Flash 1214 Free) & Gemini Pro (Gemini Helium · medium)
  → Skill aktif (ponytail, design-taste-frontend, antislop, wcag, audit keamanan)
  → Google Apps Script (apps-script/Code.gs) + Google Sheets (6 sheet, rapikanSheet())
  → Git / GitHub (commit per fase, uji npm test & npm run build)
  → Deploy otomatis ke Netlify (front-end) & Web App Apps Script (backend)
```

---

## 20. Kredit Aset & Istilah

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
