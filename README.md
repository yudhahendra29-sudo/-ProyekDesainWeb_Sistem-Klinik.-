# SIM Klinik (Sistem Informasi Manajemen Klinik)

**SIM Klinik** adalah aplikasi web *frontend* untuk pengelolaan layanan klinik yang terinspirasi dari bahasa desain **Halodoc** (palet biru-putih, sudut membulat `rounded-4` & `rounded-pill`, tata letak berbasis kartu yang bersih, dan responsif). Proyek ini dibuat sebagai tugas kuliah untuk mempermudah pengelolaan data pasien, dokter, stok obat, rekam medis, hingga laporan klinik.

---

## 👥 Tim Penyusun

* **Yudha Hendra Pratama** (25670013)
* **Faris Zaqi Fadilah** (25670026)
* **Universitas PGRI Semarang (UPGRIS) — 2026**

---

## ✨ Fitur Utama

* **Beranda (`index.html`)**
  * *Hero Banner* dengan tombol aksi cepat.
  * *Carousel / Image Slider* (full-width) untuk menampilkan banner informasi & promo klinik.
  * Kartu **Layanan Utama** sebagai navigasi cepat ke seluruh modul.
  * Bagian **Tim Dokter**, **Informasi Klinik** (jam operasional, lokasi, kontak), dan *footer* multi-kolom.
* **Data Master (`pasien.html`)**
  * Kartu ringkasan statistik (*KPI*) untuk Total Pasien, Dokter Aktif, dan Total Obat.
  * Navigasi berbasis **Tab (`nav-pills`)** untuk berpindah antar tabel **Data Pasien**, **Data Dokter**, dan **Data Obat**.
  * Fitur pencarian nama pasien secara *real-time* dan hapus data pasien.
* **Pendaftaran Pasien (`pendaftaran.html`)**
  * Formulir tambah pasien baru dengan validasi bawaan Bootstrap 5.
  * Otomatis menyimpan data ke browser menggunakan `localStorage` dan langsung tampil di halaman Data Master.
* **Transaksi & Rekam Medis (`rekam-medis.html`)**
  * Tabel rekam medis pasien beserta rincian resep obat.
  * Tabel data pembayaran dilengkapi fitur **filter metode pembayaran**.
* **Laporan (`laporan.html`)**
  * Ringkasan total pasien (terhubung otomatis dengan data di `localStorage`), pendapatan, dan ketersediaan stok obat.

---

## 🛠️ Teknologi yang Digunakan

* **HTML5** — Struktur halaman web.
* **Bootstrap 5.3.9** (Lokal) — Desain responsif, sistem *grid*, *carousel*, *tab*, *badge*, dan validasi form.
* **CSS3** (`css/style.css`) — Penyesuaian warna tema biru-putih dan efek visual bergaya Halodoc.
* **Vanilla JavaScript** (`js/app.js`) — Logika CRUD pasien, pencarian, filter pembayaran, dan manajemen `localStorage`.

---

## 📂 Struktur Folder

```text
Revisi Proyek/
├── bootstrap-5.3.9-dist/   # Library Bootstrap 5 (CSS & JS lokal)
├── css/
│   └── style.css           # Styling kustom tema SIM Klinik
├── image/
│   ├── Cahya1.jpeg         # Aset gambar banner/carousel
│   ├── Cahya2.jpeg         # Aset gambar banner/carousel
│   └── Cahya3.jpeg         # Aset gambar tim dokter/banner
├── js/
│   └── app.js              # Logika JavaScript & localStorage
├── index.html              # Halaman Beranda
├── pasien.html             # Halaman Data Master (Pasien, Dokter, Obat)
├── pendaftaran.html        # Halaman Formulir Pendaftaran Pasien Baru
├── rekam-medis.html        # Halaman Transaksi (Rekam Medis & Pembayaran)
└── laporan.html            # Halaman Laporan & Ringkasan Klinik
```

---

## 🚀 Cara Menjalankan Proyek

Proyek ini tidak memerlukan server *backend* (seperti XAMPP/MySQL):

1. Ekstrak folder **`Revisi Proyek`**.
2. Buka folder tersebut menggunakan **VS Code** (disarankan menggunakan ekstensi **Live Server**), lalu klik kanan `index.html` → **Open with Live Server**.
3. Atau langsung klik dua kali file **`index.html`** untuk membukanya di browser (Google Chrome / Microsoft Edge).

---

## 💾 Catatan Penyimpanan Data (`localStorage`)

* Data **Pasien** yang ditambah atau dihapus tidak hilang saat halaman di-*refresh* karena disimpan sementara di memori browser menggunakan **`localStorage`** (bukan database server seperti MySQL/MariaDB).
* Untuk melihat data tersimpan: tekan **`F12`** di browser → pilih tab **Application** → **Local Storage** → kunci **`dataPasien`**.
* Jika aplikasi dibuka di perangkat lain atau *cache* browser dibersihkan, data akan otomatis kembali ke data awal bawaan.