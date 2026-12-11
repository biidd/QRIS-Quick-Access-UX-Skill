---
name: ux-design
description: Panduan UX untuk merancang, mengevaluasi, dan mengimplementasikan prototipe QRIS Quick Access berdasarkan PRD.
---

# UX Design Skill: QRIS Quick Access

## 1. Tujuan

Gunakan panduan ini untuk memastikan keputusan desain dan implementasi berangkat dari kebutuhan pengguna yang tercantum dalam PRD. Proyek ini merupakan prototipe pendidikan independen, bukan aplikasi resmi SeaBank atau sistem pembayaran QRIS.

## 2. Konteks dan Masalah Utama

Studi kasus UX berfokus pada tidak adanya akses QRIS pada halaman masuk SeaBank yang diamati sebelum pengguna memasukkan PIN atau login. Pengguna perlu masuk terlebih dahulu sebelum menemukan akses QRIS di dalam aplikasi. Usulan desain proyek ini adalah menyediakan tombol **Buka QRIS** pada halaman masuk prototipe agar pengguna dapat langsung menuju antarmuka pemindai.

Penelitian awal melibatkan tiga responden. Perlakukan hasilnya sebagai temuan eksploratif, bukan representasi seluruh pengguna SeaBank.

**Jangan menggeser fokus masalah** menjadi sekadar QRIS sulit ditemukan pada halaman beranda setelah login. Fokus tetap pada akses QRIS dari halaman masuk sebelum login.

## 3. Prinsip UX

1. **Berangkat dari PRD:** setiap elemen dan perubahan harus mendukung kebutuhan yang sudah ditetapkan.
2. **Sederhana:** minimalkan langkah dan elemen yang tidak diperlukan untuk alur utama.
3. **Mudah dikenali:** tombol “Buka QRIS” harus terlihat jelas dan memiliki label yang spesifik.
4. **Umpan balik jelas:** setiap tindakan harus menghasilkan respons antarmuka yang dapat dipahami.
5. **Konsisten:** jaga konsistensi warna, tipografi, jarak, tombol, ikon, dan navigasi.
6. **Mobile-first:** prioritaskan penggunaan pada layar ponsel, lalu pastikan layout responsif pada desktop.
7. **Jujur:** jangan membuat klaim yang tidak didukung oleh implementasi atau hasil penelitian.

## 4. Pengguna dan Kebutuhan

Target umum adalah pengguna aplikasi perbankan digital yang pernah atau ingin menggunakan pembayaran QRIS.

Kebutuhan utama:

- Menemukan akses QRIS pada halaman masuk.
- Membuka antarmuka pemindai tanpa memasukkan PIN atau login pada prototipe.
- Memahami tindakan yang perlu dilakukan.
- Mendapatkan informasi yang jelas setelah simulasi pemindaian.
- Mengetahui bahwa hasil yang ditampilkan hanya simulasi.

Jangan mengarang persona, kebutuhan, kutipan wawancara, atau temuan baru seolah-olah berasal dari responden.

## 5. Alur Pengguna Inti

1. Pengguna membuka QRIS Quick Access.
2. Halaman masuk ditampilkan.
3. Pengguna memilih “Buka QRIS”.
4. Prototipe membuka halaman pemindai tanpa meminta PIN atau login.
5. Pengguna menjalankan simulasi pemindaian.
6. Prototipe menampilkan contoh merchant dan nominal.
7. Pengguna memilih “Lanjutkan”.
8. Prototipe menampilkan hasil simulasi.
9. Pengguna dapat kembali ke halaman masuk.

Jangan menambahkan autentikasi, pembayaran, atau integrasi bank sungguhan karena hal tersebut berada di luar ruang lingkup saat ini.

## 6. Panduan Antarmuka

### Halaman Masuk

- Tampilkan identitas visual prototipe secara konsisten.
- Tempatkan tombol “Buka QRIS” pada posisi yang mudah ditemukan.
- Elemen PIN dapat ditampilkan sebagai konteks visual, tetapi tidak boleh menghalangi akses QRIS pada prototipe.
- Jangan meminta atau menyimpan PIN asli.
- Hindari penggunaan identitas visual yang menyiratkan afiliasi resmi dengan SeaBank.

### Halaman Pemindai

- Jelaskan bahwa area pemindai merupakan simulasi, bukan kamera aktif.
- Sediakan instruksi dan tombol simulasi yang jelas.
- Setelah simulasi, tampilkan contoh informasi merchant dan nominal.

### Halaman Hasil

- Sajikan ringkasan data contoh dengan jelas.
- Beri keterangan yang terlihat bahwa hasil merupakan simulasi.
- Jangan menimbulkan kesan bahwa uang benar-benar telah berpindah.

### Navigasi

- Pastikan pengguna dapat kembali ke halaman masuk.
- Jangan tampilkan tombol atau tautan yang terlihat aktif tetapi tidak memiliki fungsi.
- Berikan indikator interaksi dan fokus yang terlihat.

## 7. Aksesibilitas

- Gunakan kontras teks dan latar yang memadai.
- Gunakan ukuran teks yang nyaman dibaca pada ponsel.
- Gunakan label tombol yang spesifik.
- Jangan mengandalkan warna saja untuk menyampaikan status.
- Pastikan elemen interaktif dapat dijangkau dengan keyboard.
- Sediakan indikator fokus yang terlihat.
- Gunakan heading dan label formulir secara terstruktur.
- Pastikan konten tidak terpotong pada layar kecil.

## 8. Panduan Implementasi

Sebelum mengubah kode:

1. Baca README.md untuk memahami PRD dan batasan produk.
2. Periksa struktur proyek dan teknologi yang digunakan.
3. Identifikasi halaman atau komponen yang terdampak.
4. Pastikan perubahan sesuai kebutuhan dalam PRD.

Saat mengimplementasikan:

- Gunakan kembali komponen yang sudah ada jika sesuai.
- Pertahankan konsistensi desain antarhalaman.
- Hindari dependensi baru jika teknologi yang tersedia sudah mencukupi.
- Pastikan setiap tombol dan tautan memiliki fungsi yang sesuai.
- Jangan gunakan kredensial, data pribadi, atau data rekening nyata.
- Jangan mengaktifkan kamera atau layanan pembayaran sungguhan tanpa perubahan ruang lingkup dan persetujuan yang jelas.

Setelah mengimplementasikan:

- Jalankan build dan pemeriksaan kode yang tersedia.
- Uji alur halaman masuk, akses pemindai, simulasi pemindaian, hasil, dan navigasi kembali.
- Periksa tampilan pada layar ponsel dan desktop.
- Catat perubahan yang benar-benar dilakukan pada changelog.md.
- Jangan menyatakan pengujian berhasil jika belum dijalankan.

## 9. Checklist Evaluasi

- [ ] Tombol “Buka QRIS” terlihat pada halaman masuk.
- [ ] Label tombol menjelaskan tindakan yang dilakukan.
- [ ] Tombol membuka pemindai tanpa meminta PIN atau login.
- [ ] Pengguna memahami bahwa pemindai merupakan simulasi.
- [ ] Simulasi menampilkan contoh merchant dan nominal.
- [ ] Halaman hasil menyatakan bahwa proses hanya simulasi.
- [ ] Pengguna dapat kembali ke halaman masuk.
- [ ] Tidak ada tombol atau tautan yang tidak berfungsi.
- [ ] Antarmuka dapat digunakan pada layar ponsel.
- [ ] Tidak ada klaim bahwa prototipe memproses pembayaran sungguhan.

Checklist ini merupakan pemeriksaan desain dan fungsional dasar, bukan pengganti usability testing formal, audit aksesibilitas, atau pengujian keamanan.

## 10. Batasan dan Larangan

Jangan:

- Mengubah fokus masalah dari halaman masuk ke halaman beranda setelah login.
- Mengarang hasil wawancara, kutipan, metrik, atau hasil pengujian.
- Menganggap tiga responden mewakili seluruh pengguna.
- Menyebut prototipe sebagai aplikasi resmi SeaBank.
- Mengklaim kamera, autentikasi bank, rekening, atau pembayaran sungguhan telah terintegrasi.
- Menampilkan status pembayaran berhasil tanpa penjelasan simulasi.
- Menambahkan fitur di luar PRD tanpa menjelaskan alasan dan meminta persetujuan.

## 11. Format Pelaporan Perubahan

Untuk setiap perubahan UX atau implementasi penting, catat:

- **Perubahan:** apa yang diubah.
- **Alasan UX:** kebutuhan atau masalah yang dituju.
- **Bagian terdampak:** halaman, komponen, atau file.
- **Pemeriksaan:** langkah yang benar-benar dilakukan.
- **Batasan:** hal yang belum didukung atau belum diuji.
