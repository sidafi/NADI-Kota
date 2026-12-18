# Data BMKG yang mendukung konsep NADI

Semua angka di bawah dikutip dari halaman BMKG atau berita yang mengutip BMKG. Daftar lengkap dengan tautan ada di [`data/bmkg/curah_hujan_referensi.csv`](../data/bmkg/curah_hujan_referensi.csv). Ini **data acuan**, bukan data stasiun Bojongsoang.

## 1. Apa yang didukung

| Klaim konsep | Dukungan dari BMKG |
|---|---|
| Hujan per jam yang tinggi benar-benar terjadi di Bandung Raya | 28,8 mm/jam di Stasiun Geofisika Bandung (25 Des 2023, pukul 15.40 sampai 16.40 WIB); di wilayah Cimahi dan Purwakarta tercatat 70 dan 56,8 mm/jam pada hari yang sama |
| Penyebabnya bisa diprakirakan sebelumnya | Peringatan dini BMKG memang diterbitkan sebelum kejadian cuaca ekstrem; BMKG menjelaskan pemicu atmosfer seperti gelombang Kelvin dan Rossby, serta konvergensi angin |
| Musim hujan puncak berlangsung berbulan-bulan | BMKG Bandung menyebut puncak musim hujan Jawa Barat bervariasi dari Nov 2025 hingga Mar 2026; prakiraan 300 sampai 500 mm/bulan untuk Des 2025 sampai Jan 2026 (nasional) |
| Hujan ekstrem harian tidak jarang | Buletin BMKG Nov 2023: 68 dari 7.600 titik pengamatan mencatat lebih dari 150 mm/hari |
| Sinyal prakiraan bisa jadi masukan sistem | BMKG menerbitkan peringatan dini dalam format CAP dan prakiraan per wilayah; ini yang dalam konsep NADI memicu "kosongkan kolam sebelum hujan deras" |

## 2. Perbandingan dengan angka di simulasi

Curah hujan di simulasi (dari kode `model4.js`, menit simulasi 0 sampai 240):

| Mode | Dasar | Puncak |
|---|---|---|
| Hujan biasa | 3 mm/jam + satu gelombang | ± 25 mm/jam |
| Hujan deras | 4 mm/jam + satu gelombang | ± 60 mm/jam |

Temuan yang perlu diperhatikan: **puncak "hujan biasa" di simulasi (± 25 mm/jam) sebenarnya sudah tergolong sangat lebat** menurut klasifikasi intensitas per jam BMKG (klasifikasi ini dari ingatan saya, mohon dicek ke BMKG). Kejadian 28,8 mm/jam di Bandung pada Desember 2023 justru dekat dengan angka itu. Sedangkan ± 60 mm/jam pada mode deras sebanding dengan kasus ekstrem Cimahi (70 mm/jam).

Artinya "biasa" dan "deras" di simulasi sebaiknya dibaca sebagai **perbandingan relatif** (sumbatan sebagian vs sumbatan berat), bukan klasifikasi BMKG. Dua pilihan untuk makalah:

1. Tetap, dan jelaskan di makalah bahwa kedua mode adalah hujan lebat dengan kondisi sumbatan berbeda.
2. Kalibrasi ulang mode "biasa" ke 8 sampai 15 mm/jam supaya benar-benar hujan sedang sampai lebat. Hasil genangan tanpa NADI kemungkinan turun, dan perlu dijalankan ulang.

## 3. Keterbatasan

- Tidak ada angka dari stasiun Bojongsoang atau Tegalluar sendiri. Stasiun terdekat yang disebut BMKG adalah Geofisika Bandung.
- Laporan analisis BMKG 5 Des 2025 yang saya baca tidak menyebut Bojongsoang atau Tegalluar, dan satuan tabel hujannya tidak berlabel, jadi tidak dipakai sebagai bukti utama.
- Data mentah (PDF buletin, data observasi harian) belum diunduh. Caranya ada di [`data/bmkg/README.md`](../data/bmkg/README.md).
