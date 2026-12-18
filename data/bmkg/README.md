# Data BMKG (referensi)

Berkas ini berisi **angka acuan yang saya baca dari halaman publik BMKG dan berita yang mengutip BMKG**, bukan unduhan data mentah. Server tempat dokumen ini dibuat tidak bisa mengakses situs BMKG (diblokir), jadi file PDF dan data stasiun **belum diunduh**. Lihat bagian "Cara mengunduh data mentah" di bawah.

- `curah_hujan_referensi.csv`: angka hujan yang dikutip, beserta tautan sumber.
- Penjelasan dan kaitannya dengan simulasi: [`../../docs/data-bmkg.md`](../../docs/data-bmkg.md).

## Cara mengunduh data mentah (dilakukan di komputer sendiri)

| Data | Tempat | Catatan |
|---|---|---|
| Data observasi harian/jam-jaman stasiun | Data Online BMKG (dataonline.bmkg.go.id) | Perlu daftar akun gratis. Pilih stasiun Bandung (Geofisika) atau pos hujan terdekat Bojongsoang |
| Buletin hujan bulanan dan prakiraan | bmkg.go.id → Iklim → Buletin Informasi Iklim | PDF, berisi analisis dan prakiraan per bulan |
| Peringatan dini cuaca (CAP) | Portal peringatan dini BMKG | Format terbuka, cocok untuk disambungkan ke hub NADI |
| Prakiraan cuaca per wilayah | API publik prakiraan cuaca BMKG | Per kode wilayah administrasi; cek dokumentasi terbaru sebelum dipakai |

Setelah diunduh, taruh berkasnya di folder ini dan tambahkan baris ke CSV.
