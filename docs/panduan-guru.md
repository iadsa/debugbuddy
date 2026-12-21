# Panduan Guru — DebugBuddy

Dokumen untuk guru. **Jangan diimpor ke aplikasi dan jangan ditampilkan ke siswa** karena memuat kunci jawaban.

## Cara membantu siswa

Urutkan bantuan seperti ini, dan jangan langsung memberi kode perbaikan:

1. **Minta siswa membaca pesan error.** Tunjuk baris yang disebut, lalu tanya jenis kesalahannya.
2. **Tanyakan apa yang ia harapkan.** Bandingkan harapan dengan keluaran program yang sebenarnya.
3. **Ajak menelusuri nilai variabel.** Telusuri putaran per putaran dengan tabel kecil, atau minta siswa mencetak nilai variabel.
4. **Baru jelaskan konsepnya.** Beri contoh serupa yang berbeda dari soal, lalu minta siswa mencoba lagi.

## Kunci latihan

### 1. Umur tahun depan (S5, Python, level 1)

Kode perbaikan:

```python
umur = int(input())
print(umur + 1)
```

- Penyebab salah: `input()` menghasilkan teks, sehingga teks tidak bisa dijumlah dengan angka.
- Pertanyaan pemantik: "Apa tipe data `umur`?"

### 2. Lebih dari lima (S1, Python, level 1)

Kode perbaikan:

```python
x = int(input())
if x > 5:
    print("Besar")
```

- Penyebab salah: baris `if` tidak diakhiri titik dua.
- Pertanyaan pemantik: "Apa yang menutup baris `if`?"

### 3. Cek nilai (S2, Python, level 2)

Kode perbaikan:

```python
nilai = int(input())
if nilai == 80:
    print("Pas")
else:
    print("Beda")
```

- Penyebab salah: satu tanda `=` menyimpan nilai, dua tanda `==` membandingkan.
- Pertanyaan pemantik: "Kamu mau menyimpan atau membandingkan?"

### 4. Jumlah 1 sampai n (S3, Python, level 2)

Kode perbaikan:

```python
n = int(input())
total = 0
for i in range(1, n + 1):
    total = total + i
print(total)
```

- Penyebab salah: batas atas `range` tidak termasuk, jadi `n` tidak ikut dijumlah.
- Pertanyaan pemantik: "Angka terakhir `i` berapa?"

### 5. Hitung mundur (S4, Python, level 3)

Kode perbaikan:

```python
n = 3
while n > 0:
    print(n)
    n = n - 1
```

- Penyebab salah: `n` tidak pernah berubah, jadi `n > 0` selalu benar (perulangan tak berhenti).
- Pertanyaan pemantik: "Kapan `n > 0` menjadi salah?"

### 6. Saring nilai (S8, Python, level 3)

Kode perbaikan:

```python
data = [60, 80, 90]
for x in data:
    if x >= 75:
        print(x)
```

- Penyebab salah: "minimal 75" berarti 75 ikut, sedangkan `>` tidak memasukkan 75.
- Pertanyaan pemantik: "Apakah nilai 75 harus ikut?"

### 7. Lebih dari lima (C1, C++, level 1)

Kode perbaikan:

```cpp
#include <iostream>
int main() {
    int x;
    std::cin >> x;
    if (x > 5)
        std::cout << "Besar";
}
```

- Penyebab salah: pernyataan `std::cout` tidak diakhiri titik koma.
- Pertanyaan pemantik: "Apa yang menutup setiap pernyataan di C++?"

### 8. Cek nilai (C2, C++, level 2)

Kode perbaikan:

```cpp
#include <iostream>
int main() {
    int nilai;
    std::cin >> nilai;
    if (nilai == 80)
        std::cout << "Pas";
    else
        std::cout << "Beda";
}
```

- Penyebab salah: satu tanda `=` menyimpan nilai, dua tanda `==` membandingkan.
- Pertanyaan pemantik: "Kamu mau menyimpan atau membandingkan?"

### 9. Jumlah 1 sampai n (C3, C++, level 2)

Kode perbaikan:

```cpp
#include <iostream>
int main() {
    int n, total = 0;
    std::cin >> n;
    for (int i = 1; i <= n; i++)
        total += i;
    std::cout << total;
}
```

- Penyebab salah: syarat `i < n` berhenti sebelum `i = n`, jadi `n` tidak ikut dijumlah.
- Pertanyaan pemantik: "Angka terakhir `i` berapa?"

### 10. Hitung mundur (C4, C++, level 3)

Kode perbaikan:

```cpp
#include <iostream>
int main() {
    int n = 3;
    while (n > 0) {
        std::cout << n << std::endl;
        n--;
    }
}
```

- Penyebab salah: `n` tidak pernah berubah, jadi `n > 0` selalu benar (perulangan tak berhenti).
- Pertanyaan pemantik: "Kapan `n > 0` menjadi salah?"

## Kunci kuis

| No | Soal | Jawaban |
| --- | --- | --- |
| 1 | `a = input()` diisi 4, hasil `print(a + a)` | 44 |
| 2 | Syarat memeriksa `x` sama dengan 10 | `if x == 10:` |
| 3 | Angka dari `range(2, 5)` | 2 3 4 |
| 4 | `i = 1; while i < 3: print(i)` | Mencetak 1 terus-menerus |
| 5 | `d = [5, 6, 7]`, nilai `d[1]` | 6 |

## Catatan teknis

- Soal Python dijalankan di browser (Pyodide); soal C++ dikompilasi lewat layanan publik wandbox.org, jadi butuh internet.
- Kunci lengkap ada di `src/data/soal.json` dan `src/data/kuis.json`.
