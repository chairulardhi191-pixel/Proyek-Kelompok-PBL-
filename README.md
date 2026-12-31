# PPL Kelompok 5 — Automated Testing & CI/CD

Proyek akademik untuk lima anggota. Aplikasi target: SauceDemo (UI web) dan Restful-Booker (API). Tidak memerlukan XAMPP atau database lokal, karena aplikasi demo diakses melalui internet.

## Identitas anggota
1. Ardhi — NIM: __________ (koordinator dan Test Plan)
2. __________ — NIM: __________ (API testing)
3. __________ — NIM: __________ (UI testing)
4. __________ — NIM: __________ (POM dan GitHub Actions)
5. __________ — NIM: __________ (pelaporan dan verifikasi)

Ganti placeholder dengan nama dan NIM sebenarnya.

## Peralatan
- Node.js 22 LTS, npm, VS Code dan Git.
- Postman (opsional untuk menjalankan collection lewat GUI).
- GitHub untuk menjalankan pipeline.
- Internet yang dapat mengakses situs demo dan registry npm.

## Menjalankan di Windows (PowerShell)
Ekstrak ZIP, buka folder Kelompok_5_PPL dalam VS Code, lalu buka Terminal.

```powershell
npm ci
npx playwright install chromium
npm run test:ui
npm run test:api
npm run report
npm run show:ui
```

Gunakan `npm run test:ui:headed` jika ingin melihat browser selama tes. Lockfile disertakan agar versi dependensi tetap konsisten.

## Postman (GUI)
1. Import file `postman/restful-booker.postman_collection.json`.
2. Pilih collection kemudian Run collection, satu iterasi, urutan API-01 sampai API-08.
3. Klik Run. Lihat status HTTP dan setiap assertion.
4. Jangan menjalankan update/delete sendiri dengan ID lama. Koleksi membuat ID baru tiap run, bukan mengubah booking milik pengguna lain. Jika run terputus setelah create, hapus hanya booking yang dibuat run tersebut jika dapat diidentifikasi dengan aman.

## GitHub Actions
1. Buat repository baru (misalnya kelompok-5-ppl), unggah semua isi folder proyek termasuk direktori tersembunyi .github. Jangan unggah node_modules.
2. Pada menu Actions pilih PPL Automated Testing. Run workflow manual atau push commit untuk memicu.
3. Buka job test dan unduh artifact kelompok-5-test-results.
4. Simpan tangkapan layar hasil UI, Postman, dan GitHub Actions untuk bukti.
5. Isi Test Summary Report di laporan berdasarkan hasil aktual; jangan menandai PASS jika belum dijalankan.

## Struktur
- pages/: Page Object Model untuk login, inventory, checkout.
- tests/: enam skenario UI Playwright.
- postman/: collection JSON v2.1 berisi delapan request otomatis dan assertion.
- .github/workflows/testing.yml: instalasi, UI headless, API, summary, upload.
- scripts/summary.js: merangkum hasil mesin menjadi Markdown.
- docs/: matriks test case dan template bukti.
- reports/ (setelah run): ui.json, api.json, api.xml, summary.md.
- playwright-report/ (setelah run): laporan HTML UI.
- test-results/ (setelah run): screenshot dan trace kegagalan.

## Catatan validasi
Uji awal 31 Desember 2026: 8/8 request API dan 18/18 assertion Newman lulus. Enam kasus UI gagal karena browser crash saat mengisi username setelah percobaan akses ulang dengan proxy lingkungan; fungsi bisnis UI belum dapat diverifikasi. GitHub Actions belum dijalankan. Ringkasan aktual, JUnit API dan hasil UI per kasus tersedia di docs/evidence/. Internet, perubahan situs, dan reset data demo dapat menyebabkan kegagalan. Jika API-02 atau API-03 gagal, alur dihentikan untuk menghindari mutasi terhadap ID lama. Jalankan semua tes secara berurutan dan verifikasi bukti. Jika jaringan kampus memerlukan proxy, variabel lingkungan opsional UI_PROXY_SERVER dapat diisi dengan URL proxy resmi; pastikan sertifikat jaringan dipercaya oleh sistem/browser. Jangan unggah token atau kredensial dari JSON mentah ke repository publik.
