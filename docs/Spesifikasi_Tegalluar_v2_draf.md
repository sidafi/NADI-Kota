# Spesifikasi 3D Tegalluar v2 (draf) — NADI Kota

Status: draf, menunggu data OSM. Label wajib di halaman: "Tata letak dari OSM. Saluran, sensor, sumbatan, aliran = simulasi/asumsi. Komponen NADI = tambahan konsep."

## Mode (2)
| Mode | Dasar | Sumbatan | Genangan tanpa NADI | Dengan NADI |
|---|---|---|---|---|
| Hujan biasa | SCN_02 | 50% di S2 | ~5 cm | 0, perawatan prediktif |
| Hujan deras | SCN_03 | 85% di S2 dan S3 | ~25 cm | dialihkan ke lapangan, kolam dikuras |
Adegan pembuka: kondisi SCN_01 (normal, tanpa sumbatan, semua sensor hijau).

## Layer
1. **OSM (nyata):** jalan, bangunan (tinggi dari building:levels, default 3,5 m rumah / 7 m komersial), air/saluran bila terpetakan.
2. **Asumsi:** saluran tepi jalan (lebar 0,8–1,2 m, dalam 0,8–1,0 m, slope 0,2–0,5%), irigasi penghubung (2–3 m, dalam 1,5–2 m, slope 0,1–0,3%), arah aliran ke satu titik terendah (elevasi kasar DEM ~90 m, bukan survei).
3. **Sensor:** S1 hulu, S2 gorong-gorong kritis, S3 irigasi/backwater, S4 badan jalan. Warna: hijau <50%, kuning 50–80%, oranye >80%, merah meluap.
4. **Tambahan konsep (NADI):** kolam retensi (kaitan: rencana Danau Retensi Tegalluar), lapangan bypass, papan jalan, penilaian kesehatan saluran (HI/RUL), petugas pembersih. Titik ditentukan setelah peta terlihat.

## Alur film (tanpa dashboard; teks narasi di layar; tombol: Hujan biasa / Hujan deras / Ulang)
1. Pembuka: udara atas kawasan, kondisi normal (SCN_01). Label lokasi dan catatan simulasi.
2. Kamera ke sensor S1–S4 bergantian, tiap sensor 1 kalimat penjelasan (Indra).
3. Hujan mulai, air saluran naik; sampah menumpuk di mulut gorong-gorong S2 (kamera fokus ke sana).
4. Otak: residual level terbaca, kesehatan ruas turun, lokasi sumbatan ditandai.
5. Tindakan: petugas dikirim; hujan deras: kolam dikuras sebelum puncak, pintu bypass ke lapangan terbuka, papan jalan berubah.
6. Hasil: perbandingan singkat dengan/tanpa NADI (genangan cm).
7. Penutup: 3 poin kesimpulan (fungsi, alur, hasil) + catatan asumsi.

## Tahapan kerja
T1 peta 3D kawasan saja (data OSM) -> T2 saluran, sensor, kolam -> T3 aliran air dan 2 mode -> T4 kamera sinematik + narasi, dashboard dihapus.

## Yang masih terbuka
- Isi kotak OSM sudah mencakup jalan/bangunan/air atau belum.
- Posisi S1–S4, kolam, lapangan (setelah peta T1).
