# Kredit aset audio

Semua berkas di `public/audio/` berlisensi CC0 1.0 (domain publik). Lisensi
diperiksa di halaman sumber saat berkas diunduh pada 23 Desember 2026.

## Musik latar

| Berkas lokal | Judul | Pembuat | Sumber | Lisensi |
| --- | --- | --- | --- | --- |
| `public/audio/bgm.mp3` (314 KB, 19 detik) | Calm Loop (`Relaxing.mp3`) | wipics | https://opengameart.org/content/calm-loop | CC0 1.0 |

Halaman sumber mencantumkan `License(s): CC0` dan `Copyright/Attribution Notice:
Public Domain`. Berkas diunduh dari
https://opengameart.org/sites/default/files/Relaxing_0.mp3.

## Efek suara

Sumber: paket **Interface Sounds (1.0)** oleh Kenney, https://kenney.nl/assets/interface-sounds,
lisensi CC0 1.0 (teks lisensi disertakan di dalam arsip unduhan). Berkas asli
berformat `.ogg` dan masing-masing di bawah 100 KB.

| Berkas lokal | Berkas asli | Dipakai untuk |
| --- | --- | --- |
| `public/audio/sfx/klik.ogg` | `click_001.ogg` | klik tombol |
| `public/audio/sfx/benar.ogg` | `confirmation_001.ogg` | jawaban benar |
| `public/audio/sfx/salah.ogg` | `error_001.ogg` | jawaban salah |
| `public/audio/sfx/petunjuk.ogg` | `question_001.ogg` | minta petunjuk |
| `public/audio/sfx/naik.ogg` | `confirmation_002.ogg` | naik level |
| `public/audio/sfx/baris.ogg` | `tick_001.ogg` | penanda baris / langkah telusur |

Bila berkas gagal dimuat, `src/audio.js` memakai sintesis Web Audio sebagai
cadangan untuk efek suara.
