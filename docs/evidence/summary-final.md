# Test Summary Report — Kelompok 5

Waktu pembuatan: 2026-12-31T05:30:42.814Z

## UI (Playwright)

| Kasus | Status |
|---|---|
| UI-01 Login valid | PASS |
| UI-02 Login password salah | PASS |
| UI-03 Akun terkunci | PASS |
| UI-04 Tambah dan hapus produk dari keranjang | PASS |
| UI-05 Checkout berhasil dan subtotal benar | PASS |
| UI-06 Checkout tanpa nama depan ditolak | PASS |

PASS: 6, FAIL: 0, SKIP: 0.

## API (Newman)

Requests: 8, gagal: 0.
Assertions: 18, gagal: 0.

| Request | HTTP | Status |
|---|---|---|
| API-01 Ping | 201 | PASS |
| API-02 Auth | 200 | PASS |
| API-03 Create booking | 200 | PASS |
| API-04 Read booking | 200 | PASS |
| API-05 Update booking | 200 | PASS |
| API-06 Read updated booking | 200 | PASS |
| API-07 Delete booking | 201 | PASS |
| API-08 Read deleted booking | 404 | PASS |

Kegagalan Newman: 0.

## Kesimpulan

Kriteria otomatis terpenuhi pada run ini. Tinjau bukti dan temuan sebelum menyatakan proyek selesai.
