# Bukti Pengujian Kelompok 5

Tanggal run awal: 31 Desember 2026
Commit SHA: __________
Sistem operasi / browser: Debian 13 / Chromium 134
GitHub Actions run URL: __________

| Bukti | Lokasi / nama file | Status |
|---|---|---|
| Playwright HTML report | playwright-report/index.html | Run awal gagal (browser crash); rekap di evidence/ui-result.json |
| Newman JSON/JUnit | evidence/api.xml | 8 request dan 18 assertion PASS |
| GitHub Actions run | URL run dari repository | Belum dijalankan |
| Test Summary Report | evidence/summary.md | Hasil run awal |

Lampirkan tangkapan layar aktual untuk:
1. Login dan checkout otomatis (browser headed jika diperlukan).
2. Hasil Playwright (6 kasus).
3. Postman Runner (8 request).
4. GitHub Actions beserta status job dan artifact.
5. Temuan gagal (jika muncul), langkah reproduksi, expected/actual, severity dan rencana tindak lanjut.

Jangan mengganti status dengan PASS sebelum bukti hasil eksekusi tersedia.
