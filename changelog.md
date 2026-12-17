# Changelog
Seluruh perubahan penting pada proyek QRIS Quick Access versi PRD + UX Skill dicatat dalam file ini.

## 0.7.0 - Deployment PHP Native ke InfinityFree (18 Desember 2026)

### Deployment
- Melakukan deployment implementasi PHP Native ke layanan hosting InfinityFree.
- Website dapat diakses melalui https://qrisquickaccessprduxskill.free.nf/.
- Memastikan halaman utama, halaman simulasi QRIS, dan halaman hasil dapat diakses melalui website online.

### Pengujian Website
- Halaman utama berhasil ditampilkan.
- Tombol Buka QRIS berhasil membuka halaman simulasi QRIS tanpa login atau PIN.
- Halaman simulasi pemindaian berhasil ditampilkan.
- Tombol Simulasikan Pemindaian berhasil dijalankan.
- Informasi merchant contoh dan nominal Rp25.000 berhasil ditampilkan.
- Halaman hasil menampilkan status Berhasil (Simulasi).
- Tombol kembali berhasil mengarahkan pengguna ke halaman awal.

### Catatan
- Seluruh proses QRIS hanya berupa simulasi.
- Tidak ada pembayaran atau transfer sungguhan.
- Prototipe belum terintegrasi dengan SeaBank maupun sistem pembayaran QRIS asli.

## 0.6.0 - Pembersihan Sisa Next.js

- Menghapus source halaman dan komponen Next.js lama beserta konfigurasi TypeScript, Next.js, ESLint, dan dependensi npm yang tidak lagi digunakan.
- Menghapus folder hasil build `.next/`, `node_modules/`, serta aset SVG bawaan template yang tidak dipakai.
- Mempertahankan CSS hasil build Tailwind CSS dan font lokal karena masih digunakan oleh halaman PHP.
- Memperbarui aturan repository dan `.gitignore` agar sesuai dengan implementasi PHP Native.

## 0.5.0 - Konversi Halaman ke PHP

- Mengganti halaman utama menjadi halaman PHP Native: `index.php`, `qris.php`, dan `result.php`.
- Menambahkan `includes/layout.php` untuk kerangka halaman, ikon, serta kartu ringkasan simulasi bersama.
- Menambahkan `assets/app.js` untuk validasi dan umpan balik form PIN simulasi.
- Mempertahankan kelas CSS, stylesheet hasil build, font lokal, teks, dan urutan elemen antarmuka agar tampilan tetap konsisten.
- Pemindaian dan hasil tetap berupa simulasi; tidak mengakses kamera atau memproses transaksi nyata.
- Memeriksa sintaks `index.php`, `qris.php`, `result.php`, dan `includes/layout.php` dengan PHP 8.3; seluruh file lolos pemeriksaan sintaks.

## 0.4.0 - Deployment dan Pembaruan Dokumentasi (11 Desember 2026)

- Deployment versi Next.js dari prototipe QRIS Quick Access berhasil pada URL Vercel https://qris-quick-access-ux-skill.vercel.app/.
- Pengujian fungsional pada website online versi tersebut berhasil dijalankan untuk alur utama prototipe.
- Pemeriksaan responsivitas tampilan mobile pada ukuran 360 × 640 px pernah dilakukan pada versi Next.js.
- Catatan ini merupakan riwayat deployment versi sebelumnya. Deployment aktif versi PHP Native dicatat pada versi 0.7.0.

## 0.3.0 - Penerapan Perbaikan UX Skill

- Menambahkan komponen bersama `PrototypeLayout` (`src/components/PrototypeLayout.tsx`) dan `SimulationSummaryCard` (`src/components/SimulationSummaryCard.tsx`) untuk menjaga konsistensi tata letak mobile-first, identitas `QRIS Quick Access`, penanda prototipe studi kasus UX (bukan aplikasi resmi SeaBank), serta keterangan simulasi antarhalaman.
- Memperbarui halaman masuk (`src/app/page.tsx)): memadatkan jarak vertikal untuk layar ponsel kecil, menonjolkan kartu dan tombol `Buka QRIS` dengan keterangan "Tanpa perlu login", menghapus tombol tanpa fungsi, mengganti `alert()` dengan umpan balik inline `aria-live="polite"`, serta menambahkan label form PIN.
- Memperbarui halaman pemindai (`src/app/qris/page.tsx)): menegaskan bahwa pemindaian bersifat simulasi dengan kamera nonaktif, memperjelas instruksi penggunaan, menambahkan status `aria-live="polite"`, menampilkan kartu data contoh merchant dan nominal, serta menambahkan tombol `Simulasikan Ulang`.
- Memperbarui halaman hasil (`src/app/result/page.tsx)): memperjelas status `Berhasil (Simulasi)`, keterangan simulasi, informasi merchant dan nominal, serta navigasi kembali.
- Memperbarui stylesheet dan metadata halaman, termasuk gaya `:focus-visible` dan bahasa Indonesia.
- Menjalankan verifikasi `npm run build` dan `npm run lint` pada versi Next.js sebelumnya.
- Keterbatasan pada tahap tersebut: belum dilakukan usability testing formal atau audit aksesibilitas menyeluruh.

## 0.2.0 - Penyalinan Source Code

- Menyalin konfigurasi proyek Next.js, TypeScript, dan Tailwind CSS dari repository PRD Only.
- Menyalin halaman masuk, halaman pemindai QRIS, dan halaman hasil simulasi.
- Menyalin aset SVG publik yang digunakan oleh proyek.
- Mempertahankan alur utama prototipe sebagai dasar penerapan UX Skill.
- Build, deployment, dan pengujian repository ini belum dinyatakan berhasil dan masih perlu dilakukan.

## 0.1.0 - Persiapan Repository

- Membuat repository khusus untuk pendekatan PRD + UX Skill.
- Menambahkan dokumen Product Requirements Document (PRD) pada README.
- Menetapkan ruang lingkup prototipe berdasarkan kebutuhan akses QRIS dari halaman masuk.
- Mencatat batasan bahwa pemindaian dan pembayaran pada prototipe bersifat simulasi.
- Menyiapkan dokumentasi awal sebelum proses implementasi UX Skill dan aplikasi.
