# Design System - QRIS Quick Access

## 1. Tujuan

Dokumen ini mencatat aturan visual yang digunakan pada prototipe QRIS Quick Access agar tampilan halaman utama, pemindai, dan hasil simulasi tetap konsisten.

Design system ini merupakan sistem visual untuk prototipe pendidikan, bukan panduan identitas visual resmi SeaBank.

## 2. Prinsip Visual

- **Jelas:** tombol utama dan informasi penting mudah dikenali.
- **Konsisten:** warna, tipografi, radius, jarak, dan gaya komponen digunakan secara konsisten.
- **Mobile-first:** konten diprioritaskan untuk layar ponsel.
- **Terbaca:** teks, label, dan status memiliki hierarki yang jelas.
- **Transparan:** keterangan simulasi terlihat agar pengguna tidak mengira prototipe memproses transaksi nyata.

## 3. Warna

Warna berikut dicatat dari kelas warna yang digunakan pada implementasi saat ini.

| Token | Kelas yang Digunakan | Fungsi |
|---|---|---|
| Primary | `sky-700` | Tombol Buka QRIS, tautan kembali, aksen QRIS, dan elemen utama. |
| Primary Hover | `sky-800` | Kondisi hover tombol atau tautan utama. |
| Primary Active | `sky-900` | Kondisi aktif tombol utama. |
| Secondary Action | `orange-700` | Tombol simulasi dan aksen identitas prototipe. |
| Secondary Hover | `orange-800` | Kondisi hover tombol sekunder. |
| Secondary Active | `orange-900` | Kondisi aktif tombol sekunder. |
| Success | `green-700`, `green-800`, `green-100` | Status simulasi berhasil dan ikon centang. |
| Warning | `amber-50`, `amber-200`, `amber-300`, `amber-950` | Pemberitahuan bahwa aplikasi dan transaksi hanya simulasi. |
| Neutral | `gray-*`, `slate-*`, `white` | Teks, latar, border, dan area konten. |
| Error | `red-50`, `red-200`, `red-800` | Pesan validasi PIN simulasi yang tidak sesuai. |

Warna di atas adalah token implementasi berbasis kelas Tailwind CSS. Jangan menyebutnya sebagai warna resmi SeaBank.

## 4. Tipografi

- Font utama: **Geist**, dengan fallback yang didefinisikan pada `assets/styles.css`.
- Judul halaman menggunakan bobot tebal dan ukuran responsif.
- Judul bagian menggunakan ukuran lebih kecil daripada judul halaman.
- Isi dan instruksi menggunakan ukuran teks yang nyaman dibaca.
- Label tambahan dan keterangan simulasi menggunakan ukuran kecil, tetapi tetap terbaca.
- Nominal contoh ditampilkan dengan penekanan visual lebih kuat daripada label pendukung.

## 5. Tata Letak dan Responsivitas

- Kontainer utama menggunakan lebar maksimum `max-w-md`.
- Konten dipusatkan secara horizontal dengan padding responsif.
- Latar halaman menggunakan warna netral.
- Kartu informasi menggunakan latar putih, border netral, dan sudut membulat.
- Jarak antarbagian menggunakan utility spacing Tailwind CSS.
- Area pemindai berbentuk persegi dan dibatasi lebar maksimum agar sesuai dengan layar ponsel.
- Tampilan harus tetap dapat digunakan pada layar yang lebih lebar tanpa mengubah fokus mobile-first.

## 6. Komponen Antarmuka

### Header

- Menampilkan nama QRIS Quick Access.
- Menampilkan keterangan Prototipe Studi Kasus UX.
- Halaman selain halaman utama menyediakan tautan kembali.
- Pada halaman utama terdapat label Mode Simulasi.

### Tombol Utama

- Menggunakan latar `sky-700` untuk tindakan akses QRIS dan navigasi lanjutan.
- Memiliki tinggi minimum 48 piksel pada tombol utama.
- Memiliki status hover, active, dan focus-visible.
- Menggunakan label tindakan yang spesifik.

### Tombol Sekunder

- Menggunakan warna `orange-700` untuk tindakan simulasi utama.
- Memiliki tinggi minimum 48 piksel.
- Label menjelaskan tindakan yang dilakukan.

### Kartu Informasi

- Menggunakan latar putih, border netral, dan radius membulat.
- Menampilkan label Data Contoh (Simulasi).
- Menampilkan nominal Rp25.000 dan merchant Contoh Merchant.
- Pada halaman hasil, kartu menampilkan status Berhasil (Simulasi).

### Pemberitahuan Simulasi

- Menggunakan latar dan border amber.
- Menjelaskan bahwa prototipe bukan aplikasi resmi SeaBank.
- Menjelaskan bahwa pemindaian dan transaksi tidak dilakukan secara nyata.

## 7. Ikon

- Ikon QRIS dan centang dibuat sebagai SVG inline melalui helper pada `includes/layout.php`.
- Ikon dekoratif menggunakan `aria-hidden="true"`.
- Ikon tidak menggantikan label teks pada tombol atau informasi status.

## 8. Aksesibilitas Dasar

- Gunakan elemen HTML semantik seperti header, main, section, form, label, dan button.
- Pastikan input memiliki label dan deskripsi.
- Gunakan indikator fokus `focus-visible`.
- Gunakan teks status selain warna.
- Gunakan area interaksi yang cukup besar untuk layar sentuh.
- Pesan hasil interaksi menggunakan atribut status atau alert yang sesuai.

## 9. File Implementasi Acuan

- `includes/layout.php`: kerangka halaman, header, pemberitahuan, kartu ringkasan, dan ikon.
- `index.php`: halaman masuk dan akses cepat QRIS.
- `qris.php`: halaman simulasi pemindai.
- `result.php`: halaman hasil simulasi.
- `assets/styles.css`: stylesheet dan definisi font.
- `assets/app.js`: validasi input PIN simulasi.

## 10. Aturan Perubahan

Setiap perubahan visual perlu mempertahankan konsistensi ant halaman, keterbacaan, aksesibilitas dasar, dan kejelasan status simulasi. Perubahan tidak boleh menambahkan fitur di luar ruang lingkup PRD tanpa persetujuan.