# DebugBuddy
Spesifikasi produk ada di [PRD.md](PRD.md).
## Jalankan
    npm install
    npm run dev
    npm test
Tanpa VITE_GAS_URL aplikasi tetap jalan memakai petunjuk bawaan. Perlu internet untuk memuat Pyodide.
## Aktifkan Gemini dan Sheets
1. Buat Google Sheet, buka script.google.com, tempel apps-script/Code.gs.
2. Isi Script Properties: GEMINI_KEY, SHEET_ID, GEMINI_MODEL.
3. Jalankan setup(), lalu Deploy sebagai Web App (Execute as: Me, akses: Anyone).
4. Salin .env.example menjadi .env (atau variabel Netlify) dan isi VITE_GAS_URL.
## Belum lengkap terhadap PRD
- F6: variasi soal Gemini belum dipakai; kuis memakai 5 soal lokal.
- F7: ringkasan akhir sesi oleh AI belum ada.
- F9: dashboard membaca data browser, belum memanggil `stats`.
- F12: hanya pilihan profil dan soal skenario, belum otomatis per profil. S6 dan S7 diuji manual.
- Materi prasyarat dan soal perlu diverifikasi guru.
- Endpoint terbuka untuk siapa saja yang tahu URL-nya; pakai hanya untuk data simulasi.
