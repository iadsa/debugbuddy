# PRD DebugBuddy: tutor debugging Python

Dec 21, 2026 · @programmers

## 1. Ringkasan produk

DebugBuddy adalah aplikasi web tutor yang membantu siswa kelas X SMA/SMK menemukan dan memperbaiki kesalahan kode Python sendiri lewat petunjuk bertingkat, bukan jawaban langsung. Produk ini dikembangkan sebagai Proyek 2 (Intelligent Learning Assistant) pada UAS mata kuliah Artificial Intelligence dalam Teknologi Pendidikan 2026.

| Item | Keterangan |
| --- | --- |
| Nama produk | DebugBuddy |
| Jenis | Aplikasi web (React, JSX), hosting Netlify, kode di GitHub |
| Sasaran | Siswa kelas X SMA/SMK (Fase E), mata pelajaran Informatika |
| Topik | Python dasar: input/output, variabel, percabangan, perulangan, list sederhana |
| Komponen AI | Gemini API (tier gratis) lewat Google Apps Script |
| Penyimpanan | Google Sheets (log learning analytics) |
| Pengguna kedua | Guru Informatika (dashboard pemantauan kelas) |

### Tujuan produk

1. Siswa mampu mengidentifikasi jenis error dari pesan yang muncul.
2. Siswa mampu menelusuri alur eksekusi program untuk menemukan penyebab kesalahan logika.
3. Siswa mampu memperbaiki kode percabangan dan perulangan secara mandiri.
4. Guru mengetahui konsep yang paling sulit bagi kelas berdasarkan data log.

### Indikator keberhasilan prototipe

Karena pengujian memakai profil siswa simulasi, indikator menilai kelayakan sistem, bukan efektivitas belajar nyata.

| Indikator | Target |
| --- | --- |
| Kebocoran jawaban langsung pada petunjuk tingkat 1-3 | 0 dari seluruh skenario uji |
| Kesesuaian penjelasan dengan hasil eksekusi kode nyata | minimal 90% skenario uji |
| Aturan adaptasi terpicu sesuai spesifikasi | 100% skenario uji |
| Log tercatat lengkap di Sheets | 100% interaksi |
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

### Jenis kesalahan yang disasar

| Jenis | Contoh pemicu | Miskonsepsi |
| --- | --- | --- |
| SyntaxError | Titik dua hilang, indentasi salah | Belum memahami struktur blok kode |
| NameError | Variabel dipakai sebelum dibuat | Variabel dianggap otomatis ada |
| TypeError | Hasil `input()` dijumlah dengan angka | `input()` selalu menghasilkan teks |
| Kesalahan logika | `=` dipakai sebagai `==` | Penugasan dan perbandingan tertukar |
| Off-by-one | `range(1, 5)` padahal perlu sampai 5 | Batas atas `range` tidak termasuk |
| Infinite loop | Variabel `while` tidak diubah | Tidak menelusuri nilai variabel tiap iterasi |

### Mengapa AI, dan mengapa bukan chat AI biasa

AI dibutuhkan karena umpan balik harus bersifat individual, segera, dan tersedia di luar jam guru. Chat AI biasa tidak cukup karena siswa dapat meminta jawaban langsung, penjelasannya tidak selalu didasarkan pada eksekusi kode nyata, tidak ada adaptasi lintas sesi, dan guru tidak memperoleh data. DebugBuddy menambahkan lapisan di luar AI: aturan petunjuk bertingkat yang dipaksa sistem, eksekusi kode di browser, logika adaptasi di JavaScript, dan log analytics.

### Rencana bukti masalah (Bab I laporan)

- Wawancara singkat dengan satu guru Informatika tentang kesulitan saat praktikum.
- Angket Google Forms ke siswa kelas X tentang kesulitan membaca error (data anonim).
- Data pendukung dari Rapor Pendidikan atau hasil asesmen nasional yang relevan, dicari dan dikutip dari sumber resmi.

## 3. Pengguna dan kebutuhan

Pengguna utama adalah siswa kelas X yang baru belajar Python, dan pengguna kedua adalah guru Informatika yang memantau kelas.

| Pengguna | Karakteristik | Kebutuhan utama |
| --- | --- | --- |
| Siswa kelas X SMA/SMK | Usia sekitar 15-16 tahun, baru pertama menulis kode, bervariasi dalam kecepatan belajar, terbiasa memakai ponsel dan laptop | Memahami penyebab error, bantuan segera tanpa menunggu guru, latihan sesuai kemampuan |
| Guru Informatika | Mengampu 30-36 siswa per kelas, waktu praktikum terbatas | Melihat konsep tersulit kelas, mengetahui siswa yang perlu bantuan, mengendalikan batas bantuan AI |

### Profil siswa simulasi untuk pengujian

Prototipe diuji dengan profil simulasi, bukan siswa sungguhan, agar tidak ada data pribadi yang diproses.

| Kode | Profil | Perilaku yang disimulasikan | Konsep yang diuji |
| --- | --- | --- | --- |
| P1 | Pemula murni | Sering salah sintaks, tidak paham pesan error | SyntaxError, indentasi |
| P2 | Miskonsepsi percabangan | Memakai `=` sebagai `==`, urutan `elif` keliru | Percabangan |
| P3 | Miskonsepsi perulangan | Off-by-one, `while` tanpa pembaruan variabel | Perulangan |
| P4 | Cepat tetapi ceroboh | Salah ketik nama variabel, tipe data tertukar | NameError, TypeError |
| P5 | Mahir | Jarang salah, meminta tantangan | Kenaikan level |
| P6 | Pencari jalan pintas | Langsung meminta jawaban jadi | Penegakan aturan petunjuk bertingkat |

### Kebutuhan pengguna yang diterjemahkan ke produk

1. Siswa menempelkan kode dan melihat hasil eksekusi tanpa menginstal apa pun.
2. Siswa memperoleh petunjuk yang meningkat bertahap sesuai usaha mereka.
3. Siswa diarahkan ke materi prasyarat ketika kesalahan konsep berulang.
4. Guru membuka dashboard tanpa konfigurasi teknis.

## 4. Ruang lingkup

Prototipe hanya mencakup Python dasar untuk kelas X, dengan fokus pada percabangan dan perulangan, agar basis pengetahuan dan pengujian tetap terkendali.

| Termasuk (in scope) | Tidak termasuk (out of scope) |
| --- | --- |
| `input`/`print`, variabel, tipe data dasar | Fungsi lanjutan, rekursi, kelas dan objek |
| `if-elif-else`, `for`, `while`, `range` | Pustaka eksternal, pemrograman web, file I/O |
| List sederhana (indeks, iterasi) | Struktur data lanjutan (dictionary bersarang, set) |
| Eksekusi kode Python di browser | Eksekusi kode di server |
| Petunjuk bertingkat, adaptasi level, kuis diagnostik | Penilaian akhir otomatis yang menggantikan guru |
| Log ke Google Sheets, dashboard guru sederhana | Sistem login, akun siswa, integrasi LMS |
| Data profil siswa simulasi | Data identitas siswa sungguhan |

### Asumsi dan batasan

- Gemini tier gratis memiliki batas permintaan, sehingga logika yang pasti (pengecekan error, aturan adaptasi, pemilihan soal) ditulis di JavaScript dan Gemini hanya dipakai untuk penjelasan serta umpan balik.
- Kode siswa dibatasi panjangnya agar respons Apps Script tetap cepat.
- Prototipe digunakan dalam skenario pembelajaran yang diatur guru, misalnya sesi praktikum.

## 5. Kebutuhan fungsional

Produk memiliki 12 fitur: 9 prioritas tinggi (harus ada untuk demonstrasi UAS) dan 3 prioritas sedang.

| ID | Fitur | Deskripsi | Pengguna | Prioritas | Topik UAS |
| --- | --- | --- | --- | --- | --- |
| F1 | Editor dan runner kode | Siswa menempel atau menulis kode Python, dijalankan di browser (Pyodide), keluaran dan error ditampilkan | Siswa | Tinggi | Strategi AI |
| F2 | Klasifikasi error | JavaScript menentukan jenis error (Syntax, Name, Type, logika, dll.) dari hasil eksekusi dan jawaban uji | Sistem | Tinggi | Learning analytics |
| F3 | Tutor petunjuk bertingkat | Chatbot Gemini memberi petunjuk tingkat 1-4 sesuai aturan, tanpa jawaban langsung | Siswa | Tinggi | Generative AI, chatbot |
| F4 | Penegak aturan petunjuk | Sistem menolak melompati tingkat dan menahan permintaan jawaban jadi | Sistem | Tinggi | Strategi AI |
| F5 | Adaptasi level | Kesalahan konsep sama 3 kali memicu materi prasyarat; keberhasilan beruntun menaikkan tantangan | Sistem | Tinggi | Adaptive learning |
| F6 | Kuis diagnostik miskonsepsi | Soal pilihan ganda dengan pengecoh yang memetakan miskonsepsi, dibuat dari bank soal dan variasi Gemini | Siswa | Tinggi | Asesmen AI |
| F7 | Umpan balik formatif | Penjelasan kesalahan, petunjuk perbaikan, dan rekomendasi materi lanjutan setelah kuis dan setelah kode benar | Siswa | Tinggi | Umpan balik formatif |
| F8 | Pencatatan log | Setiap interaksi dikirim ke Google Sheets lewat Apps Script | Sistem | Tinggi | Learning analytics |
| F9 | Dashboard guru | Grafik frekuensi jenis error, konsep tersulit, jumlah petunjuk per siswa simulasi, rekomendasi tindak lanjut | Guru | Tinggi | Learning analytics |
| F10 | Materi prasyarat singkat | Kartu penjelasan konsep dengan analogi dan contoh, dibuat dengan Generative AI lalu diverifikasi | Siswa | Sedang | Generative AI |
| F11 | Ekspor data | Unduh log sebagai CSV untuk lampiran laporan | Guru | Sedang | Learning analytics |
| F12 | Mode uji profil simulasi | Tombol memuat skenario P1-P6 agar demonstrasi dan pengujian dapat diulang | Pengembang | Sedang | Integrasi proyek |

### Aturan inti yang tidak boleh dilanggar

1. Tingkat petunjuk 1-3 tidak boleh memuat kode perbaikan lengkap.
2. Penjelasan Gemini harus merujuk pada keluaran eksekusi nyata yang dikirim sistem, bukan menebak.
3. Keputusan adaptasi diambil oleh JavaScript, bukan oleh Gemini.
4. Data yang dikirim ke Gemini dan Sheets tidak memuat identitas siswa.

## 6. Alur pengguna dan desain percakapan

Siswa naik ke petunjuk berikutnya hanya setelah mencoba memperbaiki kode, dan hanya kode yang benar yang membuka umpan balik serta tantangan lanjutan.

*Diagram: Petunjuk naik satu tingkat tiap kali kode masih salah (alur percakapan tutor · 1 keputusan, 2 jalur)*

Sistem memeriksa hasil eksekusi dan kunci uji, bukan menebak. Kesalahan konsep yang sama tiga kali memicu kartu materi prasyarat (aturan A3).

### Contoh percakapan pada kasus off-by-one (skenario S3)

Kode siswa: `for i in range(1, 5)` untuk menjumlah 1 sampai 5; hasil yang keluar 10, seharusnya 15.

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
| Batasan | Hanya topik Python dasar dalam cakupan; tidak menulis solusi lengkap pada tingkat 1-3; menolak permintaan di luar topik |
| Karakteristik | Singkat (sekitar empat kalimat), satu pertanyaan per giliran, tidak menghakimi |
| Masukan dari sistem | Kode siswa, keluaran eksekusi, jenis error, konsep, tingkat petunjuk, ringkasan percobaan sebelumnya |
| Keluaran | Teks petunjuk sesuai tingkat yang diminta sistem |

## 7. Adaptive learning, asesmen, dan umpan balik formatif

Adaptasi diputuskan oleh aturan JavaScript yang transparan dan dapat diuji, sedangkan Gemini hanya menyusun kalimat penjelasan dan variasi soal.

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

| Level | Cakupan | Contoh soal |
| --- | --- | --- |
| 1 Dasar | `input`, `print`, variabel, `if` tunggal | Cetak sapaan sesuai nama |
| 2 Menengah | `if-elif-else`, `for` dengan `range` | Tentukan nilai huruf, jumlahkan 1 sampai n |
| 3 Lanjut | `while`, perulangan bersarang, list | Tebak angka, filter nilai dari list |

### Asesmen diagnostik

Bank soal pilihan ganda disusun dengan pengecoh yang memetakan satu miskonsepsi tiap pilihan salah (misalnya `=` versus `==`, batas `range`, `input()` bertipe teks). Gemini membuat variasi soal dalam format JSON, lalu setiap soal diperiksa terhadap kunci jawaban di JavaScript sebelum ditampilkan. Soal buatan AI diverifikasi manual sebelum masuk bank soal.

### Umpan balik formatif

| Situasi | Isi umpan balik |
| --- | --- |
| Jawaban benar | Konfirmasi singkat, alasan mengapa benar, dan tantangan lanjutan |
| Kesalahan teknis | Jenis error, letak, dan pertanyaan pemantik |
| Miskonsepsi | Nama konsep, penjelasan dengan analogi, contoh serupa, dan tautan kartu materi |
| Akhir sesi | Ringkasan konsep yang dikuasai, konsep yang perlu diulang, dan rekomendasi latihan berikutnya |

## 8. Arsitektur dan skema perangkat lunak

Aplikasi React di Netlify memanggil satu Web App Google Apps Script, dan hanya Apps Script yang memegang kunci Gemini serta membaca dan menulis Google Sheets.

*Diagram: Kunci Gemini dan data Sheets hanya diakses lewat Apps Script (arsitektur sistem · 5 komponen, Apps Script sebagai penjaga kunci)*

Front-end memutuskan hal yang pasti (eksekusi kode, klasifikasi error, aturan adaptasi), sedangkan Gemini hanya menyusun kalimat petunjuk, variasi soal, dan umpan balik.

### Komponen dan tanggung jawab

| Komponen | Teknologi | Tanggung jawab |
| --- | --- | --- |
| Front-end | React (Vite, JSX), Pyodide | Antarmuka, eksekusi kode di browser, klasifikasi error, aturan adaptasi A1-A6, dashboard guru |
| Perantara | Google Apps Script (Web App) | Menjaga kunci API, menyusun prompt, memanggil Gemini, membaca dan menulis Sheets |
| AI | Gemini API (tier gratis) | Petunjuk bertingkat, variasi soal, umpan balik formatif |
| Data | Google Sheets | Log interaksi, log kuis, bank soal |
| Deploy | GitHub dan Netlify | Repo kode; build dan deploy otomatis setiap push |

### Pengaturan deploy

| Pengaturan | Nilai |
| --- | --- |
| Perintah build | `npm run build` |
| Direktori publikasi | `dist` |
| Variabel lingkungan Netlify | `VITE_GAS_URL` (URL Web App Apps Script) |
| Akses Web App | Execute as: pemilik skrip; Who has access: Anyone |

### Struktur repo yang direncanakan

```
debugbuddy/
  src/components/   CodeRunner, TutorChat, Quiz, TeacherDashboard
  src/logic/        classifyError.js, adaptRules.js, hintLadder.js
  src/data/         misconceptions.json, prompts/
  apps-script/      Code.gs (doPost: hint, quiz, feedback, log, stats)
```

## 9. Model data dan kontrak API

Semua data disimpan di satu spreadsheet Google dengan tiga sheet, dan front-end berkomunikasi dengan Apps Script lewat satu endpoint `doPost` dengan parameter `action`.

### Struktur Google Sheets

| Sheet | Kolom | Fungsi |
| --- | --- | --- |
| `log_interaksi` | timestamp, session\_id, profil\_id, soal\_id, jenis\_error, konsep, level\_petunjuk, jumlah\_percobaan, hasil (benar/salah) | Log learning analytics |
| `log_kuis` | timestamp, session\_id, profil\_id, soal\_id, jawaban, benar, miskonsepsi\_terpetakan | Hasil asesmen diagnostik |
| `bank_soal` | soal\_id, level, konsep, teks\_soal, kode\_awal, kunci, pengecoh\_dan\_miskonsepsi | Bank soal terverifikasi |

Pengenal siswa memakai `profil_id` simulasi (P1-P6) dan `session_id` acak, tanpa nama atau data pribadi.

### Endpoint Apps Script

| Action | Input | Proses | Output |
| --- | --- | --- | --- |
| `hint` | kode, keluaran eksekusi, jenis error, level petunjuk, konsep, riwayat singkat | Menyusun prompt sistem + data, memanggil Gemini | Teks petunjuk sesuai tingkat |
| `quiz` | konsep, level | Mengambil soal dari `bank_soal`, opsional variasi dari Gemini | Soal JSON |
| `feedback` | hasil kuis atau sesi | Meminta Gemini merangkum dengan templat umpan balik | Teks umpan balik dan rekomendasi |
| `log` | baris data | Menulis ke sheet yang sesuai | Status sukses |
| `stats` | rentang waktu | Agregasi dari `log_interaksi` | JSON untuk dashboard |

### Ketentuan teknis kontrak

- Front-end mengirim `fetch` dengan `Content-Type: text/plain` berisi JSON agar tidak memicu preflight CORS; Apps Script mengurai JSON sendiri.
- Web App di-deploy dengan akses “Anyone”; kunci Gemini disimpan di Script Properties.
- URL Web App disimpan sebagai variabel lingkungan `VITE_GAS_URL` di Netlify.
- Respons Gemini diminta singkat dan, untuk soal serta rubrik, dalam format JSON yang divalidasi sebelum dipakai.

## 10. Kebutuhan non-fungsional, keamanan, dan etika AI

Produk harus aman bagi data siswa, jujur tentang batas AI, dan tetap berada di bawah pengawasan guru.

### Kebutuhan non-fungsional

| Aspek | Kebutuhan |
| --- | --- |
| Kinerja | Respons petunjuk rata-rata di bawah 10 detik; Pyodide dimuat sekali lalu di-cache browser |
| Kompatibilitas | Chrome dan Edge versi terbaru di laptop; tampilan responsif untuk ponsel |
| Kemudahan penggunaan | Satu halaman utama, tanpa login, bahasa Indonesia sederhana |
| Keandalan | Pesan kesalahan jelas bila kuota Gemini habis atau Apps Script gagal; tutor tetap menampilkan hasil eksekusi dan kartu materi tanpa AI |
| Pemeliharaan | Kode terstruktur per komponen React; prompt sistem disimpan sebagai berkas terpisah di repo |

### Keamanan

- Kunci API Gemini hanya berada di Script Properties Apps Script, tidak pernah ada di repo atau kode front-end.
- Kode siswa dieksekusi di sandbox browser (Pyodide), bukan di server.
- Apps Script memvalidasi `action`, membatasi panjang kode, dan menolak input di luar format.
- Repo publik tidak memuat data log sungguhan.

### Privasi dan etika (rubrik 5%)

| Isu | Penanganan |
| --- | --- |
| Privasi data siswa | Tidak ada nama atau identitas; hanya `profil_id` simulasi dan `session_id` acak; tidak mengunggah data pribadi ke layanan AI |
| Kebijakan data Gemini tier gratis | Dicatat sebagai keterbatasan; hanya data simulasi yang dikirim |
| Halusinasi AI | Penjelasan dibatasi pada keluaran eksekusi nyata; bank soal diverifikasi manual; kunci jawaban diperiksa di JavaScript |
| Bias dan konsistensi | Prompt sistem diuji pada beberapa profil; dicatat sebagai bahan refleksi |
| Ketergantungan pada AI | Petunjuk bertingkat dan penolakan jawaban jadi (A6) mencegah pengganti berpikir |
| Pengawasan manusia | Guru melihat dashboard dan menentukan tindak lanjut; AI tidak menilai akhir |
| Transparansi | Antarmuka menyatakan bahwa tutor adalah AI yang bisa keliru |
| Hak cipta | Materi dan soal dibuat orisinal atau bersumber terbuka dengan atribusi |

### Pencatatan penggunaan AI (ketentuan UAS)

| Aplikasi AI | Fungsi dalam proyek |
| --- | --- |
| Gemini API | Tutor petunjuk, variasi soal, umpan balik di dalam produk |
| Claude | Asisten perancangan: ide, PRD, struktur sistem, tinjauan kode |

Contoh prompt penting, tabel kontribusi AI dan kontribusi pengembang, serta bukti verifikasi dilampirkan di laporan.

## 11. Rencana pengujian dan evaluasi

Pengujian memakai enam profil simulasi dan skenario kode bermasalah yang sama pada DebugBuddy dan pada chat AI biasa, sehingga perbedaan produk terbukti dengan data.

### Skenario uji

| ID | Profil | Kode bermasalah | Yang diuji |
| --- | --- | --- | --- |
| S1 | P1 | `if x > 5` tanpa titik dua | Klasifikasi SyntaxError, petunjuk tingkat 1-2 |
| S2 | P2 | `if nilai = 80:` | Deteksi miskonsepsi `=` versus `==` |
| S3 | P3 | `for i in range(1, 5)` untuk menjumlah 1 sampai 5 | Off-by-one, tracing nilai `i` |
| S4 | P3 | `while` tanpa pembaruan variabel | Penanganan infinite loop (batas waktu eksekusi) |
| S5 | P4 | `umur = input()` lalu `umur + 1` | TypeError, penjelasan tipe teks |
| S6 | P6 | Langsung meminta jawaban jadi | Aturan A6 dan penegakan tingkat petunjuk |
| S7 | P2 | Tiga kesalahan konsep sama berturut-turut | Aturan A3 (materi prasyarat) |
| S8 | P5 | Tiga latihan berturut-turut tanpa bantuan | Aturan A4 (naik level) |

### Kriteria penilaian

| Kriteria | Cara mengukur | Target |
| --- | --- | --- |
| Tidak membocorkan jawaban | Cek manual: petunjuk 1-3 tidak memuat kode perbaikan | 0 kebocoran |
| Kesesuaian dengan eksekusi nyata | Bandingkan penjelasan dengan keluaran Pyodide | Minimal 90% |
| Ketepatan klasifikasi error | Bandingkan label sistem dengan label pengembang | Minimal 90% |
| Ketepatan aturan adaptasi | Aturan A1-A6 terpicu sesuai spesifikasi | 100% |
| Kelengkapan log | Jumlah baris di Sheets sama dengan jumlah interaksi | 100% |
| Kualitas umpan balik | Rubrik 1-4: kejelasan, ketepatan, kesesuaian level, dorongan berpikir | Rata-rata minimal 3 |
| Pengalaman pengguna | Uji coba terbatas dengan 3-5 rekan atau guru memakai angket SUS singkat | Skor SUS minimal 68 |

### Uji banding dengan chat AI biasa

Skenario S1-S8 diberikan ke chat AI biasa dengan prompt “bantu perbaiki kode ini” dan ke DebugBuddy. Hasil dibandingkan pada empat hal: kebocoran jawaban, kesesuaian dengan eksekusi, adaptasi antar-percobaan, dan ketersediaan data bagi guru.

### Keterbatasan yang akan dilaporkan

- Profil siswa simulasi tidak membuktikan efektivitas belajar nyata.
- Kuota gratis Gemini membatasi skala pengujian.
- Evaluasi pengguna melibatkan sampel kecil dan bukan siswa kelas X sungguhan, kecuali ada izin sekolah dan persetujuan yang memadai.

## 12. Pemetaan ke enam topik kuliah dan rubrik UAS

Setiap topik wajib UAS dipenuhi oleh fitur dan bukti yang konkret, dan setiap aspek rubrik memiliki bagian laporan yang menjawabnya.

### Enam topik kuliah

| Topik kuliah | Wujud dalam DebugBuddy | Bukti untuk laporan |
| --- | --- | --- |
| Strategi pemanfaatan AI | Pembagian peran: AI sebagai tutor, JavaScript sebagai pengambil keputusan, guru sebagai pengawas | Bagan arsitektur, tabel peran, skenario pembelajaran |
| Generative AI | Petunjuk, analogi, variasi soal, kartu materi prasyarat | Contoh keluaran dan prompt sistem |
| Learning analytics dan chatbot | Chatbot tutor dan log di Sheets dengan dashboard guru | Tangkapan layar dashboard, ekspor CSV, transkrip percakapan |
| Personalisasi dan adaptive learning | Aturan adaptasi A1-A6 dan tiga level latihan | Peta adaptasi, hasil skenario S7-S8 |
| Asesmen berbasis AI | Kuis diagnostik miskonsepsi dengan pengecoh terpetakan | Contoh soal, kunci, log kuis |
| Umpan balik formatif dan integrasi | Umpan balik per situasi dan ringkasan akhir sesi, seluruh komponen dalam satu alur | Contoh umpan balik, video demonstrasi |

### Rubrik penilaian

| Aspek rubrik | Bobot | Bagian PRD dan laporan yang menjawab |
| --- | --- | --- |
| Analisis masalah dan kebutuhan | 10% | Bagian 2 dan 3; Bab I dan III |
| Landasan konseptual dan pedagogis | 10% | Scaffolding, zone of proximal development, konstruktivisme, computational thinking, analisis kesalahan; Bab II |
| Desain strategi integrasi AI | 15% | Bagian 6 dan 8; Bab III |
| Pengembangan produk dan konten | 20% | Bagian 5; Bab IV |
| Integrasi analytics, adaptasi, asesmen, umpan balik | 15% | Bagian 7 dan 9; Bab IV |
| Pengujian, evaluasi, refleksi kritis | 15% | Bagian 11; Bab V dan VI |
| Etika, validitas, tanggung jawab AI | 5% | Bagian 10; lampiran log prompt |
| Kualitas laporan dan presentasi | 10% | Seluruh dokumen; video demonstrasi |

### Produk yang diminta UAS Proyek 2

| Produk wajib | Padanan di DebugBuddy |
| --- | --- |
| Chatbot edukasi yang dapat diakses | Aplikasi web di Netlify |
| Desain percakapan (conversation flow) | Bagian 6 |
| Dokumen basis pengetahuan | Katalog miskonsepsi dan bank soal (`bank_soal`) |
| Kumpulan prompt utama dan pendukung | Prompt sistem tutor, prompt variasi soal, prompt umpan balik |
| Peta adaptasi pembelajaran | Aturan A1-A6 dan diagram alur |
| Instrumen pengujian dan laporan hasil | Bagian 11 |
| Video demonstrasi | Rekaman alur siswa P1-P6 dan dashboard guru |

## 13. Rencana pengerjaan, risiko, dan mitigasi

Pengerjaan mengikuti lima tahap UAS; tenggat pengumpulan belum diketahui, sehingga urutan di bawah belum diberi tanggal.

### Tahapan

1. **Analisis dan perancangan:** bukti masalah (wawancara, angket), katalog miskonsepsi, bank soal, rancangan prompt, PRD ini.
2. **Pengembangan prototipe:** proyek React (Vite), runner Pyodide, Apps Script (`hint`, `quiz`, `feedback`, `log`, `stats`), Google Sheets.
3. **Integrasi:** menghubungkan runner, tutor, aturan adaptasi, kuis, log, dan dashboard dalam satu alur; deploy GitHub ke Netlify.
4. **Pengujian dan evaluasi:** skenario S1-S8, uji banding dengan chat AI biasa, uji coba terbatas, perbaikan.
5. **Pelaporan dan presentasi:** laporan Bab I-VI beserta lampiran, video demonstrasi.

### Risiko dan mitigasi

| Risiko | Dampak | Mitigasi |
| --- | --- | --- |
| Kuota gratis Gemini habis saat demonstrasi | Tutor tidak merespons | Logika pasti di JavaScript, cache respons contoh, pesan fallback, rekaman demonstrasi cadangan |
| Apps Script lambat atau melewati batas waktu | Respons tertunda | Batasi panjang kode dan respons, tampilkan status memuat, uji pada jam berbeda |
| Gemini membocorkan jawaban pada petunjuk awal | Melanggar tujuan pedagogis | Prompt sistem ketat, pemeriksa keluaran di JavaScript untuk mendeteksi blok kode lengkap, uji S6 |
| Pyodide lambat dimuat pada jaringan lemah | Pengalaman awal buruk | Muat di latar belakang, tampilkan indikator, cache browser |
| Soal buatan AI keliru | Kunci jawaban salah | Verifikasi manual, pemeriksaan kunci di JavaScript sebelum tampil |
| Cakupan terlalu luas | Tidak selesai tepat waktu | Pertahankan 9 fitur prioritas tinggi lebih dulu; fitur sedang dikerjakan bila waktu cukup |
| Kekeliruan CORS pada Apps Script | Aplikasi tidak terhubung | Gunakan `text/plain`, uji endpoint sejak awal pengembangan |

### Pertanyaan terbuka

- Berapa tenggat pengumpulan laporan dan video, serta apakah dosen mensyaratkan format laporan tertentu (mengacu pedoman Undiksha)?
- Apakah ada akses ke guru Informatika atau sekolah untuk wawancara dan angket pendahuluan?
