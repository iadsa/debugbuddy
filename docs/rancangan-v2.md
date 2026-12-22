# Rancangan DebugBuddy v2

Disusun 22 Desember 2026 setelah membaca README repo iadsa/debugbuddy dan memeriksa buku Informatika SMA Kelas X (Kemendikbud). Dokumen ini berisi temuan, keputusan yang perlu Anda setujui, rancangan rinci tiap permintaan, dan lima prompt bertahap untuk AI agent.

## 1. Temuan penting sebelum membangun

1. **Buku resmi kelas X memakai bahasa C untuk pemrograman, bukan C++.** Edisi Revisi 2023 punya 4 bab: Data, Informasi, dan Validasinya; Algoritma dan Struktur Data; Teknologi dan Budaya Digital; Keamanan dan Manajemen Informasi. Pemrograman ada di Bab 2 dan memakai C (printf, scanf, if-else, switch-case, perulangan, fungsi). Python hanya muncul di Bab 1 sebagai alat web scraping di Google Colab (program Hello World dan pengolahan data). C++ hanya disebut sebagai contoh bahasa yang ada. Bahasa di aplikasi: **C sebagai bahasa utama dan Python sebagai pendamping**, karena Python dipakai buku di Bab 1 dan sebagian modul ajar guru memakainya untuk materi algoritma. Buku SMK (Kusmadi dkk.) berbeda; bahasa pemrogramannya belum saya pastikan.
2. **Repo Anda publik dan memuat kunci jawaban.** README menyebut docs/panduan-guru.md berisi kunci jawaban, jadi siswa bisa membacanya. Jadikan repo private (Netlify tetap bisa deploy) dan pindahkan panduan guru ke Google Docs privat. Riwayat commit lama tetap menyimpan file itu selama repo publik. Periksa juga apps-script/Code.gs di repo tidak berisi kunci API; saya hanya membaca README, bukan isi file.
3. **Login Google bertabrakan dengan aturan privasi PRD** (data ke Gemini tanpa identitas). Solusinya: nama dan email hanya di sheet pengguna, log memakai user\_id acak, dan identitas tidak pernah dikirim ke Gemini. PRD dan README perlu diperbarui.
4. **Profil uji** adalah fitur uji UAS (F12): enam profil simulasi P1–P6 agar Anda bisa mendemokan skenario tanpa siswa asli. Itu bukan nama siswa. Setelah ada login, siswa tidak membutuhkannya; fitur dipindah menjadi Mode uji khusus dev.
5. **Kunci jawaban tidak boleh ikut bundle.** Semua yang ada di src/ dan public/ bisa dibaca siswa lewat browser. Solusi referensi disimpan di folder tools/ yang hanya dipakai skrip uji.
6. **Layar persetujuan OAuth** dengan status Testing hanya mengizinkan akun yang didaftarkan sebagai test user. Sebelum dipakai siswa, ubah ke Production (untuk scope dasar email dan profil, biasanya tidak perlu verifikasi tambahan; cek di konsol Google Cloud).

## Tiga hal yang sudah dipastikan

1. **Materi mengikuti buku resmi Kemendikdasmen.** Rujukan tunggal: Informatika untuk SMA/MA/SMK/MAK Kelas X (Edisi Revisi, 2023, Mushthofa dkk., Pusat Perbukuan), yang dikatalogkan di [SIBI](https://buku.kemendikdasmen.go.id/katalog/informatika-untuk-smamasmkmak-kelas-x-edisi-revisi). Saya membuka [PDF buku siswa](https://static-sc.cloudapp.web.id/content/pdf/bukuteks/kurikulum21/Informatika_BS_KLS_X_Rev.pdf), membaca daftar isi, Bab 1, dan Bab 2 sampai percabangan (halaman 62). Halaman perulangan dan fungsi (sekitar 62–80) belum saya baca; agent wajib membacanya sebelum menulis dua topik itu. Halaman SIBI hanya memuat JavaScript sehingga isinya tidak terbaca oleh saya. Situs informatika.ai yang muncul di pencarian tidak dipakai karena tidak resmi dan menyebut 9 bab, sedangkan buku resmi punya 4 bab.
2. **Akun guru hanya dibuat oleh Anda sebagai developer.** Tidak ada layar atau endpoint pendaftaran guru. Anda menambahkan email guru ke sheet pengguna dengan peran guru; hanya Anda yang punya akses edit ke sheet dan Apps Script. Peran dicek di server pada setiap permintaan, jadi mengubah tampilan di browser tidak memberi akses.
3. **Akun siswa dibuat lewat Google.** Siapa pun yang masuk dengan Google dan emailnya tidak ada di daftar guru otomatis menjadi siswa. Siswa tidak bisa menaikkan perannya. Email guru yang belum Anda tambahkan akan terdaftar sebagai siswa.

## 2. Keputusan yang perlu Anda setujui

| Pertanyaan | Default yang saya pilih |
| --- | --- |
| Bahasa kelas X | C (utama, sesuai Bab 2 buku) dan Python (pendamping). C++ dihapus. Pilihan lain: hanya C, atau hanya Python |
| Siapa boleh daftar | Siapa saja dengan akun Google; peran siswa otomatis. Opsi membatasi ke domain sekolah lewat pengaturan |
| Nama siswa tampil di dashboard guru | Ya, dari sheet pengguna. Tidak pernah ke Gemini |
| Guru melihat siswa mana | Hanya siswa yang memasukkan kode kelas milik guru itu (kode dibuat dev) |
| Kelas XI dan XII | Tampil tetapi Segera hadir |
| Soal dikunci berurutan | Tidak. Bebas dipilih, ada tombol Berikutnya dan bar kemajuan |
| Telusuri kode (lacak nilai variabel) | Dianjurkan, fase 3b, karena buku mengajarkan teknik penelusuran (tracing) |

## 3. Peta 16 permintaan ke fase

| No | Permintaan | Fase |
| --- | --- | --- |
| 1 | Ikon browser belum berubah | 0 |
| 6 | Kuning terlalu gelap | 0 |
| 14 | Teks hero menyebut bahasa sesuai kurikulum | 0 |
| 5, 10, 11, 12, 13, 15 | Soal sesuai buku, lebih banyak, mulai mudah, ada materi, pilih kelas dan bahasa | 1 |
| 2, 3, 4, 7 | Login Google, akun guru oleh dev, profil dari akun, CSV rapi | 2 |
| 9 | Latihan lebih interaktif, penanda baris error | 3 |
| 8, 16 | BGM dan SFX, hero dengan contoh jelas dan carousel bahasa | 4 |

Urutan ini disengaja: fase 1 mengubah struktur data yang dipakai semua fase lain, dan fase 2 menentukan bentuk log untuk dashboard.

## 4. Rancangan rinci

### 4.1 Ikon browser (fase 0)

Penyebab umum: index.html belum menautkan ikon, atau browser menyimpan ikon lama. Rancangan:

- Buat public/favicon.svg (logo >\_ pada warna aksen), public/favicon.ico, dan public/apple-touch-icon.png ukuran 180.
- Tautkan di index.html dengan tanda versi (favicon.svg?v=2) agar cache browser ditinggalkan. Isi `<title>` dengan DebugBuddy dan tambahkan `theme-color`.
- Uji dengan hard refresh dan di tab baru. Ikon sering baru berubah setelah tab ditutup.

### 4.2 Warna kuning (fase 0)

- Audit semua token kuning di src/styles.css dan DESIGN.md, lalu catat tempat pemakaiannya.
- Kuning tidak dipakai sebagai warna teks di latar terang karena kontrasnya gagal. Pakai sebagai isi (fill) dan latar, dengan teks gelap di atasnya.
- Kandidat: latar lembut #FFF6C7, garis #F2D866, tombol #FFD84A dengan teks #1B1600; mode gelap #FFE066. Agent wajib menghitung kontras (teks minimal 4,5:1, komponen UI minimal 3:1) dan melampirkan tangkapan layar sebelum dan sesudah.

### 4.3 Struktur belajar: kelas, bahasa, topik, materi, latihan (fase 1)

Alur baru di tab Latihan:

1. **Pilih kelas.** X aktif. XI dan XII tampil redup dengan label Segera hadir dan tidak bisa diklik.
2. **Pilih bahasa.** Daftar dibaca dari data kurikulum (kelas X: C sebagai bahasa utama sesuai buku, dan Python sebagai pendamping). Bila nanti ada bahasa lain, cukup menambah data.
3. **Pilih topik.** Kartu topik berurutan dengan bar kemajuan (n dari m soal selesai).
4. **Baca materi** topik itu (lihat 4.4). Tombol Lewati materi tersedia untuk yang sudah paham.
5. **Kerjakan latihan.** Daftar soal topik dengan level dan status (belum, dicoba, selesai). Tombol Berikutnya muncul setelah lolos.

Skema data (YAML sebagai ilustrasi; file aslinya JSON):

```
src/data/kurikulum.json
kelas:
  - id: X, nama: Kelas X, aktif: true, fase: E, bahasa: [c, python]
  - id: XI, aktif: false
  - id: XII, aktif: false

src/data/topik/<bahasa>/<id>.json
id: py-percabangan
bahasa: python
kelas: X
urutan: 4
judul: Percabangan
rujukan: Informatika SMA Kelas X, Bab 7 (struktur kontrol keputusan)
materi:
  tujuan: [..]
  penjelasan: [..]        # 3-5 kalimat pendek, kata sendiri
  contoh: [{judul, kode, catatan}]   # bisa dijalankan dan diubah siswa
  salahUmum: [assign_vs_banding]
  cekPaham: [{soal, opsi, kunci, penjelasan}]   # 2 soal
soal:
  - id: py-if-01, level: 0-3, judul, tugas, kode, kasus: [[masukan, harapan]]
    barisSalah: [2], konsep, petunjuk: [4 teks]
```

Solusi referensi tiap soal disimpan terpisah di tools/solusi/\<id>.py atau .c, tidak masuk bundle.

### 4.4 Materi (fase 1)

Setiap topik punya halaman materi dengan urutan tetap: Tujuan (2–3 butir), Penjelasan singkat, Contoh yang bisa dijalankan (tombol Coba, kode boleh diubah), Kesalahan yang sering terjadi (menaut ke kartu miskonsepsi), dan Cek paham dua soal. Materi ditulis dengan kata sendiri dan mencantumkan rujukan bab buku; jangan menyalin teks buku.

**Rujukan ke buku.** Nomor halaman mengikuti cetakan buku siswa Edisi Revisi 2023.

| Topik aplikasi | Bagian buku |
| --- | --- |
| C1 Struktur program dan printf | Bab 2 B, contoh program C (stdio.h, main, printf), hlm. 55–56 |
| C2 Variabel, tipe data, ekspresi | Bab 2 B.2 Ekspresi, hlm. 47–51 (Tabel 2.9 dan 2.10) |
| C3 Masukan scanf | Contoh scanf hlm. 56 dan Aktivitas 10.2-04-U, hlm. 51–52 |
| C4 Operator relasional dan logika | Bab 2 B.2, Tabel 2.10, hlm. 51 |
| C5 Percabangan if-else | Bab 2 B.3, hlm. 53–56; Aktivitas 10.2-05-U, hlm. 59–62 |
| C6 switch-case dan bersarang | Bab 2 B.3 b dan c, hlm. 57–58 |
| C7 Perulangan | Bab 2 B.4, mulai hlm. 62 (belum saya baca) |
| C8 Fungsi | Tercantum di peta konsep Bab 2, hlm. 63–80 (belum saya baca) |
| Python 1 | Bab 1 B, Aktivitas 10.1-03-P, program Hello World, hlm. 9–10 |
| Python 2–7 | Tidak ada di buku; padanan konsep C1–C8 |
| Telusuri kode | Bab 2 A.2 f dan Tabel 2.2 (penelusuran), hlm. 36–39 |

### 4.5 Kurikulum dan bank soal (fase 1)

Target awal 72 soal, naik dari 10. Level baru: **0 Pemanasan** (pesan error langsung menunjuk masalahnya), **1 Mudah**, **2 Sedang**, **3 Menantang**. Soal pertama setiap topik berlevel 0 atau 1, menjawab keluhan bahwa soal awal terlalu sulit.

**C, bahasa utama (39 soal)**

| Topik | Soal | Contoh kesalahan |
| --- | --- | --- |
| 1 Struktur program dan printf | 4 | titik koma hilang, #include stdio.h hilang, kutip tidak ditutup, return 0 |
| 2 Variabel, tipe data, ekspresi | 6 | belum dideklarasikan, %d dan %f, pembagian bilangan bulat, urutan operator, ++ prefix dan postfix, += |
| 3 Masukan scanf | 5 | lupa &, format salah, luas segitiga siku-siku (dua desimal), hasil bagi dan sisa, luas persegi |
| 4 Operator relasional dan logika | 4 | = dan ==, && dan \|\|, tanda !, >= |
| 5 Percabangan if-else | 6 | bilangan positif, jenis bilangan bulat, ganjil-genap, else if, titik koma setelah if, kurung kurawal |
| 6 switch-case dan bersarang | 4 | break hilang, nama bulan, default, if bersarang tanpa kurung kurawal |
| 7 Perulangan | 6 | hitung mundur, jumlah 1 sampai n, terbesar dari N bilangan, < dan <=, titik koma di for, variabel tidak diperbarui |
| 8 Fungsi | 4 | prototipe hilang, tipe return, parameter, void |

**Python, pendamping (33 soal)**

| Topik | Soal | Contoh kesalahan |
| --- | --- | --- |
| 1 print dan error dasar | 4 | kutip tidak ditutup, pritn, kurung hilang, Print huruf besar |
| 2 Variabel, tipe data, input, ekspresi | 6 | NameError salah ketik, teks + angka, int dan float, umur tahun depan, rata-rata dua nilai, urutan operator |
| 3 Percabangan | 6 | titik dua, = dan ==, indentasi, elif, batas >=, and dan or |
| 4 Perulangan for | 5 | batas range, jumlah 1 sampai n, indentasi dalam loop, cetak di luar loop, kelipatan |
| 5 Perulangan while | 5 | hitung mundur, lupa memperbarui, syarat terbalik, akumulator awal, break |
| 6 Fungsi | 4 | lupa return, urutan parameter, lupa kurung saat memanggil, variabel lokal |
| 7 List sederhana (pengayaan) | 3 | indeks mulai 0, IndexError, append |

Perhatian: C berjalan lewat Wandbox. Agent harus memeriksa daftar compiler terbaru di wandbox.org/api/list.json dan memakai compiler C, bukan C++. Soal C1 sampai C4 yang lama diganti ke bahasa C.

**Gerbang kualitas (wajib otomatis).** Buat tests/soal.test.js yang untuk tiap soal: (a) menjalankan kode awal dan memastikan GAGAL, (b) menjalankan solusi di tools/ dan memastikan LOLOS semua kasus, (c) memastikan ada 4 petunjuk dan petunjuk 1–3 lolos fungsi bocor() tanpa kode, (d) memastikan id unik dan konsep ada di misconceptions.json. Python diuji dengan python3 dan C dengan gcc lokal. Bila gcc tidak ada, tes C dilewati dengan peringatan jelas. Seluruh soal harus ditinjau guru sebelum dipakai di kelas.

### 4.6 Akun dan peran (fase 2)

**Alur siswa.** Hero → Masuk dengan Google (Google Identity Services) → kartu persetujuan singkat saat pertama kali (data latihan dibaca guru, jangan menulis data pribadi di kode) → pilih kelas dan masukkan kode kelas → masuk aplikasi. Profil di header berisi foto, nama, dan tombol Keluar. Dropdown Profil uji hilang untuk siswa.

**Alur guru.** Tombol Masuk sebagai guru memakai tombol Google yang sama. Peran ditentukan server, bukan tombol. Dev menambahkan email guru ke sheet pengguna dengan peran guru. Tidak ada layar atau endpoint untuk mendaftar sebagai guru, sehingga hanya dev yang bisa membuat akun guru.

**Verifikasi di backend (Apps Script).**

1. Browser mengirim ID token Google ke action masuk.
2. Apps Script memverifikasi ke endpoint tokeninfo Google: aud harus sama dengan GOOGLE\_CLIENT\_ID (Script Property), token belum kedaluwarsa, email\_verified benar, dan opsional domain hd.
3. Apps Script mencari email di sheet pengguna. Tidak ada: buat baris peran siswa. Ada: pakai perannya.
4. Apps Script membuat sesi\_token acak, menyimpannya di CacheService maksimal 6 jam, lalu mengembalikannya. Browser menyimpannya di sessionStorage dan mengirimnya di setiap permintaan.
5. Semua action selain masuk wajib membawa sesi\_token. user\_id dan peran selalu diambil dari sesi di server, tidak pernah dari kiriman browser. Action stats, ekspor, dan daftar\_siswa menolak peran selain guru dan dev.
6. Batas pemakaian: maksimal 30 permintaan petunjuk per 10 menit per user (hitungan di CacheService) untuk melindungi kuota Gemini.

**Sheet baru.**

| Sheet | Kolom |
| --- | --- |
| pengguna | user\_id (acak), email, nama, peran (siswa, guru, dev), kelas, kode\_kelas, dibuat, terakhir\_masuk |
| kelas | kode\_kelas, nama\_kelas, email\_guru |
| kemajuan | user\_id, soal\_id, status, petunjuk\_maks, percobaan, selesai\_pada |
| log\_interaksi dan log\_kuis | kolom lama, dengan profil\_id diganti user\_id |

**Privasi.** Nama, email, dan user\_id tidak pernah masuk payload Gemini. Pengguna Mode uji memakai user\_id berawalan uji- agar tidak tercampur dengan data siswa. Tambahkan catatan bahwa siswa di bawah 18 tahun sebaiknya memakai akun sekolah atau mendapat izin sekolah.

**Kemajuan lintas perangkat.** Status soal dan level adaptasi disimpan di sheet kemajuan, sehingga siswa melanjutkan dari perangkat mana pun. Draf kode yang belum dijalankan disimpan di sessionStorage agar tidak hilang saat sesi habis dan login ulang.

**Dashboard guru** membaca data dari Sheets lewat action stats (menyelesaikan F9): ringkasan konsep tersulit, tabel siswa (nama, kelas, soal selesai, rata-rata level petunjuk, konsep tersulit), filter kelas, topik, dan tanggal.

### 4.7 CSV rapi (fase 2)

Penyebab berantakan: kolom campuran dari dua jenis log, kolom internal seperti sheet ikut keluar, pemisah koma yang di Excel berbahasa Indonesia biasanya salah baca (semua jadi satu kolom), dan tanpa BOM sehingga karakter rusak. Rancangan:

- Tiga unduhan terpisah: Interaksi, Kuis, Ringkasan siswa.
- Pemisah titik koma secara default, pilihan koma, ditambah BOM UTF-8 dan akhir baris CRLF.
- Judul kolom berbahasa Indonesia dan urutan tetap, mis. Waktu, Nama, Kelas, Soal, Topik, Jenis error, Level petunjuk, Hasil.
- Waktu dalam format lokal (22/12/2026 10:15), nilai benar dan salah menjadi Ya dan Tidak, hasil menjadi Benar, Salah, Petunjuk, Tanya.
- Perlindungan formula injection tetap dipertahankan.
- Tombol mengikuti filter yang sedang dipilih.

### 4.8 Latihan lebih interaktif (fase 3)

1. **Nomor baris dan penanda error.** Editor menampilkan gutter nomor baris. Baris dari Python (baris) atau dari keluaran gcc (pola `file:baris:kolom: error`) diberi penanda merah, garis bergelombang, dan kartu kecil Baris 3: penjelasan dalam bahasa sederhana. Tombol Lompat ke baris memfokuskan kursor. Menunjukkan lokasi tidak melanggar aturan karena bukan kode perbaikan.
2. **Penjelasan error ramah.** Peta jenis error ke kalimat Indonesia sederhana tanpa solusi. Contoh: TypeError, Python tidak bisa menjumlahkan teks dengan angka di baris ini.
3. **Bandingkan keluaran.** Tampilan dua kolom Keluaranmu dan Seharusnya; baris yang berbeda diberi warna, spasi dan baris kosong ditandai.
4. **Tandai baris yang kamu curigai** untuk kesalahan logika yang tidak punya baris error. Siswa mengetuk nomor baris, lalu dapat umpan balik Dekat, Bukan di sini, atau Tepat tanpa membocorkan perbaikan (memakai barisSalah). Setiap tebakan dicatat sebagai tebak\_baris dan tidak menaikkan tingkat petunjuk.
5. **Umpan balik lolos.** Ringkasan kecil setelah lolos: percobaan, petunjuk terpakai, dan satu kalimat konsep yang baru dikuasai.
6. **Fase 3b, dianjurkan: Telusuri kode, teknik penelusuran (tracing) yang diajarkan Bab 2 buku.** Python dijalankan dengan sys.settrace, maksimal 200 langkah, dan siswa memutar langkah demi langkah sambil melihat tabel nilai variabel. Tidak tersedia untuk C; tampilkan keterangan itu.

### 4.9 Audio (fase 4)

- Tiga kendali di panel yang muncul dari ikon speaker: Volume utama, Musik latar, Efek, masing-masing slider 0–100 dan tombol bisu. Nilai tersimpan di localStorage.
- BGM berputar mengulang (loop) dan baru mulai setelah klik pertama siswa karena browser memblokir autoplay. Default volume musik rendah (sekitar 25%), berhenti saat tab tidak aktif, dan tidak mengulang dari awal saat pindah tab di dalam aplikasi.
- Efek: klik, benar, salah, petunjuk, naik level, dan penanda baris. Suara sintesis yang ada tetap menjadi cadangan bila berkas gagal dimuat.
- Berkas di public/audio dalam format mp3 atau ogg, masing-masing kecil (musik di bawah 1,5 MB, efek di bawah 100 KB) dan dimuat malas.
- Sumber gratis yang umum dipakai: Kenney.nl (CC0), Pixabay Audio, Mixkit, Freesound (saring lisensi CC0), dan OpenGameArt. Ini dari pengetahuan saya dan belum saya cek ulang hari ini, jadi agent wajib memeriksa lisensi tiap berkas saat mengunduh dan mencatat judul, pembuat, URL, dan lisensi di docs/CREDITS.md. Hindari musik yang mewajibkan atribusi bila tidak mau menampilkannya di aplikasi.

### 4.10 Hero baru (fase 0 dan 4)

- Teks otomatis mengikuti data kurikulum: DebugBuddy membantumu memperbaiki kode C dan Python lewat petunjuk bertahap, bukan jawaban jadi. Bila daftar bahasa berubah, kalimat ikut berubah (dua bahasa: A dan B; tiga: A, B, dan C).
- Contoh dibuat sebagai carousel bahasa: tombol panah kiri dan kanan, titik penanda, geser (swipe) di layar sentuh, panah keyboard, dan auto-geser tiap sekitar 8 detik yang berhenti saat kursor atau fokus ada di atasnya serta mati bila prefers-reduced-motion.
- Setiap slide menjelaskan satu soal utuh dengan tiga langkah berlabel: 1 Tugas (Jumlahkan 1 sampai 5, hasilnya harus 15), 2 Kodemu dan hasilnya (baris range ditandai merah, keluaran 10 padahal seharusnya 15), 3 Adsa bertanya (Angka apa saja yang diambil i?). Tiap langkah muncul berurutan dengan animasi ringan. Hapus label latihan.py dan teks Contoh nyata yang membingungkan; ganti Contoh soal.
- Slide C dan slide Python memakai soal yang sama agar siswa melihat padanannya.

## 5. Prompt untuk AI agent

Tempel ATURAN UMUM di awal setiap prompt. Kerjakan berurutan, satu fase per sesi, dan commit di akhir tiap fase.

### Aturan umum

```
Kamu bekerja di repo debugbuddy (React 18, Vite 6, Tailwind v4, Apps Script, Gemini).
Sebelum mulai baca AGENTS.md, PRD.md, DESIGN.md, dan README.md, lalu patuhi alur di AGENTS.md.
Aturan inti yang tidak boleh dilanggar: petunjuk tingkat 1-3 tanpa kode perbaikan; keputusan adaptasi A1-A6 tetap di JavaScript src/logic; kunci API hanya di Script Properties; identitas siswa tidak pernah dikirim ke Gemini; solusi dan kunci jawaban tidak boleh ada di src/ atau public/.
Jangan menambah dependensi tanpa alasan kuat dan sebutkan alasannya. Teks antarmuka berbahasa Indonesia, sapaan kamu.
Setelah selesai jalankan npm test dan npm run build, perbarui README.md dan PRD.md bagian yang berubah, lalu laporkan file yang berubah, hal yang belum selesai, dan hal yang perlu saya uji manual.
```

### Prompt fase 0: perbaikan cepat

```
Kerjakan tiga hal.

1. IKON BROWSER. Buat public/favicon.svg (logo >_ pada warna aksen), public/favicon.ico, dan public/apple-touch-icon.png 180x180. Tautkan di index.html dengan parameter versi (?v=2), isi title DebugBuddy, tambahkan meta theme-color. Pastikan file ikut ke dist.

2. WARNA KUNING. Audit semua pemakaian kuning di src/styles.css, komponen, dan DESIGN.md. Buat lebih terang dan lembut, mis. latar #FFF6C7, garis #F2D866, tombol #FFD84A dengan teks #1B1600, mode gelap #FFE066. Jangan memakai kuning sebagai warna teks di latar terang. Hitung kontras (teks minimal 4,5:1, komponen UI minimal 3:1) untuk kedua tema dan catat hasilnya di DESIGN.md. Sertakan tangkapan layar sebelum dan sesudah.

3. TEKS HERO. Ganti kalimat penjelasan menjadi: DebugBuddy membantumu memperbaiki kode C dan Python lewat petunjuk bertahap, bukan jawaban jadi. Buat daftar bahasa dari satu konstanta (nanti dari kurikulum.json) dan gabungkan otomatis: dua bahasa dipisah dan, tiga atau lebih memakai koma dan kata dan sebelum yang terakhir. Hapus penyebutan C++ di seluruh UI, README, dan PRD kecuali pada riwayat perubahan.
```

### Prompt fase 1: kurikulum, materi, dan soal

```
Tujuan: materi dan latihan mengikuti buku resmi Informatika untuk SMA/MA/SMK/MAK Kelas X (Edisi Revisi, 2023, Mushthofa dkk., Pusat Perbukuan Kemendikbudristek).

SUMBER. Baca dulu sebelum menulis materi: buku siswa https://static-sc.cloudapp.web.id/content/pdf/bukuteks/kurikulum21/Informatika_BS_KLS_X_Rev.pdf (Bab 2 hlm. 27-110; Bab 1 hlm. 8-14 untuk Python) dan katalog SIBI https://buku.kemendikdasmen.go.id/katalog/informatika-untuk-smamasmkmak-kelas-x-edisi-revisi. Halaman perulangan dan fungsi (sekitar hlm. 62-80) wajib dibaca penuh. Jangan memakai situs lain sebagai sumber materi. Pakai istilah buku: variabel, ekspresi, struktur kontrol percabangan, struktur kontrol perulangan, fungsi, penelusuran (tracing), kasus uji.

FAKTA BUKU. Pemrograman di Bab 2 memakai bahasa C (printf, scanf, if-else, switch-case, perulangan, fungsi). Python hanya di Bab 1 (Google Colab, print Hello World, web scraping). C++ tidak diajarkan. Bahasa aplikasi: C (utama) dan Python (pendamping, padanan konsep). Hapus soal C++ lama dan semua penyebutan C++.

A. STRUKTUR DATA. Buat src/data/kurikulum.json (kelas X aktif dengan bahasa [c, python]; XI dan XII aktif:false) dan src/data/topik/<bahasa>/<id>.json dengan skema: id, bahasa, kelas, urutan, judul, rujukan (bab dan halaman buku), materi {tujuan, penjelasan, contoh[{judul,kode,catatan}], salahUmum, cekPaham[{soal,opsi,kunci,penjelasan}]}, soal[{id, level 0-3, judul, tugas, formatMasukan, formatKeluaran, kode, kasus[[masukan,harapan]], barisSalah[], konsep, petunjuk[4]}]. Migrasikan 6 soal Python lama ke format ini. Hapus soal C++ lama.

B. ALUR UI di tab Latihan: Pilih kelas (XI dan XII redup, berlabel Segera hadir, tidak bisa diklik) -> Pilih bahasa (dibaca dari data) -> Pilih topik (kartu berurutan dengan bar kemajuan n dari m) -> Halaman materi (tombol Lewati materi) -> Daftar soal dengan level dan status -> Tombol Berikutnya setelah lolos. Kemajuan sementara di localStorage; fase 2 memindahkannya ke Sheets. Materi: tujuan, penjelasan, contoh yang bisa dijalankan dan diubah (tombol Coba), kesalahan umum yang menaut ke kartu miskonsepsi, dan 2 soal cek paham.

C. BANK SOAL 72 soal, urutan topik mengikuti Bab 2 buku. C (39): 1 struktur program dan printf (4), 2 variabel, tipe data, ekspresi (6), 3 masukan scanf (5), 4 operator relasional dan logika (4), 5 percabangan if-else (6), 6 switch-case dan bersarang (4), 7 perulangan (6), 8 fungsi (4). Python (33): 1 print dan error dasar (4), 2 variabel, tipe data, input, ekspresi (6), 3 percabangan (6), 4 for (5), 5 while (5), 6 fungsi (4), 7 list sederhana sebagai pengayaan (3). Soal pertama tiap topik berlevel 0 atau 1; level 0 = pesan error langsung menunjuk masalah. Contoh kesalahan per topik ada di dokumen rancangan; variasikan.

D. RUNNER C. Periksa https://wandbox.org/api/list.json dan pakai compiler bahasa C (bukan C++). Sesuaikan classifyError untuk pesan gcc C (undeclared, expected ';', format %d expects, implicit declaration). Tambahkan tes.

E. GERBANG KUALITAS. Simpan solusi referensi di tools/solusi/<id>.py atau .c (jangan di src/ atau public/). Buat tests/soal.test.js: tiap soal kode awal harus GAGAL, solusi harus LOLOS semua kasus, tepat 4 petunjuk, petunjuk 1-3 lolos bocor() tanpa kode, id unik, konsep ada di misconceptions.json. Gunakan python3 dan gcc lokal; bila gcc tidak ada, lewati tes C dengan peringatan jelas.

F. HAK CIPTA DAN DOKUMEN. Tulis materi dan soal dengan kata sendiri; jangan menyalin teks atau soal buku (hak cipta pada Kementerian). Ikuti pola soal buku (deskripsi, format masukan, format keluaran, contoh, kasus uji) tetapi ubah skenarionya. Cantumkan rujukan bab pada field rujukan. Perbarui README dan PRD, dan sebutkan bahwa seluruh soal harus ditinjau guru.
```

### Prompt fase 2: akun Google, peran, dan CSV

```
Tambahkan login Google, peran siswa/guru/dev, kemajuan tersimpan di Sheets, dashboard dari Sheets, dan CSV rapi.

A. FRONT-END. Pakai Google Identity Services (https://accounts.google.com/gsi/client) dengan VITE_GOOGLE_CLIENT_ID. Halaman masuk: tombol Masuk dengan Google, catatan privasi, dan teks bahwa akun guru dibuat oleh pengembang. Setelah login pertama tampilkan kartu persetujuan, pilih kelas, dan isi kode kelas. Header menampilkan foto, nama, dan tombol Keluar. Sembunyikan dropdown Profil uji untuk siswa; tampilkan sebagai Mode uji hanya untuk peran dev (user_id berawalan uji-). Tab Guru hanya terlihat untuk guru dan dev. Tombol Masuk sebagai guru di hero memakai tombol Google yang sama. Simpan sesi_token di sessionStorage, simpan draf kode di sessionStorage, dan bila sesi habis minta login ulang tanpa menghapus draf. Bila VITE_GOOGLE_CLIENT_ID kosong, tampilkan spanduk mode demo tanpa login.

B. APPS SCRIPT. Script Properties tambahan: GOOGLE_CLIENT_ID, DOMAIN_DIIZINKAN (opsional). Action masuk: verifikasi ID token ke https://oauth2.googleapis.com/tokeninfo (cek aud, exp, email_verified, hd bila ada), cari email di sheet pengguna, buat baris peran siswa bila belum ada, buat sesi_token acak di CacheService maks 6 jam. Semua action lain wajib sesi_token valid; user_id dan peran selalu dari sesi di server, abaikan nilai yang dikirim browser. Action: masuk, profil, kemajuan_simpan, kemajuan_baca, hint, log, stats, ekspor, daftar_siswa. stats, ekspor, daftar_siswa hanya untuk guru dan dev dan hanya data kelas milik guru itu (dev semua). Tidak boleh ada endpoint untuk mengubah peran. Batasi 30 permintaan hint per 10 menit per user. Perluas setup() agar membuat sheet pengguna, kelas, kemajuan dengan header. Sheet log memakai user_id menggantikan profil_id. Payload ke Gemini tidak boleh berisi nama, email, atau user_id; tambahkan tes atau pemeriksaan untuk itu.

C. KEMAJUAN. Simpan status soal, level adaptasi (ad), dan petunjuk maks ke sheet kemajuan; muat saat login. Hapus ketergantungan dashboard pada localStorage.

D. DASHBOARD GURU. Ringkasan konsep tersulit, tabel siswa (nama, kelas, soal selesai, rata-rata level petunjuk, konsep tersulit), filter kelas, topik, tanggal. Tangani keadaan memuat, kosong, dan gagal.

E. CSV. Tiga unduhan terpisah: Interaksi, Kuis, Ringkasan siswa. Pemisah titik koma secara default dengan pilihan koma, BOM UTF-8, akhir baris CRLF, judul kolom Indonesia dengan urutan tetap, waktu lokal (dd/MM/yyyy HH:mm), benar dan salah menjadi Ya dan Tidak, hasil dilabeli Benar, Salah, Petunjuk, Tanya. Pertahankan perlindungan formula injection. Hormati filter yang aktif. Tambahkan tes untuk fungsi pembuat CSV.

F. DOKUMEN. Tulis langkah di README: membuat OAuth client di Google Cloud (authorized JavaScript origins: http://localhost:5173 dan domain Netlify), mengubah status layar persetujuan ke Production, mengisi Script Properties, dan cara dev menambah akun guru dan kode kelas di sheet. Perbarui bagian privasi PRD.
```

### Prompt fase 3: latihan interaktif

```
Buat latihan lebih interaktif tanpa melanggar aturan inti.

1. Tambahkan gutter nomor baris ke CodeEditor dan sinkronkan scroll.
2. Parse lokasi error: Python dari field baris, C dari pola file:baris:kolom: error pada keluaran gcc. Beri baris itu penanda merah dan garis bergelombang, kartu kecil Baris N + penjelasan, dan tombol Lompat ke baris. Penanda hilang saat kode diubah.
3. Buat peta jenis error ke kalimat Indonesia sederhana tanpa solusi (src/data/errorRamah.json) dan tampilkan di kartu hasil.
4. Tampilan Bandingkan keluaran dua kolom (Keluaranmu dan Seharusnya) dengan baris berbeda diberi warna dan spasi atau baris kosong ditandai.
5. Fitur Tandai baris yang kamu curigai untuk error logika: ketuk nomor baris, beri umpan balik Dekat, Bukan di sini, atau Tepat berdasar barisSalah tanpa menyebut perbaikan. Catat sebagai tebak_baris dan jangan menaikkan tingkat petunjuk.
6. Ringkasan kecil setelah lolos: jumlah percobaan, petunjuk terpakai, konsep yang dikuasai.
7. Semua interaksi dapat dipakai dengan keyboard, punya aria-label, dan menghormati prefers-reduced-motion. Warna tidak menjadi satu-satunya penanda.
8. Tambahkan tes untuk fungsi parse lokasi error dan penilai tebak baris.
9. OPSIONAL (kerjakan terakhir, hanya bila 1-8 selesai): Telusuri kode untuk Python dengan sys.settrace di worker, maksimal 200 langkah, kontrol maju dan mundur, tabel nilai variabel. Tampilkan keterangan bahwa fitur ini belum tersedia untuk C.
```

### Prompt fase 4: audio dan hero

```
A. AUDIO. Tambahkan BGM dan SFX. Panel dari ikon speaker berisi tiga slider (Volume utama, Musik, Efek) dan tombol bisu untuk musik dan efek; simpan di localStorage. BGM memakai loop, mulai hanya setelah interaksi pertama siswa, default volume sekitar 25%, berhenti saat tab tersembunyi (visibilitychange) dan lanjut saat kembali. SFX: klik, benar, salah, petunjuk, naik level, penanda baris. Pertahankan suara sintesis src/audio.js sebagai cadangan bila berkas gagal dimuat. Berkas di public/audio (mp3 atau ogg; musik di bawah 1,5 MB, efek di bawah 100 KB; dimuat malas). Cari sumber bebas lisensi (Kenney.nl CC0, Pixabay Audio, Mixkit, Freesound filter CC0, OpenGameArt), periksa lisensi tiap berkas saat mengunduh, dan catat judul, pembuat, URL, serta lisensi di docs/CREDITS.md. Jangan memakai berkas yang lisensinya tidak jelas.

B. HERO. Ubah contoh menjadi carousel bahasa: slide C dan slide Python dengan soal yang sama (jumlahkan 1 sampai 5). Setiap slide punya tiga langkah berlabel yang muncul berurutan: 1 Tugas, 2 Kodemu dan hasilnya (baris range atau for ditandai merah, keluaran 10 padahal seharusnya 15), 3 Adsa bertanya. Hapus label latihan.py dan Contoh nyata, ganti Contoh soal. Kendali: panah kiri dan kanan, titik penanda, geser pada layar sentuh (pointer events), panah keyboard, auto-geser sekitar 8 detik yang berhenti saat hover atau fokus dan mati bila prefers-reduced-motion. Daftar slide dibaca dari kurikulum.json sehingga menambah bahasa cukup menambah data. Tambahkan aria-roledescription=carousel, label tiap slide, dan pengumuman perubahan slide untuk pembaca layar.

C. Perbarui DESIGN.md dengan komponen baru dan jalankan alur antislop di AGENTS.md sampai laporan Delivery Gate.
```

## 6. Daftar cek uji manual

- Ikon baru muncul di tab dan favorit setelah tab baru dibuka.
- Warna kuning terbaca di mode terang dan gelap, termasuk di ponsel.
- Soal pertama tiap topik terasa mudah; materi bisa dibuka dan dilewati.
- Dua akun Google berbeda: keduanya menjadi siswa; akun yang emailnya dimasukkan dev menjadi guru; siswa tidak bisa membuka tab Guru lewat URL atau konsol.
- Data Sheets memakai user\_id, tidak ada nama atau email di log dan tidak ada di permintaan Gemini (cek tab Network).
- Kemajuan tetap ada setelah login dari perangkat lain.
- CSV terbuka rapi di Excel berbahasa Indonesia dan Google Sheets.
- Penanda baris error muncul untuk Python dan C; tebak baris tidak membocorkan perbaikan.
- Volume musik dan efek terpisah dan tersimpan; musik berhenti saat tab disembunyikan.
- Carousel hero bisa digeser, diklik, dan dioperasikan dengan keyboard.
- Repo private dan docs/panduan-guru.md tidak lagi publik.
