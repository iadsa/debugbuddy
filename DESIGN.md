# DESIGN.md — arah desain DebugBuddy

Sumber kebenaran visual. Semua kerja UI membaca file ini bersama skill
`design-taste-frontend` dan disaring dengan `antislop`.

## Produk dan pengguna

- DebugBuddy: tutor debugging Python untuk siswa kelas X SMA/SMK (15–16 tahun),
  dipakai di lab sekolah lewat laptop dan ponsel; guru membuka dashboard kelas.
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
  `rounded-3xl` bergaris tipis, aksen hijau tua `#1c5c3f`, amber `#e0a33a`
  untuk sorotan sekunder. Dark mode memakai `.dark` (hijau gelap, bukan hitam pekat).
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
| `--amber` / `kuning` | `#e0a33a` | `#f0bd62` | aksen sekunder, peringatan |
| `--danger` / `bahaya` | `#c0392b` | `#ff9384` | error |
| `--ok` | `#1e7a4c` | `#7fd6a6` | sukses |
| `--code-bg` / `kode` | `#10241b` | `#07110c` | editor kode |

Gunakan kelas token Tailwind (`bg-kartu`, `text-redup`, `border-garis`,
`bg-aksen`, `text-aksenTeks`, dst.), bukan nilai hex langsung di komponen.
Editor kode memakai tema Dracula (`.editor-kode`, `.tok-*`).

## Pola komponen

- `.kartu` — panel utama (`rounded-3xl`, border `garis`, bayangan lembut).
- `.btn`, `.btn-utama`, `.btn-kuning`, `.btn-ikon` — tombol pil; `.btn-utama` untuk aksi utama.
- `.pilih` — input/select pil; `.tab`, `.tab-aktif` — navigasi tab pil.
- `.chip` — label status kecil; warna mengikuti token semantik (ok/kuning/bahaya).
- Fokus keyboard: `:focus-visible` outline 2px `--accent`, offset 2px (sudah global).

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
