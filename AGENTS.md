# Instruksi Agent Proyek QRIS Quick Access

## 1. Tujuan Proyek

Proyek ini adalah prototipe web pendidikan QRIS Quick Access dengan pendekatan PRD + UX Skill. Tujuan utamanya adalah mengeksplorasi usulan akses langsung menuju antarmuka pemindai QRIS dari halaman masuk prototipe.

Proyek ini bukan aplikasi resmi SeaBank, bukan bagian dari sistem SeaBank, dan tidak memproses pembayaran QRIS sungguhan.

## 2. Dokumen Acuan

Sebelum melakukan perubahan, baca dokumen berikut:
- `README.md`: Product Requirements Document (PRD), kebutuhan, ruang lingkup, alur pengguna, dan batasan.
- `.agents/skills/ux-design/SKILL.md`: panduan UX, prinsip desain, aksesibilitas, implementasi, dan evaluasi.
- `changelog.md`: riwayat perubahan proyek.

Jika instruksi atau ide baru bertentangan dengan ruang lingkup PRD, jangan langsung mengimplementasikannya. Jelaskan konflik dan minta konfirmasi terlebih dahulu.

## 3. Masalah UX yang Tidak Boleh Berubah

Fokus utama adalah **tidak adanya akses QRIS pada halaman masuk SeaBank yang diamati sebelum pengguna memasukkan PIN atau login**. Dalam alur yang diamati, pengguna perlu masuk terlebih dahulu sebelum menemukan QRIS di dalam aplikasi.

Usulan solusi pada prototipe adalah tombol **Buka QRIS** yang terlihat pada halaman masuk dan mengarahkan pengguna langsung ke antarmuka pemindai prototipe tanpa login.

Jangan mengubah fokus masalah menjadi sekadar QRIS sulit ditemukan pada halaman beranda setelah login.

## 4. Cara Menggunakan UX Skill

Saat mengerjakan tugas yang berkaitan dengan analisis kebutuhan pengguna, user flow, struktur halaman, desain antarmuka, interaksi, aksesibilitas, evaluasi UX, atau implementasi frontend, ikuti panduan pada `.agents/skills/ux-design/SKILL.md`.

Jangan mengabaikan panduan tersebut ketika mengubah halaman atau komponen yang memengaruhi pengalaman pengguna.

## 5. Aturan Implementasi

1. Periksa struktur repository sebelum membuat atau mengubah file.
2. Gunakan PHP native untuk halaman aplikasi; JavaScript hanya untuk interaksi browser yang dibutuhkan.
3. Buat perubahan sekecil mungkin dan tetap sesuai kebutuhan PRD.
4. Gunakan komponen yang dapat digunakan kembali jika bermanfaat.
5. Pastikan tampilan responsif, terutama pada perangkat seluler.
6. Pastikan tombol, tautan, dan kontrol memiliki fungsi yang nyata.
7. Jangan menghapus atau mengganti fitur yang sudah berjalan tanpa alasan dan persetujuan.
8. Jangan menambahkan dependensi baru jika tidak diperlukan.
9. Jangan menambahkan fitur di luar ruang lingkup tanpa meminta persetujuan pengguna.

## 6. Batasan Keamanan dan Simulasi

- Jangan meminta, menyimpan, atau menggunakan PIN, kata sandi, maupun kredensial perbankan asli.
- Jangan menggunakan data nasabah, rekening, atau transaksi nyata.
- Jangan mengklaim prototipe terhubung dengan SeaBank atau penyedia QRIS.
- Jangan mengklaim kamera perangkat digunakan jika implementasinya hanya simulasi.
- Jangan mengklaim pembayaran berhasil jika tidak ada sistem pembayaran sungguhan.
- Beri keterangan yang jelas bahwa merchant, nominal, pemindaian, dan hasil transaksi adalah data simulasi.
- Jangan menambahkan integrasi bank, autentikasi, kamera, atau pembayaran nyata tanpa perubahan ruang lingkup dan persetujuan eksplisit.

## 7. Kejujuran dalam Dokumentasi dan Pengujian

- Jangan mengarang hasil wawancara, kutipan responden, persona, metrik, atau hasil pengujian.
- Penelitian awal melibatkan tiga responden dan bersifat eksploratif. Jangan menggeneralisasi hasilnya ke seluruh pengguna SeaBank.
- Jangan menyatakan build, deployment, atau pengujian berhasil jika belum benar-benar dijalankan.
- Bedakan pengujian fungsional dasar dari usability testing formal, audit aksesibilitas, dan pengujian keamanan.
- Laporkan keterbatasan implementasi secara terbuka.

## 8. Alur Kerja Setiap Perubahan

Sebelum mengerjakan:
1. Pahami permintaan pengguna.
2. Periksa README.md, UX Skill, dan file terkait.
3. Tentukan kebutuhan PRD yang didukung oleh perubahan.
4. Jika permintaan ambigu atau bertentangan dengan PRD, tanyakan satu klarifikasi yang paling penting.

Saat mengerjakan:
1. Jelaskan secara singkat file atau komponen yang akan diubah jika pengguna meminta panduan bertahap.
2. Implementasikan hanya perubahan yang disetujui.
3. Pertahankan konsistensi desain dan perilaku aplikasi.

Setelah mengerjakan:
1. Jalankan pemeriksaan yang relevan, seperti build atau lint jika tersedia.
2. Periksa alur utama dari halaman masuk hingga hasil simulasi.
3. Periksa tampilan responsif.
4. Perbarui `changelog.md` berdasarkan perubahan yang benar-benar dilakukan.
5. Ringkas perubahan, hasil pemeriksaan, dan keterbatasan yang masih ada.

## 9. Alur Utama yang Harus Tetap Berfungsi

1. Halaman masuk tampil.
2. Tombol Buka QRIS tersedia pada halaman masuk.
3. Tombol Buka QRIS membuka halaman pemindai tanpa PIN atau login.
4. Pengguna dapat menjalankan simulasi pemindaian.
5. Informasi contoh merchant dan nominal ditampilkan.
6. Tombol Lanjutkan membuka halaman hasil simulasi.
7. Halaman hasil menyatakan dengan jelas bahwa proses hanya simulasi.
8. Pengguna dapat kembali ke halaman masuk.

## 10. Gaya Komunikasi

- Gunakan bahasa Indonesia yang jelas dan langsung.
- Berikan panduan langkah demi langkah saat pengguna mengerjakan melalui GitHub atau editor.
- Sebutkan nama file dan lokasi perubahan secara spesifik.
- Hindari istilah teknis tanpa penjelasan singkat.
- Jangan menyatakan suatu langkah sudah selesai sebelum ada hasil yang mengonfirmasinya.
