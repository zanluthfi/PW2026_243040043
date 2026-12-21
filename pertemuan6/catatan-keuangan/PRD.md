# PRD: Catatan Keuangan Pribadi

## Tujuan
Mencatat pemasukan dan pengeluaran pribadi serta melihat saldo.

## Fitur
1. FormTransaksi: keterangan (wajib), jumlah (lebih dari 0), jenis (Masuk/Keluar).
2. DaftarTransaksi: tampil, hapus, tersimpan di localStorage kunci `catatan-keuangan`.
3. Ringkasan: total masuk, total keluar, saldo.

## Bentuk Data
```json
{ "id": 1, "keterangan": "Uang saku", "jumlah": 50000, "jenis": "Masuk" }
```

## Kriteria Selesai
- State diperbarui secara immutable.
- Data tetap ada setelah halaman dimuat ulang (mulai fitur 2).
- `npm run build` berhasil tanpa error.
