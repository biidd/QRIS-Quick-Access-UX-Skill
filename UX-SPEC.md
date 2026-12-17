# UX Specification - QRIS Quick Access

## 1. Latar Belakang

Proyek QRIS Quick Access merupakan prototipe untuk studi kasus UX pada aplikasi SeaBank. Fokus masalah yang diteliti adalah tidak adanya akses QRIS yang terlihat pada halaman masuk SeaBank yang diamati sebelum pengguna memasukkan PIN atau login. Dalam alur yang diamati, pengguna perlu masuk terlebih dahulu sebelum mengakses QRIS.

Prototipe mengeksplorasi usulan tombol Buka QRIS pada halaman masuk agar pengguna dapat membuka antarmuka pemindai secara langsung tanpa melewati proses login pada prototipe.

Prototipe ini bukan aplikasi resmi SeaBank dan tidak mewakili pernyataan mengenai kebijakan atau implementasi keamanan SeaBank.

## 2. Tujuan UX

1. Membuat akses QRIS terlihat pada halaman awal prototipe.
2. Mengurangi langkah untuk mencapai antarmuka pemindai dalam skenario prototipe.
3. Membuat label dan tindakan utama mudah dipahami.
4. Memberikan umpan balik yang jelas selama simulasi.
5. Menjelaskan batasan simulasi agar tidak disalahartikan sebagai transaksi sungguhan.

## 3. Pengguna Sasaran

Target umum adalah pengguna aplikasi perbankan digital yang pernah atau ingin menggunakan pembayaran QRIS.

Penelitian awal dalam proyek ini melibatkan tiga responden. Jumlah tersebut digunakan untuk eksplorasi awal dan tidak dapat dianggap mewakili seluruh pengguna SeaBank.

## 4. Masalah dan Kebutuhan Pengguna

### Masalah UX

Akses QRIS tidak terlihat pada halaman masuk SeaBank yang diamati sebelum PIN atau login. Pengguna perlu masuk terlebih dahulu sebelum dapat mengakses QRIS di dalam aplikasi.

### Kebutuhan Pengguna

- Menemukan akses QRIS dari halaman masuk.
- Membuka antarmuka pemindai dengan langkah yang lebih singkat.
- Memahami fungsi tombol Buka QRIS.
- Memahami instruksi simulasi pemindaian.
- Mengetahui bahwa data merchant, nominal, dan hasil hanya contoh.

## 5. Persyaratan UX

| ID | Persyaratan | Prioritas | Indikator |
|---|---|---|---|
| UX-01 | Akses QRIS terlihat pada halaman masuk prototipe. | Must Have | Tombol Buka QRIS tampil pada bagian Akses Cepat QRIS. |
| UX-02 | Tombol QRIS mudah dikenali. | Must Have | Tombol menggunakan label Buka QRIS dan penekanan visual yang jelas. |
| UX-03 | Pengguna dapat membuka pemindai tanpa PIN atau login pada prototipe. | Must Have | Tombol mengarah langsung ke halaman pemindai. |
| UX-04 | Halaman pemindai menjelaskan bahwa kamera nonaktif. | Must Have | Keterangan simulasi terlihat pada halaman. |
| UX-05 | Pengguna menerima umpan balik setelah simulasi pemindaian. | Should Have | Informasi contoh merchant dan nominal ditampilkan. |
| UX-06 | Halaman hasil menjelaskan status simulasi. | Must Have | Status Berhasil (Simulasi) dan peringatan transaksi simulasi ditampilkan. |
| UX-07 | Pengguna dapat kembali ke halaman sebelumnya atau halaman masuk. | Should Have | Tautan navigasi tersedia dan berfungsi. |
| UX-08 | Antarmuka nyaman digunakan pada layar ponsel. | Should Have | Layout responsif dan kontrol mudah disentuh. |

## 6. Alur Pengguna

1. Pengguna membuka halaman utama QRIS Quick Access.
2. Pengguna melihat bagian Akses Cepat QRIS.
3. Pengguna memilih Buka QRIS.
4. Prototipe membuka halaman Simulasi Pemindai QRIS tanpa meminta PIN atau login.
5. Pengguna memilih Simulasikan Pemindaian.
6. Prototipe menampilkan informasi contoh merchant dan nominal Rp25.000.
7. Pengguna memilih Lanjutkan ke Ringkasan Simulasi.
8. Prototipe menampilkan hasil Berhasil (Simulasi).
9. Pengguna dapat kembali ke halaman masuk.

## 7. Struktur Halaman dan Konten

### Halaman Masuk

Konten utama:
- Identitas QRIS Quick Access.
- Pemberitahuan bahwa produk merupakan prototipe dan simulasi.
- Bagian Akses Cepat QRIS.
- Tombol Buka QRIS.
- Form PIN Simulasi sebagai konteks visual, bukan autentikasi.

### Halaman Pemindai

Konten utama:
- Judul Simulasi Pemindai QRIS.
- Keterangan kamera nonaktif.
- Area pratinjau simulasi.
- Tombol Simulasikan Pemindaian.
- Informasi contoh setelah simulasi dijalankan.
- Navigasi kembali.

### Halaman Hasil

Konten utama:
- Status Simulasi Berhasil.
- Ringkasan contoh merchant dan nominal.
- Label Berhasil (Simulasi).
- Peringatan bahwa tidak ada transaksi nyata.
- Tombol kembali ke halaman masuk.

## 8. Prinsip Desain dan Aksesibilitas

- Utamakan tampilan mobile-first.
- Gunakan hierarki heading yang konsisten.
- Gunakan label tombol yang menjelaskan tindakan.
- Pastikan kontras teks dan latar memadai.
- Berikan indikator fokus keyboard.
- Gunakan area sentuh yang cukup besar.
- Sertakan teks untuk menjelaskan status, bukan hanya warna.
- Gunakan label dan deskripsi yang terhubung dengan input.
- Tampilkan peringatan simulasi secara konsisten.

## 9. Batasan UX dan Produk

- Prototipe tidak melakukan autentikasi akun.
- Prototipe tidak menggunakan kamera perangkat.
- Prototipe tidak membaca QRIS sungguhan.
- Informasi merchant dan nominal merupakan data contoh.
- Prototipe tidak melakukan pembayaran atau transfer.
- Prototipe tidak terintegrasi dengan SeaBank atau penyedia QRIS.
- Hasil dari tiga responden tidak dapat digeneralisasi ke seluruh pengguna.

## 10. Evaluasi

Evaluasi proyek menggunakan kuesioner perbandingan dua prototipe dengan tiga responden. Aspek yang dinilai meliputi kemudahan menemukan akses QRIS, kemudahan membuka QRIS tanpa login, kejelasan pemindai, kejelasan informasi, kemudahan mengikuti alur, dan kenyamanan keseluruhan.

Hasil angka dan interpretasinya dicatat pada `COMPARISON.md`. Karena jumlah responden terbatas dan metode yang digunakan berupa kuesioner, hasil digunakan sebagai evaluasi awal, bukan kesimpulan yang mewakili populasi pengguna.