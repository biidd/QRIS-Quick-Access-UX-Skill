# Changelog
Seluruh perubahan penting pada proyek QRIS Quick Access versi PRD + UX Skill dicatat dalam file ini.

## 0.1.0 - Persiapan Repository

- Membuat repository khusus untuk pendekatan PRD + UX Skill.
- Menambahkan dokumen Product Requirements Document (PRD) pada README.
- Menetapkan ruang lingkup prototipe berdasarkan kebutuhan akses QRIS dari halaman masuk.
- Mencatat batasan bahwa pemindaian dan pembayaran pada prototipe bersifat simulasi.
- Menyiapkan dokumentasi awal sebelum proses implementasi UX Skill dan aplikasi.


## 0.2.0 - Penyalinan Source Code

- Menyalin konfigurasi proyek Next.js, TypeScript, dan Tailwind CSS dari repository PRD Only.
- Menyalin halaman masuk, halaman pemindai QRIS, dan halaman hasil simulasi.
- Menyalin aset SVG publik yang digunakan oleh proyek.
- Mempertahankan alur utama prototipe sebagai dasar penerapan UX Skill.
- Build, deployment, dan pengujian repository ini belum dinyatakan berhasil dan masih perlu dilakukan.


## 0.3.0 - Penerapan Perbaikan UX Skill

- Menambahkan komponen bersama `PrototypeLayout` (`src/components/PrototypeLayout.tsx`) dan `SimulationSummaryCard` (`src/components/SimulationSummaryCard.tsx`) untuk menjaga konsistensi tata letak mobile-first, identitas `QRIS Quick Access`, penanda prototipe studi kasus UX (bukan aplikasi resmi SeaBank), serta keterangan simulasi antarhalaman.
- Memperbarui halaman masuk (`src/app/page.tsx`): memadatkan jarak vertikal untuk layar ponsel kecil, menonjolkan kartu dan tombol `Buka QRIS` dengan keterangan `"Tanpa perlu login"`, menghapus tombol tanpa fungsi (`Bantuan`, `Ganti Akun`, `Lupa PIN?`), mengganti `alert()` dengan umpan balik inline `aria-live="polite"`, serta menambahkan `<label htmlFor="pin-input">` yang terstruktur pada konteks form PIN.
- Memperbarui halaman pemindai (`src/app/qris/page.tsx`): menegaskan bahwa pemindaian bersifat simulasi dengan kamera nonaktif, memperjelas instruksi penggunaan, menambahkan status `aria-live="polite"`, menampilkan kartu data contoh merchant dan nominal yang lebih menonjol, memperjelas label tombol menjadi `"Lanjutkan ke Ringkasan Simulasi"`, serta menambahkan tombol `"Simulasikan Ulang"`.
- Memperbarui halaman hasil (`src/app/result/page.tsx`): mengubah judul kartu menjadi `"Ringkasan Simulasi"`, memperjelas status `"Berhasil (Simulasi)"` beserta kotak peringatan simulasi, menyamakan tampilan merchant dan nominal dengan halaman QRIS, serta memperjelas tombol navigasi kembali (`"Pemindai"` dan `"Kembali ke Halaman Masuk"`).
- Memperbarui `src/app/globals.css` dan `src/app/layout.tsx`: menghapus override dark mode bawaan template dan font fallback `Arial`, menambahkan gaya `:focus-visible`, mengatur `lang="id"`, serta memperbarui metadata halaman ke bahasa Indonesia.
- Menjalankan verifikasi `npm run build` (berhasil membuat build produksi statis untuk `/`, `/_not-found`, `/qris`, `/result`; pada lingkungan sandbox tanpa akses jaringan, pengunduhan Google Fonts memerlukan akses jaringan) dan `npm run lint` (berhasil tanpa error).
- Keterbatasan: belum dilakukan deployment, pengujian interaktif langsung pada peramban ponsel fisik `360px`–`390px`, maupun usability testing formal atau audit aksesibilitas menyeluruh.


## 0.4.0 - Deployment dan Pembaruan Dokumentasi (11 Desember 2026)

- Deployment aplikasi prototipe QRIS Quick Access (PRD + UX Skill) berhasil pada URL `https://qris-quick-access-ux-skill.vercel.app/`.
- Pengujian fungsional pada website online berhasil dijalankan untuk seluruh alur utama prototipe.
- Pemeriksaan responsivitas tampilan mobile pada ukuran `360 × 640 px` berhasil dengan ketiga halaman (`/`, `/qris`, `/result`) tampil dengan baik.
- Memperbarui dokumentasi proyek pada `README.md` dan `changelog.md` untuk mencantumkan status selesai dan ter-deploy, URL deployment, hasil pengujian lokal dan online, serta keterbatasan yang masih ada (belum menggunakan kamera sungguhan, belum terintegrasi dengan SeaBank, tidak memproses pembayaran nyata, serta pengujian *screen reader* dan usability formal belum dilakukan).

- - Menghapus source halaman dan komponen Next.js lama beserta konfigurasi TypeScript, Next.js, ESLint, dan dependensi npm yang tidak lagi digunakan.
- Menghapus folder hasil build `.next/`, `node_modules/`, serta aset SVG bawaan template yang tidak dipakai.
- Mempertahankan CSS hasil build Tailwind CSS dan font lokal karena masih digunakan oleh halaman PHP.
- Memperbarui aturan repository dan `.gitignore` agar sesuai dengan implementasi PHP native.

## 0.5.0 - Konversi Halaman ke PHP

- Mengganti halaman utama yang dijalankan lokal menjadi halaman PHP native: `index.php`, `qris.php`, dan `result.php`.
- Menambahkan `includes/layout.php` untuk kerangka halaman, ikon, serta kartu ringkasan simulasi bersama.
- Menambahkan `assets/app.js` untuk validasi dan umpan balik form PIN simulasi.
- Mempertahankan kelas CSS, stylesheet hasil build, font lokal, teks, dan urutan elemen antarmuka agar tampilan tetap konsisten.
- Pemindaian dan hasil tetap berupa simulasi; tidak mengakses kamera atau memproses transaksi nyata.
- Memeriksa sintaks `index.php`, `qris.php`, `result.php`, dan `includes/layout.php` dengan PHP 8.3; seluruh file lolos pemeriksaan sintaks.


## 0.6.0 - Pembersihan Sisa Next.js


## 0.7.0

### Deployment PHP Native ke InfinityFree
- Berhasil melakukan deployment proyek PRD + UX Skill menggunakan PHP Native.
- Menggunakan InfinityFree sebagai layanan hosting.
- Website dapat diakses melalui:
  https://qrisquickaccessprduxskill.free.nf/

### Pengujian Website
- Pengujian halaman utama berhasil.
- Pengujian tombol Buka QRIS berhasil.
- Pengujian halaman simulasi QRIS berhasil.
- Pengujian tombol Simulasikan Pemindaian berhasil.
- Informasi merchant dan nominal simulasi berhasil ditampilkan.
- Halaman hasil menampilkan status Berhasil (Simulasi).
- Tombol kembali ke halaman utama berfungsi dengan baik.

### Catatan
- Seluruh proses QRIS hanya berupa simulasi.
- Tidak terdapat transaksi pembayaran sungguhan.
- Integrasi dengan layanan SeaBank maupun QRIS asli belum tersedia.
