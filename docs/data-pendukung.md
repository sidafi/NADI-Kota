# Data pendukung konsep

NADI Kota adalah **ide**, jadi dokumen ini berfungsi sebagai **bukti bahwa masalahnya nyata dan relevan**, bukan bukti bahwa solusinya sudah terbukti. Simulasi memakai parameter asumsi (lihat README bagian 8).

## A. Pengukuran dari citra satelit (milik tim)

Diukur manual dengan alat ukur jarak Google Maps. Hasilnya kasar, bukan survei lapangan.

| Gambar | Isi |
|---|---|
| ![](img/cikeruh-lebar-23m.jpg) | Lebar Sungai Ci Keruh di titik pertama: **± 23,5 m** |
| ![](img/cikeruh-lebar-27m.jpg) | Lebar di titik kedua: **± 26,7 m**, dengan permukiman rapat di tepi sungai |
| ![](img/cikeruh-panorama.jpg) | Pandangan lebih luas: alur Ci Keruh sepanjang kawasan, sawah di sisi barat, permukiman di tepi |

Dari kedua pengukuran, simulasi memakai lebar sungai **± 24 m**. Gambar peta OpenStreetMap kawasan: ![](img/peta-osm-tegalluar.png)

> Citra © Google / Airbus, data peta © 2026. Dipakai sebagai referensi pengukuran. Untuk publikasi luas, pertimbangkan mengganti dengan tangkapan dari OpenStreetMap atau foto lapangan sendiri.

## B. Bukti kejadian banjir di Tegalluar dan sekitarnya (berita)

Ringkasan dengan kata-kata sendiri. Tanggal dan angka mengikuti sumbernya, silakan dicek ulang sebelum dikutip di makalah.

| Tanggal | Ringkasan | Sumber |
|---|---|---|
| 25 Nov 2021 | Hujan intensitas tinggi membuat Sungai Cikeruh meluap, menggenangi antara lain Desa Bojongsoang dan Tegalluar | [AHA Centre](https://adinet.ahacentre.org/report/indonesia-flooding-in-bandung-regency-west-java-20211125) |
| 23 Okt 2022 | Banjir di Jalan Raya Sapan, Desa Tegalluar, membuat lalu lintas macet | [detikJabar](https://www.detik.com/jabar/berita/d-6364055/banjir-terjang-wilayah-sapan-bandung-arus-lalu-lintas-macet) |
| 16 Jan 2024 | Bantuan pangan untuk 4.906 KK terdampak di tiga desa Bojongsoang, termasuk 2.600 KK di Tegalluar | [Media Indonesia / MetroTV](https://metrotvnews.com/read/kELCxR2W-4-906-kk-di-kabupaten-bandung-terdampak-banjir) |
| 24 Okt 2025 | Banjir di Dayeuhkolot, Baleendah, Bojongsoang; tinggi air 30 sampai 100 cm | [detikJabar](https://www.detik.com/jabar/berita/d-8177060/tiga-kecamatan-di-bandung-terendam-banjir) |
| 3 Nov 2025 | Jalan Sapan dan Jalan Bojongsoang terendam | [detikJabar](https://www.detik.com/jabar/berita/d-8191088/terendam-banjir-hindari-jalan-sapan-dan-bojongsoang-bandung-hari-ini) |
| 4 Des 2025 | Normalisasi (pengerukan) Sungai Ciputat dimulai di Tegalluar | [detikJabar](https://www.detik.com/jabar/berita/d-8243486/sungai-ciputat-dikeruk-asa-baru-untuk-tegalluar-bebas-banjir) |

Pola yang bisa dipakai sebagai argumen: banjir berulang tiap musim hujan, mengenai jalan utama dan permukiman, dan penanganan yang ada bersifat struktural (pengerukan, kolam).

## C. Konteks kebijakan: kolam retensi di Tegalluar

| Informasi | Sumber |
|---|---|
| Pemkab Bandung merencanakan Danau Retensi Tegalluar 1 (luas awal 1,5 ha) bersama normalisasi sungai | [RRI, 2 Jun 2026](https://rri.co.id/bandung/regional/2463194/solusi-banjir-bupati-bandung-normalisasi-sungai-dan-pembuatan-danau-retensi) |
| Lahan sekitar 16 ha disiapkan untuk danau retensi, 11 ha di antaranya hibah di Tegalluar | [ANTARA](https://megapolitan.antaranews.com/berita/534245/pemkab-bandung-siapkan-lahan-16-hektare-untuk-bangun-danau-retensi-pengendali-banjir) |
| Rencana anggaran sekitar Rp220 miliar dari Kementerian PU untuk penanganan banjir termasuk kolam retensi Tegalluar | [Koran Jakarta, 1 Mei 2026](https://koran-jakarta.com/2026-05-01/pemkab-bandung-dan-kementerian-pu-anggarkan-rp220-miliar-untuk-atasi-banjir/amp) |
| Kata Bupati, BBWS Citarum baru mampu menata sekitar 300 m di kiri dan kanan Sungai Cikeruh dan Citarik | [RRI, 2 Agu 2026](https://rri.co.id/bandung/regional/2619735/penanganan-banjir-bojongsoang-lewat-kolaborasi-pemda-dengan-dpr-ri) |
| Kolam Retensi Andir (160.000 m³) dan polder di Bandung Selatan sebagai contoh yang sudah dibangun | [Bisnis.com, 2022](https://ekonomi.bisnis.com/read/20220117/45/1489979/tanggulangi-banjir-di-bandung-selatan-ini-yang-dikerjakan-kementerian-pupr) |

**Celah yang diisi NADI:** kolam dan normalisasi adalah infrastruktur fisik. Belum ada sistem yang memantau saluran kecil secara real time, mendeteksi sumbatan lebih awal, dan mengatur kapan kolam dikosongkan atau pintu dibuka. NADI melengkapi infrastruktur itu, tidak menggantikannya. (Klaim "belum ada" perlu dicek lebih lanjut sebelum ditulis di makalah.)

## D. Data yang masih disarankan dicari

| Data | Gunanya | Sumber |
|---|---|---|
| Curah hujan harian/jam-jaman stasiun terdekat, dan kejadian hujan ekstrem | Dasar angka "hujan biasa" dan "hujan deras" di simulasi | BMKG (data online, stasiun klimatologi Jawa Barat) |
| Riwayat kejadian banjir per kecamatan (tanggal, tinggi, KK terdampak) | Bukti frekuensi dan dampak | BPBD Kabupaten Bandung, portal data kebencanaan BNPB |
| Peta rawan banjir dan penanganan DAS | Dasar pemilihan lokasi | BBWS Citarum |
| Jumlah penduduk dan luas desa | Skala dampak | BPS Kabupaten Bandung (Kecamatan Bojongsoang dalam angka) |
| Jurnal tentang deteksi sumbatan, sensor level air, LoRa untuk banjir | Landasan teori dan perbandingan | Google Scholar, Garuda, IEEE Xplore |
| Foto dan video kondisi saluran atau sampah di lokasi | Bukti visual | Survei sendiri; media sosial hanya sebagai pelengkap |

Catatan tentang media sosial: unggahan warga berguna sebagai ilustrasi dan "suara lapangan", tetapi tidak bisa diverifikasi dan sering tanpa tanggal atau lokasi jelas. Pakai sebagai pelengkap berita atau data BPBD, bukan sebagai sumber utama.
