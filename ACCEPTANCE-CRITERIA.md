# Acceptance Criteria - QRIS Quick Access

## 1. Tujuan

Dokumen ini mendefinisikan kriteria penerimaan untuk prototipe web QRIS Quick Access. Kriteria digunakan untuk memeriksa apakah alur utama dan kebutuhan UX yang telah ditetapkan pada PRD sudah diterapkan.

Proyek ini merupakan prototipe pendidikan independen untuk studi kasus UX. Proyek bukan aplikasi resmi SeaBank dan tidak terhubung dengan sistem perbankan atau penyedia pembayaran QRIS.

## 2. Ruang Lingkup Penerimaan

Pemeriksaan mencakup:
- Halaman masuk prototipe.
- Akses QRIS langsung dari halaman masuk tanpa PIN atau login.
- Halaman pemindai QRIS simulasi.
- Penampilan data contoh merchant dan nominal.
- Halaman hasil simulasi.
- Navigasi kembali.

Pemeriksaan tidak mencakup autentikasi SeaBank, penggunaan kamera sungguhan, pemindaian QRIS nyata, atau pemrosesan pembayaran.

## 3. Kriteria Penerimaan Fungsional

| ID | Kriteria | Cara Verifikasi | Status Berdasarkan Pengujian yang Dilaporkan |
|---|---|---|---|
| AC-01 | Halaman utama dapat dibuka dan menampilkan identitas QRIS Quick Access. | Buka halaman utama melalui browser. | Berhasil |
| AC-02 | Halaman utama menampilkan tombol **Buka QRIS** pada bagian Akses Cepat QRIS. | Amati halaman utama pada perangkat. | Berhasil |
| AC-03 | Tombol **Buka QRIS** membuka halaman pemindai tanpa meminta PIN atau login. | Pilih tombol Buka QRIS dari halaman utama. | Berhasil |
| AC-04 | Halaman pemindai menampilkan keterangan bahwa kamera nonaktif dan proses hanya simulasi. | Buka halaman pemindai dan periksa keterangan. | Berhasil |
| AC-05 | Tombol **Simulasikan Pemindaian** dapat dijalankan. | Pilih tombol Simulasikan Pemindaian. | Berhasil |
| AC-06 | Setelah simulasi, prototipe menampilkan informasi contoh merchant dan nominal pembayaran. | Jalankan simulasi dan periksa kartu informasi QRIS. | Berhasil |
| AC-07 | Pengguna dapat melanjutkan ke halaman ringkasan hasil simulasi. | Pilih tombol Lanjutkan ke Ringkasan Simulasi. | Berhasil |
| AC-08 | Halaman hasil menampilkan status **Berhasil (Simulasi)** dan peringatan bahwa tidak ada pembayaran sungguhan. | Periksa halaman hasil. | Berhasil |
| AC-09 | Pengguna dapat kembali ke halaman utama dari alur prototipe. | Pilih tombol Kembali ke Halaman Masuk. | Berhasil |

## 4. Kriteria Penerimaan UX dan Aksesibilitas Dasar

| ID | Kriteria | Cara Verifikasi |
|---|---|---|
| UX-AC-01 | Tombol Buka QRIS memiliki label yang jelas dan mudah dikenali. | Periksa label dan posisi tombol pada halaman utama. |
| UX-AC-02 | Akses QRIS dapat dilakukan tanpa melewati form PIN simulasi. | Jalankan alur dari halaman utama. |
| UX-AC-03 | Informasi simulasi disampaikan dengan bahasa yang mudah dipahami. | Periksa petunjuk pada halaman pemindai dan hasil. |
| UX-AC-04 | Elemen interaktif memiliki ukuran area sentuh yang memadai untuk perangkat seluler. | Periksa tombol dan tautan pada tampilan ponsel. |
| UX-AC-05 | Fokus keyboard terlihat pada elemen interaktif yang dapat dijangkau dengan keyboard. | Navigasikan halaman menggunakan tombol Tab. |
| UX-AC-06 | Status dan pesan penting tidak hanya dibedakan melalui warna. | Periksa label teks pada status simulasi. |
| UX-AC-07 | Tampilan tetap dapat digunakan pada lebar layar ponsel. | Periksa halaman pada viewport ponsel. |

Kriteria UX dan aksesibilitas di atas merupakan panduan pemeriksaan. Statusnya perlu dicatat berdasarkan pemeriksaan yang benar-benar dilakukan, bukan diasumsikan dari keberhasilan alur fungsional.

## 5. Hasil Pengujian Fungsional yang Dilaporkan

Berdasarkan pengujian online yang dilaporkan pada 18 Desember 2026, tujuh pemeriksaan utama dinyatakan berhasil:
1. Tombol Buka QRIS membuka halaman QRIS.
2. Halaman utama tampil dengan benar.
3. Halaman simulasi pemindaian tampil dengan benar.
4. Tombol Simulasikan Pemindaian dapat dijalankan.
5. Halaman hasil menampilkan status Berhasil (Simulasi).
6. Tombol kembali menuju halaman awal berfungsi.
7. Alur prototipe dapat diselesaikan sesuai skenario pengujian.

Catatan: hasil tersebut merupakan laporan pengujian fungsional prototipe, bukan bukti bahwa kamera atau pembayaran QRIS sungguhan berfungsi.

## 6. Kondisi Dinyatakan Diterima

Prototipe memenuhi penerimaan fungsional apabila pengguna dapat:
1. Membuka halaman utama.
2. Memilih Buka QRIS tanpa memasukkan PIN atau login.
3. Menjalankan simulasi pemindaian.
4. Melihat informasi merchant dan nominal contoh.
5. Melihat hasil yang secara jelas diberi label simulasi.
6. Kembali ke halaman utama.

## 7. Batasan

- Tidak ada autentikasi akun SeaBank.
- Tidak ada penggunaan kamera perangkat.
- Data merchant dan nominal merupakan data contoh.
- Tidak ada pembayaran, transfer, atau pemindahan dana.
- Pengujian fungsional dasar tidak menggantikan usability testing formal, audit aksesibilitas, atau pengujian keamanan.
- Temuan penelitian awal berasal dari tiga responden dan tidak dapat digeneralisasi kepada seluruh pengguna SeaBank.
