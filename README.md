# NADI Kota

**Nalar Adaptif Drainase Interaktif**: satu "otak" yang membaca sensor di saluran, mendeteksi sumbatan drainase lebih awal, lalu menggerakkan petugas, pintu air, kolam retensi, dan pompa **sebelum jalan banjir**.

Konsep untuk **IARC XII Vortex Competition 2026 (ITS)**, tema #1 *AI & Digital Technology (Smart City)*, kategori Idea Challenge. Lokasi contoh: **Tegalluar, Bojongsoang, Kabupaten Bandung**.

![Simulasi 3D NADI Kota](docs/img/sim-deras-5.jpg)

> **Catatan jujur.** Peta (jalan, bangunan, sungai) berasal dari OpenStreetMap. Saluran, sensor, kolam, lapangan, dan semua angka simulasi adalah **asumsi / tambahan konsep**, bukan data lapangan. Beberapa bangunan digeser sedikit agar tidak mepet jalan. Hasil simulasi menunjukkan *cara kerja konsep*, bukan prediksi banjir yang sudah tervalidasi.

---

## Daftar isi

1. [Masalah dan ide](#1-masalah-dan-ide)
2. [Arsitektur sistem](#2-arsitektur-sistem)
3. [Arsitektur hardware prototipe](#3-arsitektur-hardware-prototipe)
4. [Flowchart keputusan](#4-flowchart-keputusan)
5. [Simulasi 3D: cara pakai](#5-simulasi-3d-cara-pakai)
6. [Skenario A: hujan biasa (langkah demi langkah)](#6-skenario-a-hujan-biasa)
7. [Skenario B: hujan deras (langkah demi langkah)](#7-skenario-b-hujan-deras)
8. [Hasil dan batasannya](#8-hasil-dan-batasannya)
9. [Isi repositori](#9-isi-repositori)
10. [Menjalankan dan membangun ulang](#10-menjalankan-dan-membangun-ulang)
11. [Sumber data dan kredit](#11-sumber-data-dan-kredit)
12. [Data pendukung](#12-data-pendukung)

---

## 1. Masalah dan ide

Banjir genangan di jalan sering bukan karena hujannya saja, tetapi karena **saluran tersumbat sampah** yang tidak terpantau. Sistem alarm banjir yang ada biasanya memakai batas tinggi air tetap, jadi baru berbunyi ketika air sudah naik. Pembersihan pun dilakukan setelah banjir, bukan sebelumnya.

**Ide NADI Kota** menggabungkan dua hal yang biasanya terpisah, *alarm banjir* dan *deteksi sumbatan drainase*, dengan satu logika:

> Untuk hujan yang sama, air di titik tertentu **seharusnya** setinggi X. Kalau sensor membaca lebih tinggi dari prediksi, selisihnya dibaca sebagai **sumbatan**, dan tindakan dimulai sebelum air meluap.

Alurnya selalu tiga langkah: **Indra** (sensor) → **Otak** (analisis) → **Tindakan** (aktuator).

| Langkah | Tugasnya | Contoh di Tegalluar |
|---|---|---|
| **Indra** | Mengukur tinggi air tiap menit | 4 sensor ultrasonik S1–S4, plus prakiraan hujan |
| **Otak** | Membandingkan prediksi dan kenyataan, menduga sumbatan, memutuskan | Dugaan sumbatan naik sampai melewati ambang 30% |
| **Tindakan** | Menggerakkan perangkat dan petugas | Perintah kerja, papan jalan, pintu bypass, pintu kolam, pompa |

Yang membedakannya dari alarm biasa: sistem **mengeluarkan tindakan nyata (aktuator)**, bukan hanya membunyikan alarm, dan **mendeteksi penyebabnya (sumbatan)**, bukan hanya akibatnya (air tinggi).

---

## 2. Arsitektur sistem

Lima lapisan dari kiri ke kanan, dengan **loop tertutup**: sensor terus membaca efek dari tindakan yang baru dilakukan.

```mermaid
flowchart LR
  subgraph I["1 · INDRA: sensor"]
    S1["S1 hulu"]:::sens
    S2["S2 gorong-gorong"]:::sens
    S3["S3 saluran penghubung"]:::sens
    S4["S4 badan jalan"]:::sens
    R["Prakiraan hujan"]:::sens
  end
  subgraph N["2 · SARAF: jaringan"]
    L["Node ESP32 + LoRa"]
    G["Gateway LoRaWAN"]
  end
  subgraph O["3 · OTAK: analisis"]
    M["MQTT broker"]:::brain
    P["Prediksi vs kenyataan<br/>(model hidrolik)"]:::brain
    D["Deteksi sumbatan<br/>+ keputusan"]:::brain
  end
  subgraph A["4 · TINDAKAN: aktuator"]
    K["Perintah kerja ke petugas<br/>(WhatsApp)"]:::act
    B["Pintu bypass G1<br/>-> lapangan"]:::act
    C["Pintu intake G2<br/>-> kolam retensi"]:::act
    U["Pompa kolam<br/>-> sungai"]:::act
    J["Papan jalan"]:::act
  end
  W["5 · WARGA: jalan tetap aman"]
  S1 & S2 & S3 & S4 --> L
  L -- LoRa --> G -- MQTT --> M --> P --> D
  R --> P
  D -- perintah --> K & B & C & U & J
  K & B & C & U & J --> W
  W -. "loop tertutup: sensor membaca efek tindakan" .-> S2
  classDef sens fill:#d6e6fa,stroke:#1f6fd1
  classDef brain fill:#e5dcf5,stroke:#7a4fc7
  classDef act fill:#fbe3cc,stroke:#e07a1f
```

Warna: **biru** = sensor, **ungu** = pengolahan, **oranye** = aktuator.

Kenapa jaringan LoRa/LoRaWAN? Saluran drainase tersebar, sering tanpa listrik dan tanpa sinyal seluler yang andal. LoRa hemat daya dan jangkauannya jauh, cocok untuk node bertenaga surya.

---

## 3. Arsitektur hardware prototipe

Gambar teknik potongan samping: air mengalir dari saluran melewati sensor, gorong-gorong di bawah jalan, lalu bercabang ke **lapangan bypass** (lewat pintu G1) dan **kolam retensi** (lewat pipa intake dan pintu G2). Setelah hujan reda, **pompa** mengembalikan air kolam ke sungai.

![Gambar teknik prototipe hardware](docs/img/hardware-potongan-samping.png)

| Komponen | Fungsi | Contoh yang cocok untuk prototipe |
|---|---|---|
| Sensor ultrasonik tahan air (S1–S4) | Mengukur jarak ke muka air, jadi tinggi air | A02YYUW atau JSN-SR04T |
| Node ESP32 + modul LoRa | Membaca sensor, mengirim data | ESP32 + SX1276 / RFM95 |
| Gateway LoRaWAN | Meneruskan data ke jaringan lokal | Gateway LoRaWAN 1 kanal atau 8 kanal |
| Hub tepi | Broker MQTT, logika Node-RED, digital twin | Raspberry Pi: Mosquitto + Node-RED |
| Pintu bypass G1 dan pintu intake G2 | Mengalihkan air | Servo atau aktuator linear dengan driver |
| Pompa celup 12 V | Mengosongkan kolam ke sungai | Pompa celup + relay atau MOSFET |
| Float switch | Cadangan: menyalakan pompa tanpa hub | Float switch tahan air |
| Panel surya + MPPT + baterai 12 V | Daya mandiri | Panel kecil + charge controller |
| Papan jalan elektronik | Peringatan ke pengendara | Lampu LED / papan matriks |

Isi kabinet kontrol (dipasang di atas tiang supaya aman dari genangan):

![Isi kabinet kontrol](docs/img/hardware-kabinet-kontrol.png)

**Diagram blok perangkat:**

```mermaid
flowchart LR
  A["Sensor<br/>4x ultrasonik + float switch"]:::sens --> B["Node<br/>ESP32 + LoRa"] --> C["Gateway<br/>LoRaWAN"] --> D["Hub tepi<br/>Mosquitto + Node-RED<br/>+ digital twin"]:::brain --> E["Driver<br/>relay / MOSFET / servo"]:::act --> F["Aktuator<br/>pompa 12 V<br/>pintu G1 + G2"]:::act
  P["Daya mandiri<br/>panel surya -> MPPT -> baterai 12 V"] -.-> B
  P -.-> E
  classDef sens fill:#d6e6fa,stroke:#1f6fd1
  classDef brain fill:#e5dcf5,stroke:#7a4fc7
  classDef act fill:#fbe3cc,stroke:#e07a1f
```

> Merek dan tipe komponen di atas adalah **usulan untuk prototipe**, belum diuji. Posisi dan ukuran pada gambar tidak berskala.

---

## 4. Flowchart keputusan

```mermaid
flowchart TD
  A(["Mulai: sensor S1-S4 membaca tinggi air tiap menit"]):::sens --> B["Prakiraan hujan masuk"]:::sens
  B --> C{"Hujan deras<br/>diprakirakan?"}:::brain
  C -- ya --> C1["Pompa mengosongkan kolam<br/>(siapkan ruang tampung)"]:::act
  C -- tidak --> D
  C1 --> D["Bandingkan air terukur<br/>dengan prediksi tanpa sumbatan"]:::brain
  D --> E{"Dugaan sumbatan<br/>>= 30%?"}:::brain
  E -- tidak --> A
  E -- ya --> F["Buat perintah kerja<br/>+ papan jalan: hati-hati"]:::act
  F --> G["Truk petugas berangkat ke S2 lalu S3<br/>(tiba ± 25 menit, bersih ± 12 menit)"]:::act
  G --> H{"Air di S1 / hulu<br/>> 55% pipa?"}:::brain
  H -- ya --> I["Buka pintu G2: air ke kolam retensi"]:::act
  H -- tidak --> J
  I --> J{"Air di saluran hilir<br/>> 80% pipa?"}:::brain
  J -- ya --> K["Buka pintu G1: air ke lapangan bypass"]:::act
  J -- tidak --> L
  K --> L["Sumbatan terangkat, air turun"]:::sens
  L --> M{"Hujan reda dan<br/>kolam berisi?"}:::brain
  M -- ya --> N["Pompa buang air kolam ke Ci Keruh"]:::act
  M -- tidak --> A
  N --> O(["Selesai: jalan aman, sistem siap lagi"]):::sens
  classDef sens fill:#d6e6fa,stroke:#1f6fd1
  classDef brain fill:#e5dcf5,stroke:#7a4fc7
  classDef act fill:#fbe3cc,stroke:#e07a1f
```

Angka ambang (30%, 55%, 80%) dan waktu petugas (± 25 dan ± 12 menit) adalah **parameter simulasi** yang bisa diubah, bukan hasil survei.

Sumber diagram: [`docs/diagram/arsitektur.mmd`](docs/diagram/arsitektur.mmd), [`docs/diagram/flowchart.mmd`](docs/diagram/flowchart.mmd), dan gambar hardware dalam format SVG di [`docs/diagram/`](docs/diagram/).

---

## 5. Simulasi 3D: cara pakai

**Buka:** [`simulasi/index.html`](simulasi/index.html) di browser (Chrome atau Edge terbaru), atau lewat GitHub Pages bila diaktifkan (lihat [bagian 10](#10-menjalankan-dan-membangun-ulang)). Perlu koneksi internet karena memuat Three.js dari CDN. Tidak perlu instalasi.

### Layar awal

![Layar awal](docs/img/sim-intro.jpg)

Pilih salah satu:

| Tombol | Fungsi |
|---|---|
| **Putar: hujan biasa** | Film pendek 6 bab: sampah menyumbat sebagian, petugas membersihkan |
| **Putar: hujan deras** | Film pendek 9 bab: kolam dikosongkan, sumbatan berat, bypass dan kolam bekerja |
| **Jelajah bebas** | Keliling peta sendiri dengan kamera bebas |

### Saat film berjalan

Kamera berpindah sendiri antar bab. Yang tampil di layar:

| Bagian | Isinya |
|---|---|
| **Panel Misi** (kiri atas) | 5 misi yang tercentang otomatis: pantau sensor, deteksi sumbatan lebih awal, kirim petugas, alihkan air (bila perlu), jaga jalan tetap aman |
| **Bar waktu** (atas) | Menit simulasi (dari 240), curah hujan (mm/jam), genangan jalan (cm). Tombol **Jeda**, **Bab berikutnya**, **Keluar** |
| **Kartu penjelasan** (bawah) | Penanda tahap (Indra / Otak / Tindakan), judul dan penjelasan bab. Di bab analisis ada tiga bar: prediksi tanpa sumbatan, terukur di sensor, dugaan sumbatan |
| **Label di peta** | Status sensor S1–S4 (hijau, kuning, oranye, merah), pintu, pompa, dan isi kolam/lapangan. Sensor dan LED berkedip |
| **Efek cuaca** | Hujan, riak di permukaan air, tampilan miniatur (tilt-shift) |

Di akhir film ada pilihan **Ulang**, **Jelajah bebas**, atau mode lain.

Screenshot di README diambil di **awal tiap bab**, jadi sebagian status (misalnya pintu) baru berubah beberapa detik setelahnya.

### Jelajah bebas

Seret untuk memutar, gulir untuk zoom, seret dengan klik kanan (atau dua jari) untuk menggeser. Ikon panah **U** di pojok kanan atas menunjuk arah utara.

> Warna sensor: **hijau** aman, **kuning** waspada, **oranye** tinggi, **merah** meluap.

---

## 6. Skenario A: hujan biasa

Hujan sedang, tetapi **sampah sudah menumpuk sebagian di S2**. Tanpa sistem, air perlahan naik dan jalan tergenang tipis. Dengan NADI, sumbatan dibersihkan sebelum meluap. Total 6 bab.

| Bab | Tahap | Apa yang terjadi | Tampilan |
|---|---|---|---|
| 1 | Pembuka | Tegalluar saat cerah. Semua sensor hijau. Kawasan dari data OpenStreetMap | ![](docs/img/sim-biasa-1.jpg) |
| 2 | **Indra** | Empat sensor ultrasonik mengukur tinggi air tiap menit dan mengirim lewat LoRaWAN. Di S2, sampah mulai menumpuk di mulut gorong-gorong | ![](docs/img/sim-biasa-2.jpg) |
| 3 | **Otak** | Untuk hujan yang sama, air di S2 seharusnya lebih rendah. Selisihnya dibaca sebagai sumbatan dan dugaannya naik terus | ![](docs/img/sim-biasa-3.jpg) |
| 4 | **Tindakan** | Perintah kerja dikirim ke WhatsApp petugas. Truk berangkat dari pos, tiba di S2, mengangkat sampah. Papan jalan berubah ke "hati-hati" | ![](docs/img/sim-biasa-4.jpg) |
| 5 | **Tindakan** | Puncak hujan lewat. Saluran sudah bersih, air terbuang normal ke Ci Keruh. Jalan tetap aman | ![](docs/img/sim-biasa-5.jpg) |
| 6 | Hasil | Hujan reda. Pompa membuang air kolam ke Ci Keruh, saluran kembali normal | ![](docs/img/sim-biasa-6.jpg) |

**Intinya:** perawatan *prediktif*. Sumbatan ditemukan dari data, bukan dari laporan warga setelah genangan.

---

## 7. Skenario B: hujan deras

Hujan lebat dan **sumbatan berat di S2 dan S3**. Di sini seluruh perangkat bekerja: kolam disiapkan lebih dulu, petugas berangkat, lalu bypass dan kolam menampung kelebihan air. Total 9 bab.

| Bab | Tahap | Apa yang terjadi | Tampilan |
|---|---|---|---|
| 1 | Pembuka | Tegalluar saat cerah. Kolam retensi (konsep) berisi sekitar 65% | ![](docs/img/sim-deras-1.jpg) |
| 2 | **Otak** | Prakiraan hujan lebat diterima. Pompa menyala dan membuang air kolam ke Ci Keruh agar kolam punya ruang sebelum hujan tiba | ![](docs/img/sim-deras-2.jpg) |
| 3 | **Indra** | Hujan membawa sampah ke S2 dan S3. Sensor mencatat air naik lebih cepat dari biasanya | ![](docs/img/sim-deras-3.jpg) |
| 4 | **Otak** | Air terukur melebihi prediksi untuk hujan yang sama. Otak menduga sumbatan di S2 dan langsung membuat perintah kerja | ![](docs/img/sim-deras-4.jpg) |
| 5 | **Tindakan** | Truk pembersih menuju S2 lalu S3. Papan jalan memberi peringatan ke pengendara | ![](docs/img/sim-deras-5.jpg) |
| 6 | **Tindakan** | Selagi petugas bekerja, air tetap naik. Pintu bypass di dekat S4 terangkat, air mengalir lewat pipa ke lapangan sebagai tampungan sementara | ![](docs/img/sim-deras-6.jpg) |
| 7 | **Tindakan** | Pintu di hulu (dekat S1) ikut terbuka. Air masuk ke kolam yang sudah dikosongkan, volume ke hilir berkurang | ![](docs/img/sim-deras-7.jpg) |
| 8 | **Tindakan** | Puncak hujan. Jalan terlindungi, genangan tertinggi tetap 0 cm | ![](docs/img/sim-deras-8.jpg) |
| 9 | Hasil | Hujan reda. Pompa menyala lagi mengembalikan air kolam ke Ci Keruh, air di lapangan surut perlahan | ![](docs/img/sim-deras-9.jpg) |

**Intinya:** kolam retensi punya fungsi karena **dikosongkan lebih dulu** berdasarkan prakiraan. Tanpa itu, kolam sudah terisi dan tidak bisa menampung air hujan berikutnya.

---

## 8. Hasil dan batasannya

Hasil model pada parameter asumsi (240 menit simulasi):

| | Hujan biasa | Hujan deras |
|---|---|---|
| Genangan jalan maksimum **tanpa NADI** | 4,3 cm | 25,9 cm |
| Genangan jalan maksimum **dengan NADI** | 0 cm | 0 cm |
| Sumbatan terdeteksi sekitar | menit 83 | menit 59 |
| Tanpa NADI, jalan mulai tergenang | – | menit 91 (selisih ± 32 menit dari deteksi) |

Cara membaca: pada hujan deras, NADI mendeteksi sumbatan sekitar **32 menit sebelum** jalan mulai tergenang pada skenario tanpa sistem, cukup waktu bagi petugas dan pintu bekerja.

**Batasan yang perlu disebut saat presentasi:**

- Model hidrolik sederhana (4 simpul saluran, kurva debit pangkat 1,5). Parameter (diameter, debit, ukuran kolam, kecepatan truk) adalah **asumsi**, belum dikalibrasi dengan data lapangan.
- Posisi sensor, lebar sungai (±24 m, diukur kasar dari citra), kolam, dan lapangan adalah **tambahan konsep**.
- Bangunan digeser sedikit agar tidak mepet jalan; ini hanya untuk visual.
- Performa pada perangkat lawas belum diuji. Efek blur dan bayangan cukup berat bagi GPU kecil.

**Langkah berikutnya untuk validasi:** survei lapangan (dimensi saluran, titik rawan), kalibrasi model dengan data hujan dan muka air, uji prototipe satu titik.

---

## 9. Isi repositori

```
NADI-Kota/
├── README.md
├── simulasi/
│   ├── index.html            # simulasi 3D utama (satu file, siap buka)
│   └── src/                  # modul sumber: model hidrolik, UI, lingkungan, mode game
├── simulasi-konsep/
│   └── index.html            # versi awal: simulasi konsep NADI (abstrak, non-peta)
├── docs/
│   ├── img/                  # screenshot simulasi + gambar hardware (PNG)
│   ├── data-bmkg.md          # data hujan BMKG dan perbandingan dengan simulasi
│   ├── data-pendukung.md     # ukuran sungai, berita banjir, kebijakan, daftar data yang perlu dicari
│   ├── diagram/              # arsitektur.mmd, flowchart.mmd, gambar hardware (SVG)
│   └── Spesifikasi_Tegalluar_v2_draf.md
├── data/
│   ├── tegalluar_osm.json    # data OpenStreetMap kawasan Tegalluar
│   └── bmkg/                 # angka acuan hujan BMKG (CSV) + cara unduh data mentah
├── tools/
│   └── ambil_osm_tegalluar.py  # skrip pengambil data OSM (Overpass)
└── video/                    # video penjelasan (gaya reels dan 8-bit) + naskah voice-over
```

Video penjelasan: [`Video_NADI_Kota_Reels.mp4`](video/Video_NADI_Kota_Reels.mp4) (teks bergerak, ± 53 detik), [`Video_NADI_Kota_8bit.mp4`](video/Video_NADI_Kota_8bit.mp4) (gaya 8-bit).

---

## 10. Menjalankan dan membangun ulang

**Cara cepat:** unduh repositori, buka `simulasi/index.html` di browser (perlu internet untuk CDN Three.js).

**Lewat GitHub Pages** (agar tautannya bisa dikirim ke orang): di repositori, buka *Settings → Pages*, pilih *Deploy from a branch*, branch `main`, folder `/ (root)`. Simulasi akan tersedia di `https://sidafi.github.io/NADI-Kota/simulasi/`.

**Server lokal:**

```bash
python3 -m http.server 8000
# buka http://localhost:8000/simulasi/
```

**Membangun ulang `index.html` dari sumber** (opsional, untuk yang mau mengubah parameter): modul di `simulasi/src/` digabung oleh `patch4.py` ke templat `tpl3.html`. Parameter model hidrolik ada di `model4.js` (objek `P`: diameter, debit, volume kolam, ambang buka pintu). Skrip pembangun dibuat di lingkungan kerja penulis dan masih memakai jalur file lokal, jadi sesuaikan jalur sebelum menjalankannya.

Mengambil ulang data OSM: `python3 tools/ambil_osm_tegalluar.py` (butuh akses ke server Overpass).

---

## 11. Sumber data dan kredit

- Peta: © kontributor [OpenStreetMap](https://www.openstreetmap.org/copyright), lisensi ODbL.
- Grafik 3D: [Three.js](https://threejs.org/) r128.
- Konsep dan pengembangan: Daffi, Politeknik Manufaktur Bandung (Polman Bandung).
- Dibuat dengan bantuan Claude (Anthropic) untuk simulasi, diagram, dan dokumentasi.

Lisensi kode dan dokumen: tentukan sesuai kebutuhan (misalnya MIT untuk kode). Data OSM tetap tunduk pada ODbL.

---

## 12. Data pendukung

Karena ini konsep (ide), data berfungsi sebagai **bukti masalah**, bukan bukti solusi. Ringkasnya:

- **Pengukuran Ci Keruh** dari citra satelit: lebar ± 23,5 m dan ± 26,7 m, dipakai ± 24 m di simulasi.

  ![Lebar Ci Keruh](docs/img/cikeruh-lebar-23m.jpg)
  ![Ci Keruh dari atas](docs/img/cikeruh-panorama.jpg)

- **Berita banjir** berulang di Tegalluar dan Bojongsoang (2021 sampai 2025), serta rencana kolam retensi Tegalluar oleh Pemkab Bandung.
- **Data BMKG** (intensitas hujan per jam, peringatan dini, musim hujan) dan perbandingannya dengan angka hujan di simulasi: [`docs/data-bmkg.md`](docs/data-bmkg.md).
- **Daftar data yang masih perlu dicari** (BMKG, BPBD, BBWS, BPS, jurnal).

Detail dan tautan sumber: [`docs/data-pendukung.md`](docs/data-pendukung.md).
