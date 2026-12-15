# Kopi Senja — Website UMKM

Website profil usaha satu halaman untuk tugas Praktikum Sistem Informasi Manajemen Modul 4.

## Teknologi
- HTML5, CSS3, JavaScript
- Bootstrap 5.3
- Google Apps Script untuk integrasi Google Sheets

## Menjalankan lokal
Buka `index.html` di browser atau jalankan server statis lokal.

## Integrasi Google Sheets
1. Buat Google Spreadsheet baru dengan dua tab: `Pemesanan Acara` dan `Pemesanan Online`.
2. Buka Extensions → Apps Script.
3. Salin isi `apps-script/Code.gs` ke editor Apps Script.
4. Jalankan `setupSheets()` sekali untuk membuat header.
5. Deploy sebagai Web App dan salin URL deployment.
6. Tempel URL tersebut ke konfigurasi `GOOGLE_APPS_SCRIPT_URL` di `script.js`.
7. Uji kedua formulir dan pastikan respons tercatat pada tab masing-masing.

## GitHub Pages
Pada repository ini, pilih Settings → Pages → Deploy from a branch → `main` → `/ (root)` → Save.

Catatan: identitas usaha, nomor kontak, menu, dan harga adalah data simulasi untuk tugas. Ganti dengan data faktual sebelum penggunaan komersial.