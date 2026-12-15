# Website Kopi Senja — Praktikum SIM Modul 4

Website one-page UMKM fiktif Kopi Senja menggunakan Bootstrap 5.3.

## Isi repository
- `index.html`: halaman utama.
- `style.css`: identitas visual.
- `script.js`: pengiriman formulir ke Google Apps Script.
- `apps-script/Code.gs`: backend Google Sheets.
- `.github/workflows/pages.yml`: deployment otomatis.

## Aktifkan GitHub Pages
Sebelum deployment pertama, buka repository **Settings → Pages → Build and deployment → Source**, pilih **GitHub Actions**. Simpan pengaturan tersebut. Setelah Pages aktif, workflow akan membangun dan menerbitkan website secara otomatis setiap ada push ke branch `main`.

URL setelah deployment sukses:
https://sellindaputri26-hub.github.io/kopi-senja-modul4/

Pantau status pada tab **Actions**.

## Setup Google Sheets
1. Buat Google Spreadsheet dan salin ID dari URL.
2. Buka Extensions > Apps Script dan tempel `apps-script/Code.gs`.
3. Ganti `SHEET_ID` dengan ID spreadsheet.
4. Jalankan `setupSheets` sekali dan beri izin.
5. Deploy sebagai Web app, Execute as: Me, Who has access: Anyone.
6. Salin URL berakhiran `/exec` ke `GOOGLE_SCRIPT_URL` pada `script.js`.
7. Commit perubahan `script.js` ke `main`.
8. Uji minimal 3 pengiriman untuk masing-masing formulir dan screenshot spreadsheet.

## Catatan
Alamat, kontak, harga, dan jam buka Kopi Senja adalah data contoh. Peta menunjuk area Surabaya, bukan alamat gerai terverifikasi. Foto menu menggunakan URL eksternal Unsplash.
