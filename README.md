# Bengkalis Map 3D (Three.js)

Peta interaktif 3D Kabupaten Bengkalis berbasis **Three.js** dan **Next.js**, menampilkan seluruh 11 kecamatan, 155 desa/kelurahan, wilayah sekitar (Malaysia, Kota Dumai, Rokan Hilir, Kab. Siak, Kepulauan Meranti), jalur penyeberangan kapal Roro/Ferry, kendaraan darat 3D, serta jaringan jalan dan bangunan.

## Preview

![Tampilan Overview Peta 3D Bengkalis](public/screenshots/overview-3d.jpg)

![Detail Jalan dan POI saat Zoom In](public/screenshots/street-zoom-3d.jpg)

## Fitur Utama

- **11 Kecamatan & 155 Desa/Kelurahan 3D**: Poligon ekstrusi pastel dari data OpenStreetMap dengan seleksi klik interaktif dan sidebar pencarian.
- **Simulasi Transportasi 3D**: Kapal Ferry/Roro Swarna Putri (rute air A* antar dermaga Air Putih, Sei Selari, Sri Setia Raja, Batam, Malaka, Muar, Dumai, Rupat), SUV GLS 580 di Sungai Pakning, dan motor di Pulau Bengkalis.
- **Level of Detail (LOD) Bertahap**: Jalan arteri di zoom out, jalan utama & label sejajar jalan saat zoom menengah, serta gang, tapak bangunan 2D, dan ikon kategori POI saat zoom dekat.
- **Kontrol Kamera Terkunci (2D Pan & Zoom)**: Rotasi dikunci pada mode standar agar navigasi nyaman, dengan opsi `Tampilan 3D` untuk sudut miring.

## Menjalankan Secara Lokal

```bash
npm install
npm run dev
```

Buka `http://localhost:3000` di browser.
