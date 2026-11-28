# Folder Paket Unduhan Proyek (downloads/)

Taruh file build (.apk) atau arsip source code (.zip) proyek kamu di folder ini agar tombol
**Unduh Proyek** di halaman portofolio langsung mengunduh file aslinya.

## Nama File Default yang Dideteksi Otomatis
1. `wms-pln-source.zip`           -> WMS PLN (Warehouse Management System)
2. `asak-ar.apk`                  -> ASAK (Aksara Sasak AR) - Android APK
   `asak-ar-project.zip`          -> ASAK - Source / Unity Project
3. `reservasi-kampus-source.zip`  -> Reservasi Fasilitas Kampus FT-UNRAM
4. `kimiar.apk`                   -> KimiAR - Android APK
   `kimiar-source.zip`            -> KimiAR - Source / Unity Scripts
5. `nongki-mataram-source.zip`    -> Nongki Mataram - Source Code
6. `laptopwise-source.zip`        -> LaptoWise - Source Code

## Pakai Link Eksternal (Google Drive / GitHub Releases)?
Buka `projects-data.js`, lalu isi properti `externalUrl` pada item unduhan yang diinginkan,
misalnya:
```js
externalUrl: 'https://github.com/ridho2830/asak-ar/releases/latest/download/asak-ar.apk'
```

Catatan: File `*-brief.md` sudah tersedia dan bisa langsung diunduh kapan saja sebagai
dokumentasi proyek meskipun file `.apk`/`.zip` belum ditambahkan.
