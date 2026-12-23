const ANIMASI = {
  c1: {
    judul: 'Cara komputer menjalankan program C',
    kode: ['#include <stdio.h>', 'int main() {', '  printf("Halo\\n");', '  return 0;', '}'],
    langkah: [
      { baris: 1, narasi: 'Memuat pustaka stdio.h agar perintah printf dikenali.', var: {}, keluar: '' },
      { baris: 2, narasi: 'Eksekusi selalu dimulai dari fungsi main().', var: {}, keluar: '' },
      { baris: 3, narasi: 'Mencetak teks "Halo" ke layar keluaran.', var: {}, keluar: 'Halo' },
      { baris: 4, narasi: 'Mengembalikan nilai 0 tanda program selesai tanpa error.', var: {}, keluar: 'Halo' },
    ],
  },
  c2: {
    judul: 'Animasi kotak memori & ekspresi',
    kode: ['int a = 4;', 'int b = 3;', 'int jumlah = a + b;', 'printf("%d", jumlah);'],
    langkah: [
      { baris: 1, narasi: 'Membuat kotak memori `a` dan menyimpan angka 4.', var: { a: '4' }, keluar: '' },
      { baris: 2, narasi: 'Membuat kotak memori `b` dan menyimpan angka 3.', var: { a: '4', b: '3' }, keluar: '' },
      { baris: 3, narasi: 'Mengambil isi `a` (4) + `b` (3), lalu simpan 7 ke `jumlah`.', var: { a: '4', b: '3', jumlah: '7' }, keluar: '' },
      { baris: 4, narasi: 'Membaca isi kotak `jumlah` lalu menampilkannya ke layar.', var: { a: '4', b: '3', jumlah: '7' }, keluar: '7' },
    ],
  },
  c3: {
    judul: 'Alur masukan dengan scanf',
    kode: ['int umur;', 'scanf("%d", &umur);', 'printf("%d", umur + 1);'],
    langkah: [
      { baris: 1, narasi: 'Menyiapkan kotak kosong `umur` bertipe bilangan bulat.', var: { umur: '?' }, keluar: '' },
      { baris: 2, narasi: 'Membaca angka dari keyboard (mis. 16) ke alamat `&umur`.', var: { umur: '16' }, keluar: '' },
      { baris: 3, narasi: 'Menghitung 16 + 1 = 17 lalu mencetaknya ke layar.', var: { umur: '16' }, keluar: '17' },
    ],
  },
  c4: {
    judul: 'Perbandingan menghasilkan Benar atau Salah',
    kode: ['int x = 8;', 'int lulus = (x >= 7);', 'printf("%d", lulus);'],
    langkah: [
      { baris: 1, narasi: 'Menyimpan nilai 8 ke variabel `x`.', var: { x: '8' }, keluar: '' },
      { baris: 2, narasi: 'Mengecek apakah 8 >= 7? Benar, di C bernilai 1.', var: { x: '8', lulus: '1 (benar)' }, keluar: '' },
      { baris: 3, narasi: 'Menampilkan hasil perbandingan: 1.', var: { x: '8', lulus: '1 (benar)' }, keluar: '1' },
    ],
  },
  c5: {
    judul: 'Animasi percabangan if-else',
    kode: ['int nilai = 80;', 'if (nilai >= 75) {', '  printf("Lulus");', '} else {', '  printf("Ulang");', '}'],
    langkah: [
      { baris: 1, narasi: 'Menyimpan nilai ujian 80.', var: { nilai: '80' }, keluar: '' },
      { baris: 2, narasi: 'Cek syarat `nilai >= 75`: 80 >= 75 bernilai Benar.', var: { nilai: '80' }, keluar: '' },
      { baris: 3, narasi: 'Masuk ke blok `if` dan mencetak "Lulus".', var: { nilai: '80' }, keluar: 'Lulus' },
      { baris: 5, narasi: 'Blok `else` dilewati karena syarat `if` sudah terpenuhi.', var: { nilai: '80' }, keluar: 'Lulus' },
    ],
  },
  c6: {
    judul: 'Animasi switch-case',
    kode: ['int hari = 2;', 'switch (hari) {', '  case 1: printf("Senin"); break;', '  case 2: printf("Selasa"); break;', '}'],
    langkah: [
      { baris: 1, narasi: 'Menyimpan angka 2 ke `hari`.', var: { hari: '2' }, keluar: '' },
      { baris: 2, narasi: 'Mencocokkan nilai `hari` (2) dengan daftar `case`.', var: { hari: '2' }, keluar: '' },
      { baris: 3, narasi: '`case 1` tidak cocok, langsung lompat.', var: { hari: '2' }, keluar: '' },
      { baris: 4, narasi: '`case 2` cocok! Cetak "Selasa", lalu `break` keluar blok.', var: { hari: '2' }, keluar: 'Selasa' },
    ],
  },
  c7: {
    judul: 'Animasi perulangan for (jumlah 1..3)',
    kode: ['int total = 0;', 'for (int i = 1; i <= 3; i++) {', '  total = total + i;', '}', 'printf("%d", total);'],
    langkah: [
      { baris: 1, narasi: 'Menyiapkan penampung `total` mulai dari 0.', var: { total: '0' }, keluar: '' },
      { baris: 2, narasi: 'Mulai putaran 1: `i = 1`. Cek `1 <= 3` (Benar).', var: { total: '0', i: '1' }, keluar: '' },
      { baris: 3, narasi: '`total = 0 + 1` → berubah menjadi 1.', var: { total: '1', i: '1' }, keluar: '' },
      { baris: 2, narasi: 'Putaran 2: `i++` jadi 2. Cek `2 <= 3` (Benar).', var: { total: '1', i: '2' }, keluar: '' },
      { baris: 3, narasi: '`total = 1 + 2` → berubah menjadi 3.', var: { total: '3', i: '2' }, keluar: '' },
      { baris: 2, narasi: 'Putaran 3: `i++` jadi 3. Cek `3 <= 3` (Benar).', var: { total: '3', i: '3' }, keluar: '' },
      { baris: 3, narasi: '`total = 3 + 3` → berubah menjadi 6.', var: { total: '6', i: '3' }, keluar: '' },
      { baris: 2, narasi: '`i++` jadi 4. Cek `4 <= 3` (Salah), keluar perulangan.', var: { total: '6', i: '4' }, keluar: '' },
      { baris: 5, narasi: 'Mencetak hasil akhir `total`: 6.', var: { total: '6' }, keluar: '6' },
    ],
  },
  c8: {
    judul: 'Alur memanggil fungsi',
    kode: ['int kali2(int n) {', '  return n * 2;', '}', 'int main() {', '  int h = kali2(5);', '  printf("%d", h);', '}'],
    langkah: [
      { baris: 4, narasi: 'Program dimulai di fungsi `main()`.', var: {}, keluar: '' },
      { baris: 5, narasi: 'Memanggil `kali2` dengan mengirim nilai 5.', var: { h: '?' }, keluar: '' },
      { baris: 1, narasi: 'Masuk ke `kali2`, parameter `n` menerima 5.', var: { n: '5' }, keluar: '' },
      { baris: 2, narasi: 'Menghitung 5 * 2 = 10, lalu mengembalikan 10.', var: { n: '5' }, keluar: '' },
      { baris: 5, narasi: 'Nilai 10 disimpan ke kotak `h` di `main()`.', var: { h: '10' }, keluar: '' },
      { baris: 6, narasi: 'Mencetak isi `h` ke layar: 10.', var: { h: '10' }, keluar: '10' },
    ],
  },
  py1: {
    judul: 'Cara Python mencetak teks',
    kode: ['print("Halo")', 'print("Belajar Python")'],
    langkah: [
      { baris: 1, narasi: 'Membaca baris 1 lalu mencetak "Halo" ke layar.', var: {}, keluar: 'Halo' },
      { baris: 2, narasi: 'Lanjut baris 2 lalu mencetak di baris baru.', var: {}, keluar: 'Halo\nBelajar Python' },
    ],
  },
  py2: {
    judul: 'Animasi variabel & input Python',
    kode: ['nama = "Adi"', 'umur = 16', 'print(nama, umur + 1)'],
    langkah: [
      { baris: 1, narasi: 'Menyimpan teks "Adi" ke label `nama`.', var: { nama: '"Adi"' }, keluar: '' },
      { baris: 2, narasi: 'Menyimpan angka 16 ke label `umur`.', var: { nama: '"Adi"', umur: '16' }, keluar: '' },
      { baris: 3, narasi: 'Menggabungkan `nama` dan hasil `16 + 1` saat dicetak.', var: { nama: '"Adi"', umur: '16' }, keluar: 'Adi 17' },
    ],
  },
  py3: {
    judul: 'Animasi percabangan if-elif-else',
    kode: ['nilai = 80', 'if nilai >= 75:', '    print("Lulus")', 'else:', '    print("Ulang")'],
    langkah: [
      { baris: 1, narasi: 'Menyimpan nilai 80 ke `nilai`.', var: { nilai: '80' }, keluar: '' },
      { baris: 2, narasi: 'Cek syarat `80 >= 75`: hasilnya Benar (True).', var: { nilai: '80' }, keluar: '' },
      { baris: 3, narasi: 'Masuk ke blok berindentasi di bawah `if`, cetak "Lulus".', var: { nilai: '80' }, keluar: 'Lulus' },
      { baris: 4, narasi: 'Blok `else` dilewati.', var: { nilai: '80' }, keluar: 'Lulus' },
    ],
  },
  py4: {
    judul: 'Animasi perulangan for dan range',
    kode: ['total = 0', 'for i in range(1, 4):', '    total += i', 'print(total)'],
    langkah: [
      { baris: 1, narasi: 'Mulai dengan `total = 0`.', var: { total: '0' }, keluar: '' },
      { baris: 2, narasi: 'range(1, 4) menghasilkan 1, 2, 3. Ambil `i = 1`.', var: { total: '0', i: '1' }, keluar: '' },
      { baris: 3, narasi: 'Tambahkan `i` (1) ke `total` → 1.', var: { total: '1', i: '1' }, keluar: '' },
      { baris: 2, narasi: 'Lanjut ambil `i = 2`.', var: { total: '1', i: '2' }, keluar: '' },
      { baris: 3, narasi: 'Tambahkan `i` (2) ke `total` → 3.', var: { total: '3', i: '2' }, keluar: '' },
      { baris: 2, narasi: 'Lanjut ambil `i = 3`.', var: { total: '3', i: '3' }, keluar: '' },
      { baris: 3, narasi: 'Tambahkan `i` (3) ke `total` → 6.', var: { total: '6', i: '3' }, keluar: '' },
      { baris: 4, narasi: 'Angka range habis, cetak hasil akhir `total`: 6.', var: { total: '6' }, keluar: '6' },
    ],
  },
  py5: {
    judul: 'Animasi perulangan while',
    kode: ['n = 3', 'while n > 0:', '    print(n)', '    n -= 1'],
    langkah: [
      { baris: 1, narasi: 'Mulai dengan `n = 3`.', var: { n: '3' }, keluar: '' },
      { baris: 2, narasi: 'Cek `3 > 0`: Benar, masuk loop.', var: { n: '3' }, keluar: '' },
      { baris: 3, narasi: 'Mencetak 3 ke layar.', var: { n: '3' }, keluar: '3' },
      { baris: 4, narasi: 'Kurangi `n` sebesar 1 → menjadi 2.', var: { n: '2' }, keluar: '3' },
      { baris: 2, narasi: 'Cek `2 > 0`: Benar, masuk loop.', var: { n: '2' }, keluar: '3' },
      { baris: 3, narasi: 'Mencetak 2 ke layar.', var: { n: '2' }, keluar: '3\n2' },
      { baris: 4, narasi: 'Kurangi `n` sebesar 1 → menjadi 1.', var: { n: '1' }, keluar: '3\n2' },
      { baris: 2, narasi: 'Cek `1 > 0`: Benar, masuk loop.', var: { n: '1' }, keluar: '3\n2' },
      { baris: 3, narasi: 'Mencetak 1 ke layar.', var: { n: '1' }, keluar: '3\n2\n1' },
      { baris: 4, narasi: 'Kurangi `n` sebesar 1 → menjadi 0.', var: { n: '0' }, keluar: '3\n2\n1' },
      { baris: 2, narasi: 'Cek `0 > 0`: Salah, perulangan berhenti.', var: { n: '0' }, keluar: '3\n2\n1' },
    ],
  },
  py6: {
    judul: 'Animasi memanggil fungsi Python',
    kode: ['def kuadrat(x):', '    return x * x', '', 'hasil = kuadrat(4)', 'print(hasil)'],
    langkah: [
      { baris: 1, narasi: 'Mencatat definisi fungsi `kuadrat` (belum dijalankan).', var: {}, keluar: '' },
      { baris: 4, narasi: 'Memanggil `kuadrat(4)` dan mengirim 4.', var: { hasil: '?' }, keluar: '' },
      { baris: 1, narasi: 'Parameter `x` di dalam fungsi berisi 4.', var: { x: '4' }, keluar: '' },
      { baris: 2, narasi: 'Menghitung 4 * 4 = 16 lalu mengembalikannya.', var: { x: '4' }, keluar: '' },
      { baris: 4, narasi: 'Menyimpan nilai kembali 16 ke `hasil`.', var: { hasil: '16' }, keluar: '' },
      { baris: 5, narasi: 'Mencetak 16 ke layar.', var: { hasil: '16' }, keluar: '16' },
    ],
  },
  py7: {
    judul: 'Animasi indeks list mulai dari 0',
    kode: ['buah = ["apel", "mangga", "jeruk"]', 'print(buah[1])', 'buah.append("melon")'],
    langkah: [
      { baris: 1, narasi: 'Membuat 3 kotak berindeks 0, 1, dan 2.', var: { 'buah[0]': '"apel"', 'buah[1]': '"mangga"', 'buah[2]': '"jeruk"' }, keluar: '' },
      { baris: 2, narasi: 'Indeks 1 mengambil elemen KEDUA: "mangga".', var: { 'buah[0]': '"apel"', 'buah[1]': '"mangga"', 'buah[2]': '"jeruk"' }, keluar: 'mangga' },
      { baris: 3, narasi: '`append` menambah "melon" di kotak baru indeks 3.', var: { 'buah[0]': '"apel"', 'buah[1]': '"mangga"', 'buah[2]': '"jeruk"', 'buah[3]': '"melon"' }, keluar: 'mangga' },
    ],
  },
}

export const animasiUntukTopik = id => ANIMASI[id] || null
