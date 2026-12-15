# Website Kopi Senja — Praktikum SIM Modul 4

Website one-page UMKM fiktif Kopi Senja menggunakan Bootstrap 5.3.

## Isi repository
- `index.html`: halaman utama.
- `style.css`: identitas visual.
- `script.js`: pengiriman formulir ke Google Apps Script.
- `apps-script/Code.gs`: backend Google Sheets.
- `.github/workflows/pages.yml`: deployment otomatis sekaligus pengambilan screenshot website.

## Aktivasi GitHub Pages (sekali saja)
1. Buka repository **Settings → Pages**.
2. Pada bagian **Build and deployment**, pilih **Source: GitHub Actions**.
3. Simpan pengaturan.
4. Buka tab **Actions** dan periksa workflow **Deploy Kopi Senja to GitHub Pages**. Jika run sebelumnya gagal sebelum Pages diaktifkan, pilih **Re-run all jobs**.
5. Setelah workflow sukses, website tersedia di:
   https://sellindaputri26-hub.github.io/kopi-senja-modul4/

## Screenshot website
Setelah deployment sukses, workflow otomatis mengambil screenshot halaman utama, formulir, paket stall, daftar menu, dan tampilan mobile. Berkas screenshot akan tersedia sebagai artifact bernama `kopi-senja-website-screenshots` di halaman run GitHub Actions.

## Setup Google Sheets
1. Buat Google Spreadsheet baru dan salin ID dari URL (teks di antara `/d/` dan `/edit`).
2. Buka **Extensions → Apps Script** dan tempel isi `apps-script/Code.gs`.
3. Ganti `SHEET_ID` dengan ID spreadsheet milikmu.
4. Jalankan `setupSheets` sekali dan berikan izin.
5. Pilih **Deploy → New deployment → Web app**.
6. Atur **Execute as: Me** dan **Who has access: Anyone**, lalu deploy.
7. Salin URL Web App yang berakhiran `/exec` ke variabel `GOOGLE_SCRIPT_URL` pada `script.js`.
8. Simpan perubahan `script.js` di branch `main`.
9. Uji sekurang-kurangnya tiga pengiriman untuk masing-masing formulir dan pastikan baris muncul pada tab yang benar. Screenshot tabel hasil harus diambil dari spreadsheet setelah pengujian nyata.

## Catatan data simulasi
Alamat, nomor WhatsApp, harga paket, jam operasional, dan identitas Kopi Senja adalah data contoh untuk tugas, bukan informasi bisnis nyata. Google Maps diarahkan ke area Surabaya, bukan alamat gerai terverifikasi. Foto menu menggunakan URL eksternal Unsplash.


Deployment check: GitHub Pages source is configured to use GitHub Actions.
