# PT. ADI DHARMA ABADI — Company Profile Website (2026 Revamp)

Situs profil perusahaan resmi **PT. Adi Dharma Abadi** berbasis HTML5, Vanilla CSS, dan Vanilla JavaScript yang siap diunggah langsung ke cPanel maupun di-deploy ke GitHub Pages tanpa proses build tambahan.

## Cakupan Materi (Sesuai Company Profile 2026)
- **Identitas & Logo Resmi**: Markah geometris `ADA` (SVG vektor) dan lambang perisai `PT. ADI DHARMA ABADI`.
- **Profil & Sejarah**: Berdiri di Bogor berdasarkan Akta Notaris Muhammad Hanafi, S.H., Nomor 44 tanggal 18 Juni 2010 (mulai komersial Januari 2011).
- **Pimpinan Perusahaan (Direksi & Komisaris)**: Megawati, SH (Komisaris Utama), Eddy Effendy Lubis, SH (Komisaris), dan Edy Budi Rahardjo (Direktur), beserta bagan Struktur Organisasi lengkap.
- **Legalitas & 19 Sertifikat Resmi**: 14 dokumen izin operasional (NIB OSS RBA, SIO Satpam Polri 2024, PKP, NPWP, ABUJAPI, APKLINDO, KADIN, BPJS, WLKP, P2K3), 5 sertifikat ISO (9001, 14001, 45001, 37001, 27001), 6 sertifikat kompetensi BNSP, dan 3 ijazah Polri (Gada Pratama, Madya, Utama).
- **Layanan, SOP & Sistem Digital**: SOP Satuan Pengamanan, Cleaning Service, Sopir/Driver, Pranata Jamuan/Pramusaji, alur penanganan masalah, Rapat Tinjauan Manajemen (RTM), serta sistem aplikasi **SATUAN KOMANDO / ADA GROUP** (Absensi GPS, Geofencing, Selfie & E-Patrol Incident Report).
- **Portofolio 2016–2025**: Direktori interaktif 50 kontrak pekerjaan beserta dokumentasi 16 gedung instansi klien.

## Struktur Folder
```
assets/
  css/
    base.css
    components.css
    pages.css
  js/
    main.js
    validate.js
  images/
    brand/
    leadership/
    hero/
    digital/
    certificates/
    team/
    clients/
  docs/
    Company-Profile-PT-Adi-Dharma-Abadi-2026.pdf
index.html
tentang-kami.html
layanan.html
sektor.html
galeri.html
karier.html
kontak.html
kebijakan-privasi.html
syarat-ketentuan.html
mailer.php
.htaccess
```

## Deploy ke cPanel
1. Unggah seluruh isi repositori ke `public_html/`.
2. Sesuaikan kredensial SMTP domain pada `mailer.php` (opsional; formulir sudah memiliki fallback otomatis ke email resmi `adidharmaabadipt@gmail.com`).
3. Aktifkan blok Force HTTPS pada `.htaccess` setelah AutoSSL aktif.
