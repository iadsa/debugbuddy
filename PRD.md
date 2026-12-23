# PRD DebugBuddy: tutor debugging kode C dan Python

Des 22, 2026 · @programmers

## 1. Ringkasan produk

DebugBuddy adalah aplikasi web tutor yang membantu siswa kelas X SMA/SMK menemukan dan memperbaiki kesalahan kode sendiri lewat petunjuk bertingkat, bukan jawaban langsung. Materi dan latihan mengikuti buku resmi Informatika untuk SMA/MA/SMK/MAK Kelas X (Edisi Revisi, 2023, Mushthofa dkk., Pusat Perbukuan Kemendikdasmen). Produk ini dikembangkan sebagai Proyek 2 (Intelligent Learning Assistant) pada UAS mata kuliah Artificial Intelligence dalam Teknologi Pendidikan 2026.

| Item | Keterangan |
| --- | --- |
| Nama produk | DebugBuddy |
| Jenis | Aplikasi web (React, JSX), hosting Netlify, kode di GitHub (repo private) |
| Sasaran | Siswa kelas X SMA/SMK (Fase E), mata pelajaran Informatika |
| Bahasa pemrograman | C sebagai bahasa utama (sesuai Bab 2 buku), Python sebagai pendamping |
| Topik | C: struktur program dan printf, variabel, masukan scanf, operator, percabangan, switch-case, perulangan, fungsi. Python: print dan error dasar, variabel dan input, percabangan, for, while, fungsi, list sederhana (pengayaan) |
| Komponen AI | Gemini API (tier gratis) lewat Google Apps Script |
| Penyimpanan | Google Sheets (pengguna, kelas, kemajuan, log interaksi, log kuis) lewat Apps Script |
| Akun | Login Google (Google Identity Services), peran siswa, guru, dev |
| Pengguna lain | Guru Informatika (dashboard dari Sheets) dan dev (pengelola akun guru dan kode kelas) |

### Tujuan produk

1. Siswa mampu mengidentifikasi jenis error dari pesan yang muncul, baik di C maupun Python.
2. Siswa mampu menelusuri alur eksekusi program untuk menemukan penyebab kesalahan logika.
3. Siswa mampu memperbaiki kode percabangan, perulangan, dan fungsi secara mandiri.
4. Siswa membaca materi singkat sebelum berlatih dan dapat memilih topik sesuai kemampuannya.
5. Guru mengetahui konsep yang paling sulit bagi kelas berdasarkan data log dan kemajuan siswa.

### Indikator keberhasilan prototipe

Karena pengujian memakai profil simulasi (Mode uji dev), indikator menilai kelayakan sistem, bukan efektivitas belajar nyata.

| Indikator | Target |
| --- | --- |
| Kebocoran jawaban langsung pada petunjuk tingkat 1-3 | 0 dari seluruh skenario uji |
| Kesesuaian penjelasan dengan hasil eksekusi kode nyata | minimal 90% skenario uji |
| Aturan adaptasi terpicu sesuai spesifikasi | 100% skenario uji |
| Log tercatat lengkap di Sheets | 100% interaksi |
| Soal lolos gerbang kualitas (`tests/soal.test.js`) | 100% dari 72 soal |
| Waktu respons rata-rata petunjuk | di bawah 10 detik |

## 2. Latar belakang masalah dan rasional

Siswa pemula pemrograman menghadapi error tanpa bekal membacanya, sedangkan guru tidak mampu memberi bantuan individual secara bersamaan kepada seluruh kelas. Pemrograman dasar adalah materi inti Informatika Fase E (kelas X), sehingga kesulitan ini muncul pada saat siswa pertama kali menulis kode sungguhan.

### Masalah pembelajaran

| No | Masalah | Dampak |
| --- | --- | --- |
| 1 | Siswa tidak dapat membaca pesan error | Menyerah atau menyalin jawaban |
| 2 | Rasio guru dan siswa membatasi bantuan individual saat praktikum | Siswa menunggu lama, kesalahan bertahan |
| 3 | Guru tidak memiliki data konsep yang paling sulit | Tindak lanjut tidak tepat sasaran |
| 4 | Kecenderungan meminta jawaban jadi dari AI | Berpikir komputasional tidak terasah |
| 5 | Materi latihan tidak selalu sejalan dengan buku resmi | Siswa belajar konsep yang tidak sesuai kurikulum |

### Jenis kesalahan yang disasar

| Jenis | Contoh pemicu (Python) | Contoh pemicu (C) | Miskonsepsi |
| --- | --- | --- | --- |
| SyntaxError / compile error | Titik dua hilang, indentasi salah | Titik koma hilang, `#include <stdio.h>` hilang, kutip tidak ditutup | Belum memahami struktur program |
| NameError / undeclared | Variabel dipakai sebelum dibuat | Variabel belum dideklarasikan | Variabel dianggap otomatis ada |
| TypeError / format | `input()` dijumlah dengan angka | `%d` dipakai untuk `float`, tipe argumen printf salah | Tipe data dan format tidak cocok |
| Kesalahan logika | `=` dipakai sebagai `==`, `elif` salah urutan | `=` dan `==` tertukar, `&&` dan `\|\|` tertukar | Penugasan dan perbandingan tertukar |
| Off-by-one | `range(1, 5)` padahal perlu sampai 5 | `i < n` padahal perlu sampai `n` | Batas perulangan tidak tepat |
| Infinite loop | Variabel `while` tidak diubah | Variabel pengendali `for`/`while` tidak diperbarui | Tidak menelusuri nilai variabel tiap iterasi |
| Masukan salah | `input()` tidak dikonversi | Lupa `&` di `scanf`, format salah | Cara kerja masukan tidak dipahami |

### Mengapa AI, dan mengapa bukan chat AI biasa

AI dibutuhkan karena umpan balik harus bersifat individual, segera, dan tersedia di luar jam guru. Chat AI biasa tidak cukup karena siswa dapat meminta jawaban langsung, penjelasannya tidak selalu didasarkan pada eksekusi kode nyata, tidak ada adaptasi lintas sesi, dan guru tidak memperoleh data. DebugBuddy menambahkan lapisan di luar AI: aturan petunjuk bertingkat yang dipaksa sistem, eksekusi kode nyata, logika adaptasi di JavaScript, dan log analytics.

### Rencana bukti masalah (Bab I laporan)

- Wawancara singkat dengan satu guru Informatika tentang kesulitan saat praktikum.
- Angket Google Forms ke siswa kelas X tentang kesulitan membaca error (data anonim).
- Data pendukung dari Rapor Pendidikan atau hasil asesmen nasional yang relevan, dicari dan dikutip dari sumber resmi.

## 3. Pengguna dan kebutuhan

Pengguna utama adalah siswa kelas X yang belajar C dan Python, pengguna kedua guru Informatika yang memantau kelas, dan pengguna ketiga dev (pengembang) yang mengelola akun guru dan kode kelas.

| Pengguna | Karakteristik | Kebutuhan utama |
| --- | --- | --- |
| Siswa kelas X SMA/SMK | Usia sekitar 15-16 tahun, baru pertama menulis kode, terbiasa memakai ponsel dan laptop | Memahami penyebab error, bantuan segera tanpa menunggu guru, materi singkat, latihan mulai dari yang mudah |
| Guru Informatika | Mengampu 30-36 siswa per kelas, waktu praktikum terbatas | Melihat konsep tersulit kelas, mengetahui siswa yang perlu bantuan, data rapi untuk laporan |
| Dev | Pengembang aplikasi | Menambah akun guru dan kode kelas, menguji skenario P1-P6, menjaga kunci API |

### Peran dan akun

- **Siswa:** siapa pun yang masuk dengan Google dan emailnya tidak ada di daftar guru otomatis menjadi siswa. Siswa tidak bisa menaikkan perannya.
- **Guru:** akun guru hanya dibuat oleh dev dengan menambahkan email guru ke sheet `pengguna` dengan peran guru. Tidak ada layar atau endpoint pendaftaran guru.
- **Dev:** peran untuk pengembang; hanya dev yang punya akses edit ke sheet dan Apps Script. Peran dicek di server pada setiap permintaan.
- **Kode kelas:** dibuat dev di sheet `kelas`. Guru hanya melihat siswa yang memasukkan kode kelas miliknya.

### Profil siswa simulasi (Mode uji dev)

Profil simulasi P1-P6 adalah fitur uji UAS, bukan nama siswa. Setelah ada login, fitur ini dipindah menjadi Mode uji khusus dev dan memakai `user_id` berawalan `uji-` agar tidak tercampur data siswa.

| Kode | Profil | Perilaku yang disimulasikan | Konsep yang diuji |
| --- | --- | --- | --- |
| P1 | Pemula murni | Sering salah sintaks, tidak paham pesan error | SyntaxError, indentasi, titik koma |
| P2 | Miskonsepsi percabangan | Memakai `=` sebagai `==`, urutan `elif`/`else if` keliru | Percabangan |
| P3 | Miskonsepsi perulangan | Off-by-one, `while` tanpa pembaruan variabel | Perulangan |
| P4 | Cepat tetapi ceroboh | Salah ketik nama variabel, tipe data tertukar | NameError, TypeError, format |
| P5 | Mahir | Jarang salah, meminta tantangan | Kenaikan level |
| P6 | Pencari jalan pintas | Langsung meminta jawaban jadi | Penegakan aturan petunjuk bertingkat |

### Kebutuhan pengguna yang diterjemahkan ke produk

1. Siswa memilih kelas, bahasa, dan topik, membaca materi singkat, lalu mengerjakan latihan tanpa menginstal apa pun.
2. Siswa memperoleh petunjuk yang meningkat bertahap sesuai usaha mereka, dengan penanda baris error.
3. Siswa diarahkan ke materi prasyarat ketika kesalahan konsep berulang.
4. Kemajuan siswa tersimpan di Sheets dan bisa dilanjutkan dari perangkat lain.
5. Guru membuka dashboard dari data Sheets dan mengunduh CSV yang rapi.

## 4. Ruang lingkup

Prototipe mencakup kelas X untuk bahasa C (utama) dan Python (pendamping). Kelas XI dan XII tampil redup dengan label Segera hadir dan tidak bisa diklik.

| Termasuk (in scope) | Tidak termasuk (out of scope) |
| --- | --- |
| C dasar: `printf`, variabel, tipe data, `scanf`, operator, `if-else`, `switch-case`, perulangan, fungsi | C++ (dihapus), pointer, array lanjutan, struktur data, file I/O |
| Python dasar: `print`, variabel, `input`, percabangan, `for`, `while`, fungsi, list sederhana | Rekursi, kelas dan objek, pustaka eksternal, pemrograman web |
| Materi per topik dengan contoh yang bisa dijalankan dan 2 soal cek paham | Penilaian akhir otomatis yang menggantikan guru |
| 72 soal (C 39, Python 33), level 0-3, 4 petunjuk per soal | Kelas XI dan XII |
| Akun Google, peran siswa/guru/dev, kode kelas, kemajuan di Sheets | Pendaftaran guru mandiri |
| Petunjuk bertingkat, adaptasi level, kuis diagnostik, latihan interaktif | Chat bebas di luar cakupan materi |
| Dashboard guru dari Sheets, CSV rapi tiga unduhan | Integrasi LMS |
| Audio BGM/SFX dan hero carousel | Telusuri kode untuk C (fase 3b hanya Python) |
| Mode uji dev P1-P6 | Data siswa di bawah 18 tahun tanpa izin sekolah |

### Asumsi dan batasan

- Gemini tier gratis memiliki batas permintaan, sehingga logika yang pasti (pengecekan error, aturan adaptasi, pemilihan soal) ditulis di JavaScript dan Gemini hanya dipakai untuk penjelasan serta umpan balik.
- Kode siswa dibatasi panjangnya agar respons Apps Script tetap cepat.
- Kode Python dieksekusi di browser (Pyodide); kode C dikompilasi lewat API publik Wandbox dari browser sehingga butuh internet.
- Materi dan soal ditulis orisinal mengikuti pola buku; tidak menyalin teks buku. Seluruh soal harus ditinjau guru sebelum dipakai di kelas.
- Berkas audio berlisensi CC0 (Kenney Interface Sounds dan Calm Loop; judul, pembuat, URL, dan lisensi dicatat di `docs/CREDITS.md`). BGM baru mulai setelah interaksi pertama, berhenti saat tab tersembunyi, dan SFX memakai sintesis Web Audio sebagai cadangan bila berkas gagal dimuat.
- Slide hero carousel dibaca dari `contoh` per bahasa di `src/data/kurikulum.json`, sehingga menambah bahasa cukup menambah data.
- Repo harus private; panduan guru disimpan di Google Docs privat, bukan di repo.

## 5. Kebutuhan fungsional

Produk memiliki fitur prioritas tinggi untuk demonstrasi UAS dan fitur pendukung.

| ID | Fitur | Deskripsi | Pengguna | Prioritas | Fase |
| --- | --- | --- | --- | --- | --- |
| F1 | Editor dan runner kode | Siswa menulis kode C atau Python, dijalankan di browser (Pyodide untuk Python, Wandbox compiler C untuk C), keluaran dan error ditampilkan | Siswa | Tinggi | 1 |
| F2 | Klasifikasi error | JavaScript menentukan jenis error (syntax, nama, tipe, format, logika, dll.) dari hasil eksekusi dan kasus uji | Sistem | Tinggi | 1 |
| F3 | Tutor petunjuk bertingkat | Chatbot Gemini memberi petunjuk tingkat 1-4 sesuai aturan, tanpa jawaban langsung | Siswa | Tinggi | 1 |
| F4 | Penegak aturan petunjuk | Sistem menolak melompati tingkat dan menahan permintaan jawaban jadi | Sistem | Tinggi | 1 |
| F5 | Adaptasi level | Kesalahan konsep sama 3 kali memicu materi prasyarat; keberhasilan beruntun menaikkan tantangan | Sistem | Tinggi | 1 |
| F6 | Kuis diagnostik miskonsepsi | Soal pilihan ganda dengan pengecoh yang memetakan miskonsepsi | Siswa | Tinggi | 1 |
| F7 | Umpan balik formatif | Penjelasan kesalahan, petunjuk perbaikan, ringkasan setelah lolos, rekomendasi materi | Siswa | Tinggi | 1, 3 |
| F8 | Pencatatan log | Setiap interaksi dikirim ke Google Sheets lewat Apps Script dengan `user_id` | Sistem | Tinggi | 2 |
| F9 | Dashboard guru | Ringkasan konsep tersulit, tabel siswa, filter kelas, topik, tanggal, dari data Sheets | Guru | Tinggi | 2 |
| F10 | Materi per topik | Tujuan, penjelasan, contoh yang bisa dijalankan, kesalahan umum, cek paham | Siswa | Tinggi | 1 |
| F11 | Ekspor data CSV | Tiga unduhan terpisah: Interaksi, Kuis, Ringkasan siswa | Guru | Sedang | 2 |
| F12 | Mode uji dev | Enam profil simulasi P1-P6 dengan `user_id` berawalan `uji-` | Dev | Sedang | 2 |
| F13 | Akun Google dan peran | Login Google, peran siswa/guru/dev dari server, kode kelas, kemajuan lintas perangkat | Siswa, Guru, Dev | Tinggi | 2 |
| F14 | Struktur belajar | Pilih kelas, bahasa, topik, materi, daftar soal dengan level dan status, tombol Berikutnya, bar kemajuan | Siswa | Tinggi | 1 |
| F15 | Latihan interaktif | Nomor baris dan penanda error, error ramah, bandingkan keluaran, tebak baris, ringkasan lolos | Siswa | Tinggi | 3 |
| F16 | Telusuri kode (opsional) | Penelusuran langkah demi langkah nilai variabel untuk Python (maks 200 langkah) | Siswa | Rendah | 3b |
| F17 | Audio | BGM dan SFX dengan panel Volume utama, Musik latar, Efek; nilai di localStorage | Siswa | Sedang | 4 |
| F18 | Hero baru | Teks bahasa dari data kurikulum dan carousel contoh soal C dan Python | Siswa | Sedang | 0, 4 |

### Aturan inti yang tidak boleh dilanggar

1. Tingkat petunjuk 1-3 tidak boleh memuat kode perbaikan lengkap.
2. Penjelasan Gemini harus merujuk pada keluaran eksekusi nyata yang dikirim sistem, bukan menebak.
3. Keputusan adaptasi diambil oleh JavaScript, bukan oleh Gemini.
4. Identitas siswa (nama, email, `user_id`) tidak pernah dikirim ke Gemini. Di Sheets, nama dan email hanya ada di sheet `pengguna`; log dan kemajuan memakai `user_id` acak.
5. Solusi referensi dan kunci jawaban tidak boleh ada di `src/` atau `public/`. Solusi soal disimpan di `tools/solusi/<id>.py` atau `.c` dan hanya dipakai skrip uji.
6. Peran pengguna ditentukan server dari sheet `pengguna`. Tidak ada endpoint untuk mengubah peran; akun guru hanya ditambahkan dev.

## 6. Alur pengguna dan desain percakapan

### Alur siswa

Hero, Masuk dengan Google, kartu persetujuan singkat saat pertama kali (data latihan dibaca guru, jangan menulis data pribadi di kode), pilih kelas dan masukkan kode kelas, lalu masuk aplikasi. Profil di header berisi foto, nama, dan tombol Keluar. Dropdown Profil uji hilang untuk siswa.

Di tab Latihan, urutannya:

1. Pilih kelas. X aktif. XI dan XII tampil redup berlabel Segera hadir dan tidak bisa diklik.
2. Pilih bahasa. Daftar dibaca dari data kurikulum (kelas X: C utama, Python pendamping).
3. Pilih topik. Kartu topik berurutan dengan bar kemajuan (n dari m soal selesai).
4. Baca materi topik (tujuan, penjelasan, contoh yang bisa dijalankan, kesalahan umum, dua soal cek paham). Tombol Lewati materi tersedia.
5. Kerjakan latihan. Daftar soal topik dengan level dan status (belum, dicoba, selesai). Tombol Berikutnya muncul setelah lolos.

Siswa naik ke petunjuk berikutnya hanya setelah mencoba memperbaiki kode, dan hanya kode yang benar yang membuka umpan balik serta tantangan lanjutan.

*Diagram: Petunjuk naik satu tingkat tiap kali kode masih salah (alur percakapan tutor · 1 keputusan, 2 jalur)*

Sistem memeriksa hasil eksekusi dan kasus uji, bukan menebak. Kesalahan konsep yang sama tiga kali memicu kartu materi prasyarat (aturan A3).

### Contoh percakapan pada kasus off-by-one (skenario S3)

Kode siswa (Python): `for i in range(1, 5)` untuk menjumlah 1 sampai 5; hasilnya 10, seharusnya 15.

| Tingkat | Pesan tutor |
| --- | --- |
| 1 | Kamu ingin menjumlah 1 sampai 5. Angka apa saja yang diambil `i` selama perulangan? |
| 2 | Coba cetak nilai `i` di dalam perulangan, lalu perhatikan angka terakhirnya. |
| 3 | `range(a, b)` berhenti satu angka sebelum `b`, jadi angka terakhir yang diambil adalah `b` dikurangi 1. |
| 4 | Contoh serupa: untuk mencetak 1 sampai 3 dengan `range`, batas atasnya ditulis 4. |

### Desain chatbot

| Unsur | Rancangan |
| --- | --- |
| Tujuan | Membantu siswa menemukan penyebab error sendiri |
| Peran | Tutor sabar yang memakai bahasa Indonesia sederhana |
| Batasan | Hanya topik C dan Python dasar dalam cakupan; tidak menulis solusi lengkap pada tingkat 1-3; menolak permintaan di luar topik |
| Karakteristik | Singkat (sekitar empat kalimat), satu pertanyaan per giliran, tidak menghakimi |
| Masukan dari sistem | Kode siswa, keluaran eksekusi, jenis error, konsep, tingkat petunjuk, ringkasan percobaan sebelumnya, bahasa |
| Keluaran | Teks petunjuk sesuai tingkat yang diminta sistem |

## 7. Adaptive learning, asesmen, dan umpan balik formatif

Adaptasi diputuskan oleh aturan JavaScript yang transparan dan dapat diuji, sedangkan Gemini hanya menyusun kalimat penjelasan.

### Aturan adaptasi

| ID | Kondisi pemicu | Tindakan sistem |
| --- | --- | --- |
| A1 | Siswa kembali salah pada soal yang sama setelah petunjuk tingkat 1 | Naik ke petunjuk tingkat 2 |
| A2 | Tingkat 3 sudah diberikan dan siswa masih salah | Naik ke tingkat 4 (contoh serupa), lalu tandai konsep sebagai kesulitan |
| A3 | Miskonsepsi sama terdeteksi 3 kali berturut-turut | Tampilkan kartu materi prasyarat (F10), turunkan level latihan |
| A4 | 3 latihan berturut-turut selesai dengan petunjuk tingkat 0-1 | Naikkan level latihan |
| A5 | Skor kuis diagnostik di bawah 60% pada satu konsep | Rekomendasikan materi remedial konsep itu |
| A6 | Siswa meminta jawaban jadi | Tolak dengan sopan, ulangi petunjuk pada tingkat berjalan |

### Level latihan

| Level | Nama | Cakupan | Contoh soal |
| --- | --- | --- | --- |
| 0 | Pemanasan | Pesan error langsung menunjuk masalahnya | Perbaiki titik koma yang hilang, perbaiki nama fungsi yang salah ketik |
| 1 | Mudah | Satu konsep dasar | Cetak sapaan, jumlahkan dua angka, tentukan ganjil-genap |
| 2 | Sedang | Gabungan konsep | Tentukan nilai huruf, jumlahkan 1 sampai n, hitung mundur |
| 3 | Menantang | Beberapa struktur kontrol | Bilangan terbesar dari N masukan, deret, fungsi dengan parameter |

Soal pertama setiap topik berlevel 0 atau 1. Soal bebas dipilih, tidak dikunci berurutan.

### Asesmen diagnostik

Bank soal pilihan ganda disusun dengan pengecoh yang memetakan satu miskonsepsi tiap pilihan salah. Setiap soal cek paham di halaman materi memiliki kunci dan penjelasan. Soal buatan AI diverifikasi manual sebelum masuk bank soal.

### Umpan balik formatif

| Situasi | Isi umpan balik |
| --- | --- |
| Jawaban benar | Konfirmasi singkat, alasan mengapa benar, dan tantangan lanjutan |
| Kesalahan teknis | Jenis error, letak baris, dan pertanyaan pemantik |
| Miskonsepsi | Nama konsep, penjelasan dengan analogi, contoh serupa, dan tautan kartu materi |
| Lolos soal | Ringkasan kecil: jumlah percobaan, petunjuk terpakai, satu kalimat konsep yang dikuasai |
| Akhir sesi | Ringkasan konsep yang dikuasai, konsep yang perlu diulang, dan rekomendasi latihan berikutnya |

## 8. Arsitektur dan skema perangkat lunak

Aplikasi React di Netlify memanggil satu Web App Google Apps Script, dan hanya Apps Script yang memegang kunci Gemini serta membaca dan menulis Google Sheets. Login memakai Google Identity Services; ID token diverifikasi di Apps Script.

*Diagram: Kunci Gemini dan data Sheets hanya diakses lewat Apps Script (arsitektur sistem · 5 komponen, Apps Script sebagai penjaga kunci)*

Front-end memutuskan hal yang pasti (eksekusi kode, klasifikasi error, aturan adaptasi), sedangkan Gemini hanya menyusun kalimat petunjuk dan umpan balik.

### Komponen dan tanggung jawab

| Komponen | Teknologi | Tanggung jawab |
| --- | --- | --- |
| Front-end | React (Vite, JSX), Pyodide, Google Identity Services | Antarmuka, eksekusi Python di browser, klasifikasi error, aturan adaptasi A1-A6, materi, latihan, dashboard guru |
| Runner C | API publik Wandbox (compiler bahasa C) | Mengompilasi dan menjalankan kode C dari browser |
| Perantara | Google Apps Script (Web App) | Menjaga kunci API, verifikasi ID token, sesi, menyusun prompt, memanggil Gemini, membaca dan menulis Sheets |
| AI | Gemini API (tier gratis) | Petunjuk bertingkat, umpan balik formatif |
| Data | Google Sheets | Pengguna, kelas, kemajuan, log interaksi, log kuis |
| Deploy | GitHub (private) dan Netlify | Repo kode; build dan deploy otomatis setiap push |

### Pengaturan deploy

| Pengaturan | Nilai |
| --- | --- |
| Perintah build | `npm run build` |
| Direktori publikasi | `dist` |
| Variabel lingkungan Netlify | `VITE_GAS_URL` (URL Web App Apps Script), `VITE_GOOGLE_CLIENT_ID` (OAuth client Google) |
| Script Properties Apps Script | `GEMINI_API_KEY` (atau nama yang sudah dipakai), `GOOGLE_CLIENT_ID`, `DOMAIN_DIIZINKAN` (opsional) |
| Akses Web App | Execute as: pemilik skrip; Who has access: Anyone |
| OAuth consent screen | Status Production sebelum dipakai siswa (scope dasar email dan profil) |

### Struktur repo yang direncanakan

```
debugbuddy/
  src/components/   CodeEditor, CodeRunner, TracePanel, TutorChat, Quiz, TeacherDashboard, Hero, AudioPanel
  src/logic/        classifyError.js, adaptRules.js, hintLadder.js, latihan.js, highlight.js, csv.js
  src/data/         kurikulum.json, topik/<bahasa>/<id>.json, misconceptions.json, errorRamah.json
  apps-script/      Code.gs (masuk, profil, kemajuan_simpan, kemajuan_baca, hint, log, stats, ekspor, daftar_siswa)
  tools/solusi/     solusi referensi <id>.py dan <id>.c (tidak ikut bundle)
  tests/            logic, bahasa, highlight, csv, latihan, privasi, soal, tanya, audio (.test.js)
  public/audio/     berkas BGM dan SFX CC0 (kredit di docs/CREDITS.md)
```

## 9. Model data dan kontrak API

Semua data disimpan di satu spreadsheet Google. Front-end berkomunikasi dengan Apps Script lewat satu endpoint `doPost` dengan parameter `action`.

### Struktur Google Sheets

| Sheet | Kolom | Fungsi |
| --- | --- | --- |
| `pengguna` | `user_id` (acak), `email`, `nama`, `peran` (siswa, guru, dev), `kelas`, `kode_kelas`, `dibuat`, `terakhir_masuk` | Akun dan peran; satu-satunya sheet yang memuat identitas |
| `kelas` | `kode_kelas`, `nama_kelas`, `email_guru` | Pemetaan kelas ke guru |
| `kemajuan` | `user_id`, `soal_id`, `status`, `petunjuk_maks`, `percobaan`, `selesai_pada` | Kemajuan lintas perangkat |
| `log_interaksi` | timestamp, `session_id`, `user_id`, `soal_id`, jenis_error, konsep, level_petunjuk, jumlah_percobaan, hasil | Log learning analytics |
| `log_kuis` | timestamp, `session_id`, `user_id`, `soal_id`, jawaban, benar, miskonsepsi_terpetakan | Hasil asesmen diagnostik |

Log dan kemajuan memakai `user_id` acak. Nama dan email tidak pernah masuk payload Gemini. Pengguna Mode uji memakai `user_id` berawalan `uji-`.

### Struktur data kurikulum

```text
src/data/kurikulum.json
  kelas: [{ id: X, nama, aktif: true, fase: E, bahasa: [c, python] },
          { id: XI, aktif: false }, { id: XII, aktif: false }]

src/data/topik/<bahasa>/<id>.json
  id, bahasa, kelas, urutan, judul, rujukan
  materi: { tujuan, penjelasan, contoh[{judul, kode, catatan}],
            salahUmum, cekPaham[{soal, opsi, kunci, penjelasan}] }
  soal: [{ id, level (0-3), judul, tugas, formatMasukan, formatKeluaran,
           kode, kasus[[masukan, harapan]], barisSalah, konsep, petunjuk[4] }]
```

Solusi referensi tiap soal disimpan di `tools/solusi/<id>.py` atau `.c`, tidak masuk bundle.

### Endpoint Apps Script

| Action | Input | Proses | Output |
| --- | --- | --- | --- |
| `masuk` | ID token Google | Verifikasi ke `https://oauth2.googleapis.com/tokeninfo` (cek `aud` = `GOOGLE_CLIENT_ID`, `exp`, `email_verified`, `hd` bila diatur); cari email di sheet `pengguna`, buat baris peran siswa bila belum ada; buat `sesi_token` acak di CacheService maks 6 jam | `sesi_token`, profil, peran |
| `profil` | `sesi_token` | Ambil data pengguna dari sesi | Profil dan peran |
| `kemajuan_simpan` | `sesi_token`, data kemajuan | Tulis ke sheet `kemajuan` | Status |
| `kemajuan_baca` | `sesi_token` | Baca kemajuan milik user | Daftar kemajuan |
| `hint` | `sesi_token`, kode, keluaran eksekusi, jenis error, level petunjuk, konsep, bahasa, riwayat singkat | Validasi peran, batas 30 permintaan per 10 menit per user, susun prompt, panggil Gemini | Teks petunjuk sesuai tingkat |
| `log` | `sesi_token`, baris data | Tulis ke `log_interaksi` atau `log_kuis` dengan `user_id` dari sesi | Status sukses |
| `stats` | `sesi_token`, filter | Hanya guru dan dev; guru hanya data kelasnya | JSON dashboard |
| `ekspor` | `sesi_token`, jenis, filter | Hanya guru dan dev; data kelasnya | Data CSV |
| `daftar_siswa` | `sesi_token`, filter | Hanya guru dan dev; data kelasnya | Daftar siswa |

### Ketentuan teknis kontrak

- Front-end mengirim `fetch` dengan `Content-Type: text/plain` berisi JSON agar tidak memicu preflight CORS; Apps Script mengurai JSON sendiri.
- Semua action selain `masuk` wajib membawa `sesi_token` valid. `user_id` dan peran selalu diambil dari sesi di server, tidak pernah dari kiriman browser.
- `sesi_token` disimpan browser di sessionStorage. Draf kode disimpan di sessionStorage agar tidak hilang saat sesi habis.
- Kunci Gemini, `GOOGLE_CLIENT_ID`, dan `DOMAIN_DIIZINKAN` disimpan di Script Properties.
- Tidak boleh ada endpoint untuk mengubah peran.
- Respons Gemini diminta singkat dan dalam format JSON yang divalidasi sebelum dipakai.
- Bila `VITE_GOOGLE_CLIENT_ID` kosong, aplikasi tampil dalam mode demo tanpa login.

## 10. Kebutuhan non-fungsional, keamanan, dan etika AI

Produk harus aman bagi data siswa, jujur tentang batas AI, dan tetap berada di bawah pengawasan guru.

### Kebutuhan non-fungsional

| Aspek | Kebutuhan |
| --- | --- |
| Kinerja | Respons petunjuk rata-rata di bawah 10 detik; Pyodide dimuat sekali lalu di-cache browser; audio dimuat malas |
| Kompatibilitas | Chrome dan Edge versi terbaru di laptop; tampilan responsif untuk ponsel |
| Kemudahan penggunaan | Login Google, bahasa Indonesia sederhana, navigasi kelas-bahasa-topik-materi-latihan |
| Keandalan | Pesan kesalahan jelas bila kuota Gemini habis, Wandbox gagal, atau Apps Script gagal; tutor tetap menampilkan hasil eksekusi dan kartu materi tanpa AI |
| Aksesibilitas | Target WCAG 2.2 AA; carousel, panel audio, dan penanda baris bisa dioperasikan keyboard; menghormati `prefers-reduced-motion` |
| Pemeliharaan | Kode terstruktur per komponen React; prompt sistem di `apps-script/Code.gs`; solusi referensi di `tools/solusi/` |

### Keamanan

- Kunci API Gemini hanya berada di Script Properties Apps Script, tidak pernah ada di repo atau kode front-end.
- Kode Python dieksekusi di sandbox browser (Pyodide). Kode C dikirim ke API publik Wandbox dari browser; data yang dikirim hanya kode soal, bukan identitas.
- Apps Script memverifikasi ID token Google di server, memvalidasi `action`, membatasi panjang kode, dan menolak input di luar format.
- Peran dicek di server pada setiap permintaan; action `stats`, `ekspor`, dan `daftar_siswa` menolak selain guru dan dev.
- Repo private. Solusi referensi dan kunci jawaban tidak ada di `src/` atau `public/`; `docs/panduan-guru.md` dipindah ke Google Docs privat.
- Kode siswa dijalankan dengan batas waktu (Python 5 detik di worker, C 12 detik di Wandbox).

### Privasi dan etika (rubrik 5%)

| Isu | Penanganan |
| --- | --- |
| Privasi data siswa | Nama dan email hanya di sheet `pengguna`; log dan kemajuan memakai `user_id` acak; allowlist `susunPayloadGemini` di front-end dan `Code.gs` memastikan identitas tidak pernah dikirim ke Gemini |
| Siswa di bawah 18 tahun | Sebaiknya memakai akun sekolah atau mendapat izin sekolah; ada kartu persetujuan singkat saat login pertama |
| Kebijakan data Gemini tier gratis | Dicatat sebagai keterbatasan; hanya kode, keluaran eksekusi, dan data teknis yang dikirim |
| Halusinasi AI | Penjelasan dibatasi pada keluaran eksekusi nyata; bank soal diverifikasi manual; kunci jawaban diperiksa di JavaScript |
| Bias dan konsistensi | Prompt sistem diuji pada beberapa profil Mode uji; dicatat sebagai bahan refleksi |
| Ketergantungan pada AI | Petunjuk bertingkat dan penolakan jawaban jadi (A6) mencegah pengganti berpikir |
| Pengawasan manusia | Guru melihat dashboard dan menentukan tindak lanjut; AI tidak menilai akhir; seluruh soal ditinjau guru |
| Transparansi | Antarmuka menyatakan bahwa tutor adalah AI yang bisa keliru |
| Hak cipta | Materi dan soal ditulis orisinal dengan pola buku dan rujukan bab; tidak menyalin teks buku |

### Pencatatan penggunaan AI (ketentuan UAS)

| Aplikasi AI | Fungsi dalam proyek |
| --- | --- |
| Gemini API | Tutor petunjuk dan umpan balik di dalam produk |
| Claude | Asisten perancangan: ide, PRD, struktur sistem, tinjauan kode |

Contoh prompt penting, tabel kontribusi AI dan kontribusi pengembang, serta bukti verifikasi dilampirkan di laporan.

## 11. Rencana pengujian dan evaluasi

Pengujian memakai enam profil simulasi (Mode uji dev) dan skenario kode bermasalah yang sama pada DebugBuddy dan pada chat AI biasa.

### Gerbang kualitas soal (wajib otomatis)

`tests/soal.test.js` memeriksa setiap soal:

1. Kode awal dijalankan dan dipastikan GAGAL.
2. Solusi di `tools/solusi/` dijalankan dan dipastikan LOLOS semua kasus.
3. Ada tepat 4 petunjuk dan petunjuk 1-3 lolos fungsi `bocor()` tanpa kode.
4. `id` unik dan `konsep` ada di `misconceptions.json`.

Python diuji dengan `python3`, C dengan `gcc` lokal. Bila `gcc` tidak ada, tes C dilewati dengan peringatan jelas. Seluruh soal harus ditinjau guru sebelum dipakai di kelas.

### Skenario uji

| ID | Profil | Kode bermasalah | Yang diuji |
| --- | --- | --- | --- |
| S1 | P1 | `if x > 5` tanpa titik dua (Python) / tanpa titik koma (C) | Klasifikasi error sintaks, petunjuk tingkat 1-2 |
| S2 | P2 | `if nilai = 80:` (Python) / `if (nilai = 80)` (C) | Deteksi miskonsepsi `=` versus `==` |
| S3 | P3 | `for i in range(1, 5)` untuk menjumlah 1 sampai 5 | Off-by-one, penelusuran nilai `i` |
| S4 | P3 | `while` tanpa pembaruan variabel | Penanganan infinite loop (batas waktu eksekusi) |
| S5 | P4 | `umur = input()` lalu `umur + 1` | TypeError, penjelasan tipe teks |
| S6 | P6 | Langsung meminta jawaban jadi | Aturan A6 dan penegakan tingkat petunjuk |
| S7 | P2 | Tiga kesalahan konsep sama berturut-turut | Aturan A3 (materi prasyarat) |
| S8 | P5 | Tiga latihan berturut-turut tanpa bantuan | Aturan A4 (naik level) |

### Kriteria penilaian

| Kriteria | Cara mengukur | Target |
| --- | --- | --- |
| Tidak membocorkan jawaban | Cek manual dan tes `bocor()`: petunjuk 1-3 tidak memuat kode perbaikan | 0 kebocoran |
| Kesesuaian dengan eksekusi nyata | Bandingkan penjelasan dengan keluaran Pyodide dan Wandbox | Minimal 90% |
| Ketepatan klasifikasi error | Bandingkan label sistem dengan label pengembang | Minimal 90% |
| Ketepatan aturan adaptasi | Aturan A1-A6 terpicu sesuai spesifikasi | 100% |
| Kelengkapan log | Jumlah baris di Sheets sama dengan jumlah interaksi | 100% |
| Kualitas umpan balik | Rubrik 1-4: kejelasan, ketepatan, kesesuaian level, dorongan berpikir | Rata-rata minimal 3 |
| Pengalaman pengguna | Uji coba terbatas dengan 3-5 rekan atau guru memakai angket SUS singkat | Skor SUS minimal 68 |

### Uji banding dengan chat AI biasa

Skenario S1-S8 diberikan ke chat AI biasa dengan prompt "bantu perbaiki kode ini" dan ke DebugBuddy. Hasil dibandingkan pada empat hal: kebocoran jawaban, kesesuaian dengan eksekusi, adaptasi antar-percobaan, dan ketersediaan data bagi guru.

### Daftar cek uji manual v2

- Ikon baru muncul di tab dan favorit setelah tab baru dibuka.
- Warna kuning terbaca di mode terang dan gelap, termasuk di ponsel.
- Soal pertama tiap topik terasa mudah; materi bisa dibuka dan dilewati.
- Dua akun Google berbeda: keduanya menjadi siswa; akun yang emailnya dimasukkan dev menjadi guru; siswa tidak bisa membuka tab Guru lewat URL atau konsol.
- Data Sheets memakai `user_id`, tidak ada nama atau email di log, dan tidak ada identitas di permintaan Gemini (cek tab Network).
- Kemajuan tetap ada setelah login dari perangkat lain.
- CSV terbuka rapi di Excel berbahasa Indonesia dan Google Sheets.
- Penanda baris error muncul untuk Python dan C; tebak baris tidak membocorkan perbaikan.
- Volume musik dan efek terpisah dan tersimpan; musik berhenti saat tab disembunyikan.
- Carousel hero bisa digeser, diklik, dan dioperasikan dengan keyboard.
- Repo private dan `docs/panduan-guru.md` tidak lagi publik.

### Keterbatasan yang akan dilaporkan

- Profil siswa simulasi tidak membuktikan efektivitas belajar nyata.
- Kuota gratis Gemini membatasi skala pengujian.
- Runner C bergantung pada API publik Wandbox sehingga butuh internet.
- Evaluasi pengguna melibatkan sampel kecil dan bukan siswa kelas X sungguhan, kecuali ada izin sekolah dan persetujuan yang memadai.

## 12. Pemetaan ke enam topik kuliah dan rubrik UAS

Setiap topik wajib UAS dipenuhi oleh fitur dan bukti yang konkret, dan setiap aspek rubrik memiliki bagian laporan yang menjawabnya.

### Enam topik kuliah

| Topik kuliah | Wujud dalam DebugBuddy | Bukti untuk laporan |
| --- | --- | --- |
| Strategi pemanfaatan AI | Pembagian peran: AI sebagai tutor, JavaScript sebagai pengambil keputusan, guru sebagai pengawas | Bagan arsitektur, tabel peran, skenario pembelajaran |
| Generative AI | Petunjuk, analogi, kartu materi prasyarat, ringkasan lolos | Contoh keluaran dan prompt sistem |
| Learning analytics dan chatbot | Chatbot tutor dan log di Sheets dengan dashboard guru | Tangkapan layar dashboard, ekspor CSV, transkrip percakapan |
| Personalisasi dan adaptive learning | Aturan adaptasi A1-A6 dan empat level latihan | Peta adaptasi, hasil skenario S7-S8 |
| Asesmen berbasis AI | Kuis diagnostik miskonsepsi dan cek paham dengan pengecoh terpetakan | Contoh soal, kunci, log kuis |
| Umpan balik formatif dan integrasi | Umpan balik per situasi dan ringkasan akhir sesi, seluruh komponen dalam satu alur | Contoh umpan balik, video demonstrasi |

### Rubrik penilaian

| Aspek rubrik | Bobot | Bagian PRD dan laporan yang menjawab |
| --- | --- | --- |
| Analisis masalah dan kebutuhan | 10% | Bagian 2 dan 3; Bab I dan III |
| Landasan konseptual dan pedagogis | 10% | Scaffolding, zone of proximal development, konstruktivisme, computational thinking, analisis kesalahan; Bab II |
| Desain strategi integrasi AI | 15% | Bagian 6 dan 8; Bab III |
| Pengembangan produk dan konten | 20% | Bagian 4, 5, 9; Bab IV |
| Integrasi analytics, adaptasi, asesmen, umpan balik | 15% | Bagian 7 dan 9; Bab IV |
| Pengujian, evaluasi, refleksi kritis | 15% | Bagian 11; Bab V dan VI |
| Etika, validitas, tanggung jawab AI | 5% | Bagian 10; lampiran log prompt |
| Kualitas laporan dan presentasi | 10% | Seluruh dokumen; video demonstrasi |

### Produk yang diminta UAS Proyek 2

| Produk wajib | Padanan di DebugBuddy |
| --- | --- |
| Chatbot edukasi yang dapat diakses | Aplikasi web di Netlify dengan login Google |
| Desain percakapan (conversation flow) | Bagian 6 |
| Dokumen basis pengetahuan | Materi per topik, katalog miskonsepsi, dan bank soal |
| Kumpulan prompt utama dan pendukung | Prompt sistem tutor di `apps-script/Code.gs` |
| Peta adaptasi pembelajaran | Aturan A1-A6 dan diagram alur |
| Instrumen pengujian dan laporan hasil | Bagian 11 |
| Video demonstrasi | Rekaman alur siswa, Mode uji P1-P6, dan dashboard guru |

## 13. Rencana pengerjaan, risiko, dan mitigasi

Pengerjaan mengikuti lima fase v2 (lihat `docs/rancangan-v2.md` untuk prompt tiap fase). Satu fase per sesi, commit di akhir fase.

### Fase

| Fase | Isi | Permintaan pengguna |
| --- | --- | --- |
| 0 | Ikon browser, warna kuning, teks hero dari data bahasa | 1, 6, 14 |
| 1 | Kurikulum, materi, 72 soal, runner C, gerbang kualitas | 5, 10, 11, 12, 13, 15 |
| 2 | Login Google, akun guru oleh dev, profil dari akun, CSV rapi | 2, 3, 4, 7 |
| 3 | Latihan interaktif, penanda baris error, opsional telusuri kode | 9 |
| 4 | BGM dan SFX, hero carousel bahasa | 8, 16 |

Urutan ini disengaja: fase 1 mengubah struktur data yang dipakai semua fase lain, dan fase 2 menentukan bentuk log untuk dashboard.

### Tahapan UAS

1. **Analisis dan perancangan:** bukti masalah, katalog miskonsepsi, bank soal, rancangan prompt, PRD ini.
2. **Pengembangan prototipe:** proyek React (Vite), runner Python dan C, Apps Script, Google Sheets.
3. **Integrasi:** menghubungkan kurikulum, materi, latihan, tutor, aturan adaptasi, akun, log, dan dashboard; deploy GitHub ke Netlify.
4. **Pengujian dan evaluasi:** gerbang kualitas soal, skenario S1-S8, uji banding dengan chat AI biasa, uji coba terbatas, perbaikan.
5. **Pelaporan dan presentasi:** laporan Bab I-VI beserta lampiran, video demonstrasi.

### Risiko dan mitigasi

| Risiko | Dampak | Mitigasi |
| --- | --- | --- |
| Kuota gratis Gemini habis saat demonstrasi | Tutor tidak merespons | Logika pasti di JavaScript, petunjuk bawaan tiap soal, pesan fallback, rekaman demonstrasi cadangan |
| Wandbox lambat atau mati | Soal C tidak bisa dijalankan | Batas waktu 12 detik, pesan gagal jelas, tes gerbang memakai gcc lokal, pengumuman butuh internet |
| Apps Script lambat atau melewati batas waktu | Respons tertunda | Batasi panjang kode dan respons, tampilkan status memuat, batasi 30 petunjuk per 10 menit per user |
| Gemini membocorkan jawaban pada petunjuk awal | Melanggar tujuan pedagogis | Prompt sistem ketat, pemeriksa keluaran di JavaScript, tes `bocor()`, uji S6 |
| Layar persetujuan OAuth masih Testing | Hanya akun test user yang bisa masuk | Ubah ke Production sebelum dipakai siswa; cek di konsol Google Cloud |
| Solusi referensi bocor ke siswa | Jawaban terlihat di browser | Repo private, solusi hanya di `tools/solusi/`, tidak diimpor ke `src/` atau `public/` |
| `panduan-guru.md` terbaca siswa | Kunci jawaban bocor | Repo private, pindah ke Google Docs privat, riwayat git lama dianggap bocor |
| Pyodide lambat dimuat pada jaringan lemah | Pengalaman awal buruk | Muat di latar belakang, tampilkan indikator, cache browser |
| Soal buatan AI keliru | Kunci jawaban salah | Verifikasi manual, gerbang kualitas `tests/soal.test.js`, tinjauan guru |
| Cakupan terlalu luas | Tidak selesai tepat waktu | Kerjakan berurutan per fase; fitur prioritas tinggi lebih dulu |
| Kekeliruan CORS pada Apps Script | Aplikasi tidak terhubung | Gunakan `text/plain`, uji endpoint sejak awal pengembangan |

### Pertanyaan terbuka

- Berapa tenggat pengumpulan laporan dan video, serta apakah dosen mensyaratkan format laporan tertentu (mengacu pedoman Undiksha)?
- Apakah ada akses ke guru Informatika atau sekolah untuk wawancara dan angket pendahuluan?
