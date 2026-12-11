# QRIS Quick Access

**Jenis Proyek:** PRD + UX Skill  
**Produk:** Prototipe Aplikasi Web  
**Status:** Source code dasar telah disalin; tahap pemeriksaan dan penerapan UX Skill  
**Framework:** Next.js  
**Bahasa Pemrograman:** TypeScript  
**Styling:** Tailwind CSS

## 1. Gambaran Umum Produk

QRIS Quick Access merupakan prototipe aplikasi web independen yang mengeksplorasi akses langsung ke pemindai QRIS dari halaman masuk bergaya aplikasi perbankan.

Proyek ini dikembangkan berdasarkan studi kasus penelitian UX pada aplikasi SeaBank. Antarmuka yang diusulkan menyediakan tombol akses QRIS yang mudah terlihat pada halaman masuk. Dengan demikian, pengguna dapat membuka halaman pemindai QRIS pada prototipe tanpa memasukkan PIN atau melakukan login.

Proyek ini merupakan prototipe untuk keperluan pendidikan. Aplikasi ini bukan aplikasi resmi SeaBank dan tidak terhubung dengan sistem SeaBank.

## 2. Latar Belakang

Wawancara awal terhadap tiga responden menunjukkan pengalaman yang berbeda ketika mengakses QRIS. Salah satu responden menganggap proses tersebut kurang praktis karena harus login sebelum menemukan QRIS. Responden lainnya merasa fitur QRIS cukup mudah dipahami, tetapi membutuhkan waktu untuk mengenali letaknya. Responden ketiga menyarankan agar QRIS lebih mudah diakses, termasuk melalui halaman masuk.

Temuan tersebut bersifat eksploratif dan didasarkan pada tiga responden. Hasilnya tidak dapat dianggap mewakili seluruh pengguna SeaBank.

## 3. Pernyataan Masalah

Pada alur SeaBank yang diamati dalam studi kasus ini, pengguna harus login terlebih dahulu sebelum menemukan dan mengakses QRIS dari dalam aplikasi. Kondisi tersebut menambah tahapan sebelum pengguna dapat mulai memindai kode QRIS.

## 4. Tujuan Produk

1. Menyediakan tombol akses QRIS yang mudah terlihat pada halaman masuk.
2. Memungkinkan pengguna membuka prototipe pemindai QRIS secara langsung tanpa login.
3. Membuat alur dari halaman masuk menuju pemindai menjadi sederhana dan mudah dipahami.
4. Memberikan informasi dan umpan balik yang jelas selama simulasi pemindaian.
5. Menunjukkan usulan perubahan alur akses tanpa memproses pembayaran sungguhan.

## 5. Target Pengguna

Target pengguna produk ini adalah orang yang menggunakan aplikasi perbankan digital serta memiliki pengalaman atau ketertarikan dalam melakukan pembayaran menggunakan QRIS.

Penelitian awal melibatkan tiga responden. Pengalaman mereka tidak dianggap mewakili seluruh pengguna SeaBank.

## 6. Kebutuhan Pengguna

- Mengakses pemindai QRIS dari halaman masuk.
- Membuka pemindai tanpa memasukkan PIN atau melakukan login.
- Mengenali tombol akses QRIS dengan mudah.
- Mengikuti alur sederhana untuk menggunakan prototipe pemindai.
- Mendapatkan umpan balik yang jelas setelah simulasi pemindaian.

## 7. Kebutuhan Fungsional

| ID | Kebutuhan | Deskripsi |
|---|---|---|
| FR-01 | Halaman Masuk | Menampilkan halaman masuk bergaya aplikasi perbankan dengan tombol akses QRIS yang mudah terlihat. |
| FR-02 | Akses QRIS Langsung | Ketika tombol QRIS dipilih, aplikasi membuka halaman pemindai tanpa mewajibkan login atau memasukkan PIN. |
| FR-03 | Pemindai QRIS | Menampilkan prototipe antarmuka pemindai QRIS. |
| FR-04 | Simulasi Pemindaian | Memungkinkan pengguna menjalankan simulasi pemindaian kode QRIS tanpa menggunakan kamera asli. |
| FR-05 | Umpan Balik Pemindaian | Menampilkan contoh informasi merchant dan nominal setelah simulasi pemindaian. |
| FR-06 | Hasil Transaksi | Menampilkan halaman hasil simulasi. Tidak ada pembayaran atau transfer yang dilakukan. |
| FR-07 | Navigasi | Memungkinkan pengguna kembali ke halaman masuk dari halaman pemindai atau hasil simulasi. |

## 8. Kebutuhan UX

| ID | Kebutuhan UX | Prioritas |
|---|---|---|
| UX-01 | Akses QRIS harus terlihat jelas pada halaman masuk. | Must Have |
| UX-02 | Tombol QRIS harus mudah dikenali dan dipahami. | Must Have |
| UX-03 | Memilih tombol Buka QRIS harus langsung membuka pemindai tanpa login. | Must Have |
| UX-04 | Halaman masuk sebaiknya menggunakan tata letak yang bersih dan berorientasi pada perangkat seluler berdasarkan referensi visual yang diberikan. | Should Have |
| UX-05 | Petunjuk dan umpan balik pemindaian harus menggunakan bahasa yang jelas. | Should Have |
| UX-06 | Halaman hasil simulasi harus menyatakan dengan jelas bahwa hasil tersebut bukan pembayaran sungguhan. | Must Have |

## 9. User Stories

1. Sebagai pengguna aplikasi perbankan digital, saya ingin mengakses QRIS dari halaman masuk agar dapat membuka pemindai dengan lebih cepat.
2. Sebagai pengguna, saya ingin membuka pemindai tanpa memasukkan PIN agar tidak perlu login hanya untuk mencapai antarmuka pemindaian.
3. Sebagai pengguna, saya ingin melihat tombol QRIS yang mudah dikenali agar dapat menemukan fitur tersebut dengan mudah.
4. Sebagai pengguna, saya ingin mendapatkan umpan balik yang jelas setelah simulasi pemindaian agar memahami informasi yang ditampilkan oleh prototipe.
5. Sebagai pengguna, saya ingin melihat hasil transaksi simulasi yang diberi keterangan secara jelas agar tidak menganggap prototipe ini sebagai pembayaran sungguhan.

## 10. Alur Utama Pengguna

1. Pengguna membuka QRIS Quick Access.
2. Aplikasi menampilkan halaman masuk.
3. Pengguna memilih tombol Buka QRIS.
4. Aplikasi langsung membuka prototipe pemindai QRIS tanpa login atau memasukkan PIN.
5. Pengguna memilih tombol Simulasikan Pemindaian.
6. Aplikasi menampilkan contoh informasi merchant dan nominal QRIS.
7. Pengguna memilih tombol Lanjutkan.
8. Aplikasi menampilkan halaman hasil simulasi.
9. Pengguna dapat kembali ke halaman masuk.

## 11. Ruang Lingkup

### Termasuk dalam Ruang Lingkup

- Prototipe halaman masuk yang berorientasi pada perangkat seluler.
- Tombol akses QRIS pada halaman masuk.
- Navigasi langsung ke halaman pemindai tanpa login.
- Simulasi antarmuka pemindai QRIS.
- Interaksi simulasi pemindaian.
- Tampilan contoh informasi merchant dan nominal.
- Halaman hasil simulasi.
- Navigasi antarhalaman prototipe.

### Di Luar Ruang Lingkup

- Autentikasi akun SeaBank yang sebenarnya.
- Integrasi dengan rekening atau sistem perbankan.
- Pemindaian QRIS menggunakan kamera sungguhan.
- Pemrosesan atau penyelesaian pembayaran QRIS sungguhan.
- Penggunaan data nasabah atau data keuangan asli.
- Transfer atau pembayaran sungguhan.
- Infrastruktur keamanan perbankan untuk lingkungan produksi.

## 12. Kriteria Keberhasilan

Prototipe dianggap memenuhi kebutuhan fungsional apabila:

1. Halaman masuk menampilkan tombol Buka QRIS yang mudah terlihat.
2. Memilih tombol Buka QRIS membuka halaman pemindai tanpa mewajibkan login atau PIN.
3. Pengguna dapat menyelesaikan simulasi pemindaian.
4. Contoh informasi merchant dan nominal ditampilkan.
5. Halaman hasil menyatakan dengan jelas bahwa proses tersebut merupakan simulasi.
6. Pengguna dapat kembali ke halaman masuk.

## 13. Teknologi yang Digunakan

- Next.js
- React
- TypeScript
- Tailwind CSS
- Git dan GitHub
- Vercel untuk deployment

## 14. Dasar Penelitian dan Keterbatasan

Konsep produk ini didasarkan pada kegiatan penelitian UX awal yang melibatkan tiga responden, serta didukung oleh hasil penelitian pengguna, persona, user journey, dan pemetaan kebutuhan.

Temuan penelitian bersifat eksploratif dan tidak dapat digeneralisasi kepada seluruh pengguna SeaBank. Usulan akses langsung ke pemindai merupakan konsep prototipe, bukan pernyataan mengenai fitur atau kebijakan keamanan aplikasi SeaBank yang sebenarnya.

Pemindai dan hasil transaksi dalam aplikasi ini hanya berupa simulasi. Prototipe tidak mengakses kamera sungguhan, tidak melakukan autentikasi rekening bank, dan tidak memproses pembayaran. Produk pembayaran sungguhan memerlukan proses otorisasi dan pembayaran yang aman serta sesuai ketentuan.

## 15. Status Proyek

Repository ini merupakan implementasi kedua dari QRIS Quick Access dengan pendekatan PRD + UX Skill. Pada tahap awal, repository disiapkan untuk memuat dokumen PRD, panduan UX Skill, instruksi agent, source code aplikasi pada direktori utama repository, dan hasil deployment.

- **Repository PRD Only:** https://github.com/biidd/PRD-Only
- **Repository PRD + UX Skill:** https://github.com/biidd/QRIS-Quick-Access-UX-Skill
- **URL Prototipe:** Belum tersedia untuk repository ini; deployment akan dilakukan setelah pemeriksaan build dan penerapan UX Skill.

Source code dasar dari repository PRD Only telah disalin ke repository ini. Build, deployment, dan pengujian repository kedua belum dikonfirmasi dan akan dilakukan setelah penyesuaian UX.

### Batasan Implementasi

- Tombol akses QRIS dapat membuka halaman pemindai tanpa memasukkan PIN atau login.
- Pemindaian QRIS masih berupa simulasi dan belum menggunakan kamera perangkat.
- Informasi merchant, nominal, dan hasil transaksi merupakan data contoh.
- Prototipe tidak terhubung dengan SeaBank, rekening bank, maupun sistem pembayaran QRIS sungguhan.
- Status berhasil pada halaman hasil hanya menunjukkan hasil simulasi, bukan bukti pembayaran.



## 16. Pengujian Fungsional Dasar

Pengujian fungsional dasar dilakukan pada prototipe yang telah di-deploy untuk memeriksa alur utama pengguna. Pengujian ini didasarkan pada pemeriksaan langsung terhadap antarmuka dan interaksi prototipe.

| ID | Skenario Pengujian | Hasil yang Diharapkan | Hasil Pengujian | Status |
|---|---|---|---|---|
| TC-01 | Membuka halaman aplikasi | Halaman masuk tampil normal. | Halaman masuk tampil normal. | Berhasil |
| TC-02 | Memilih tombol Buka QRIS tanpa memasukkan PIN | Halaman pemindai QRIS terbuka langsung tanpa login. | Halaman pemindai terbuka langsung tanpa login. | Berhasil |
| TC-03 | Menjalankan simulasi pemindaian | Informasi contoh merchant dan nominal ditampilkan. | Informasi contoh merchant dan nominal ditampilkan. | Berhasil |
| TC-04 | Memilih tombol Lanjutkan | Halaman hasil simulasi ditampilkan. | Halaman hasil simulasi ditampilkan. | Berhasil |
| TC-05 | Memeriksa informasi hasil transaksi | Halaman hasil menjelaskan bahwa transaksi hanya simulasi. | Keterangan simulasi ditampilkan. | Berhasil |
| TC-06 | Kembali ke halaman masuk | Pengguna dapat kembali ke halaman masuk. | Halaman masuk berhasil dibuka kembali. | Berhasil |

Seluruh enam skenario pengujian fungsional dasar yang dicantumkan di atas berhasil berdasarkan pemeriksaan prototipe oleh pengembang. Hasil ini menunjukkan bahwa alur utama yang direncanakan pada prototipe dapat dijalankan. Pengujian ini belum mencakup evaluasi usability formal, pengujian keamanan, pemindaian kamera sungguhan, maupun transaksi QRIS sebenarnya.
