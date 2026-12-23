# DESIGN.md — arah desain DebugBuddy

Sumber kebenaran visual. Semua kerja UI membaca file ini bersama skill
`design-taste-frontend` dan disaring dengan `antislop`.

## Produk dan pengguna

- DebugBuddy: tutor debugging kode C (utama) dan Python (pendamping) untuk
  siswa kelas X SMA/SMK (15–16 tahun), dipakai di lab sekolah lewat laptop dan
  ponsel; guru membuka dashboard kelas.
- Bahasa Indonesia, sapaan "kamu", kalimat pendek dan jelas. Tidak menggurui,
  tidak mengarang fitur/angka, tidak membocorkan jawaban soal (lihat `PRD.md`).
- Kesan yang dituju: ruang belajar yang tenang dan ramah, bukan landing page SaaS.

## Stack

- React 18 (JSX) + Vite 6 + Tailwind CSS v4 (`@tailwindcss/vite`).
- Token warna/font di `src/styles.css` (`@theme inline` + `:root` + `.dark`).
- Ikon: `lucide-react` dan komponen lokal `src/components/Ikon.jsx`.
- Tidak memakai shadcn/ui, CSS-in-JS, atau library animasi.

## Arah visual

- Hijau tenang di atas kertas putih: latar hijau-putih `#f7faf7`, kartu putih
  `rounded-3xl` bergaris tipis, aksen hijau tua `#1c5c3f`, kuning mentega
  `#F5D77A` untuk sorotan sekunder (lihat bagian Kuning di bawah). Dark mode
  memakai `.dark` (hijau gelap, bukan hitam pekat).
- Tipografi: **Plus Jakarta Sans** untuk UI, **Caveat** hanya untuk aksen tulisan
  tangan (judul maskot/catatan kecil, jangan untuk isi), mono sistem untuk kode.
- Bentuk: pil (`rounded-full`) untuk tombol, tab, input; sudut besar untuk kartu.
  Bayangan lembut dan tipis, bukan glow.
- Maskot dan ilustrasi SVG lokal (`Adsa`, `Gita`) adalah bagian identitas; jangan
  diganti ikon generik atau emoji.
- Gerak: transisi 150–250 ms, animasi masuk singkat (`anim-naik`, `anim-pop`).
  Semua animasi sudah dimatikan otomatis oleh `prefers-reduced-motion`.

## Token (dari `src/styles.css`)

| Token | Light | Dark | Pakai untuk |
| --- | --- | --- | --- |
| `--bg` / `latar` | `#f7faf7` | `#0a1410` | latar halaman |
| `--surface` / `kartu` | `#ffffff` | `#11201a` | kartu, panel |
| `--surface-2` / `kartu2` | `#eaf4ed` | `#182e25` | panel dalam kartu |
| `--fg` / `teks` | `#12241b` | `#eef6f1` | teks utama |
| `--muted` / `redup` | `#546a5e` | `#a3bcaf` | teks sekunder |
| `--line` / `garis` | `#dbe8df` | `#243d30` | garis, border |
| `--accent` / `aksen` | `#1c5c3f` | `#7fd6a6` | tombol utama, tautan, fokus |
| `--accent-soft` / `aksenLembut` | `#dff2e6` | `#16382a` | latar chip/status |
| `--amber` / `kuning` | `#F5D77A` | `#E6C96E` | isi tombol kuning, chip, ikon aksen |
| `--amber-fg` / `kuningTeks` | `#1B1600` | `#1B1600` | teks di atas kuning |
| `--amber-soft` / `kuningLembut` | `#FFF6C7` | `#3a3113` | latar kartu petunjuk |
| `--amber-line` / `kuningGaris` | `#F2D866` | `#F2D866` | garis aksen dekoratif (border kiri kartu) |
| `--amber-border` / `kuningBatas` | `#A67C00` | `#E6C96E` | batas tombol kuning |
| `--danger` / `bahaya` | `#c0392b` | `#ff9384` | error |
| `--ok` | `#1e7a4c` | `#7fd6a6` | sukses |
| `--code-bg` / `kode` | `#10241b` | `#07110c` | editor kode |

Gunakan kelas token Tailwind (`bg-kartu`, `text-redup`, `border-garis`,
`bg-aksen`, `text-aksenTeks`, dst.), bukan nilai hex langsung di komponen.
Editor kode memakai tema Dracula (`.editor-kode`, `.tok-*`).

### Kuning (fase 0 v2)

Kuning tidak dipakai sebagai warna teks di latar terang. Pakai sebagai isi atau
latar dengan teks gelap `#1B1600` di atasnya. Warna dibuat lebih lembut (mentega,
bukan kuning neon) tetapi tetap terbaca di kedua tema. Tombol kuning memakai batas
`--amber-border` agar bentuknya terbaca di latar terang; garis dekoratif
`--amber-line` hanya untuk aksen kiri kartu, bukan satu-satunya pembeda.

Tempat pemakaian di kode: `.btn-kuning` (`TutorChat`), chip `bg-kuning`
(`App`, `Hero`, `Quiz`), nomor langkah `bg-kuning` (`Hero`, `Panduan`,
`BukuPanduan`), kartu petunjuk `border-kuningGaris bg-kuningLembut`
(`Hero`, `App`, `BukuPanduan`, `Quiz`, `TeacherDashboard`), maskot Gita
(`var(--amber)` dan `var(--amber-fg)`). Warna angka di contoh kode hero memakai
palet editor, bukan token kuning.

Hasil hitung kontras (WCAG 2.2 SC 1.4.3 teks 4,5:1, SC 1.4.11 komponen UI 3:1):

| Pasangan | Light | Dark | Status |
| --- | --- | --- | --- |
| Teks `#1B1600` di atas tombol kuning | 12,82:1 | 11,15:1 | lulus teks |
| Teks `#1B1600` di atas latar `--amber-soft` | 16,58:1 | 11,72:1 (teks utama `#eef6f1` di `#3a3113`) | lulus teks |
| Teks redup `#546a5e` di `#FFF6C7` | 5,35:1 | 6,37:1 (`#a3bcaf` di `#3a3113`) | lulus teks |
| Batas tombol `#A67C00` vs latar `#f7faf7` / putih | 3,63:1 / 3,82:1 | 10,39:1 (`#E6C96E` vs `#11201a`) | lulus komponen UI |
| Tombol `#F5D77A` vs latar terang | 1,41:1 | 10,39:1 (`#E6C96E` vs `#11201a`) | terang gagal 3:1, karena itu dipakai batas `#A67C00` |
| Garis dekoratif `#F2D866` vs putih | 1,42:1 | 11,88:1 (`#F2D866` vs `#11201a`) | dekoratif, bukan pembeda tunggal |

Tangkapan layar: `docs/tangkapan-layar/fase0-sebelum.png` dan
`docs/tangkapan-layar/fase0-sesudah.png` (mode gelap, 1440x900).

## Pola komponen

- `.kartu` — panel utama (`rounded-3xl`, border `garis`, bayangan lembut).
- `.btn`, `.btn-utama`, `.btn-kuning`, `.btn-ikon` — tombol pil; `.btn-utama` untuk aksi utama.
- `.pilih` — input/select pil; `.tab`, `.tab-aktif` — navigasi tab pil.
- `.chip` — label status kecil; warna mengikuti token semantik (ok/kuning/bahaya).
- Fokus keyboard: `:focus-visible` outline 2px `--accent`, offset 2px (sudah global).

Komponen yang sudah ditambahkan di fase 1:

- Halaman materi per topik (`Materi.jsx`): tujuan, penjelasan singkat, contoh
  yang bisa dijalankan dan diubah, kesalahan umum, dan dua soal cek paham.
- Alur pilih kelas, bahasa, dan topik (`Belajar.jsx`): kartu topik berurutan
  dengan bar kemajuan dan daftar soal beserta level dan status.

Komponen fase 3 (latihan interaktif):

- Editor kode (`CodeEditor.jsx`) punya gutter nomor baris yang ikut bergulir,
  penanda baris error (latar merah + garis gelombang), dan mode tandai baris
  (tombol nomor baris dengan label `Tandai baris N`).
- Hasil keluaran salah menampilkan tabel perbandingan dua kolom (Keluaranmu dan
  Seharusnya) dengan baris berbeda disorot dan spasi/kosong ditandai.
- Panel telusur Python (`TracePanel.jsx`) menampilkan langkah maju/mundur,
  baris aktif, dan tabel nilai variabel; menyebut bahwa fitur ini belum ada
  untuk C.

Komponen fase 4 (audio dan hero carousel):

- **Hero carousel** (`Hero.jsx`, daftar slide `SLIDE_HERO` di
  `src/data/bahasa.js` dari `contoh` pada `kurikulum.json`): slide C dan Python
  memakai soal yang sama (jumlahkan 1 sampai 5; keluaran 10, seharusnya 15).
  Tiap slide punya tiga langkah bernomor yang masuk berurutan: `1 Tugas`,
  `2 Kodemu dan hasilnya`, `3 Adsa bertanya`. Baris `for`/`range` ditandai
  merah (border kiri `bahaya`, latar `bahaya/30`, plus teks sr-only) dan tidak
  hanya bergantung pada warna. Label chip `Contoh soal`; label lama
  `latihan.py`/`Contoh nyata` tidak dipakai.
  Kontrol: tombol panah kiri/kanan, titik penanda (`aria-current`), geser
  sentuh lewat pointer events, panah keyboard saat fokus di dalam carousel,
  tombol jeda, dan auto-geser 8 detik yang berhenti saat hover/fokus serta mati
  bila `prefers-reduced-motion`. Wadah memakai
  `role="region"` + `aria-roledescription="carousel"`, tiap slide
  `aria-roledescription="slide"` dengan label `n dari m: Bahasa`, dan perubahan
  slide diumumkan lewat wilayah `aria-live="polite"`.
- **Panel audio** (`AudioPanel.jsx`, logika di `src/audio.js`): tombol ikon
  speaker di header membuka popover berisi slider 0–100 `Volume utama`,
  `Musik latar`, dan `Efek suara` (label terhubung, `aria-valuetext`, langkah
  5), plus tombol bisu 36×36 px untuk musik dan efek (`aria-pressed`). Nilai
  disimpan di `localStorage['db-audio']` (fallback lama `db-bunyi`). BGM loop
  dari `public/audio/bgm.mp3` baru diputar setelah interaksi pertama, volume
  bawaan musik 25% dari volume utama, berhenti saat tab disembunyikan
  (`visibilitychange`) dan lanjut saat kembali. Efek di `public/audio/sfx/*.ogg`
  dimuat malas; bila gagal, sintesis Web Audio di `src/audio.js` menjadi
  cadangan. Ukuran dan lisensi CC0 tiap berkas dicatat di `docs/CREDITS.md`.

## Layout dan aksesibilitas

- Mobile-first: nyaman di 320–430 px, rapi di 768 dan 1440 px; tab dan kartu
  bertumpuk di ponsel, tidak ada scroll horizontal.
- Target: WCAG 2.2 Level AA. Kontras teks ≥ 4.5:1, kontrol ≥ 3:1; target sentuh
  ≥ 24×24 px; ikon-tombol punya `aria-label`; status memakai teks, bukan warna saja.
- Jangan hapus outline fokus, jangan kunci zoom (`user-scalable=no`).

## Hindari (slop)

- Gradien ungu-biru, glassmorphism, glow, grid latar, badge eyebrow di atas judul.
- Emoji sebagai ikon atau dekorasi; ikon garis lucide sudah cukup.
- Statistik, testimoni, atau logo "trusted by" yang dikarang.
- Kartu trio seragam, "how it works" 3 langkah, harga "most popular", footer 4 kolom.
- Copy hiperbola ("Unlock the power of..."), tanda pisah em dash berlebihan,
  huruf kapital semua untuk penekanan.

## Batas perubahan

- Jangan ubah nilai token atau font tanpa alasan produk yang jelas; kalau perlu
  token baru, tambahkan di `src/styles.css` untuk light dan dark sekaligus.
- Jangan menambah dependency UI tanpa izin.
- Jangan memakai shadcn/ui kecuali proyek sudah di-init (`components.json` ada).
