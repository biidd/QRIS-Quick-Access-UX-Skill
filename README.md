# QRIS Quick Access

**Jenis Proyek:** PRD + UX Skill  
**Produk:** Prototipe Aplikasi Web  
**Status:** Selesai dikembangkan dan berhasil di-deploy  
**Framework:** PHP (halaman PHP native)

**Bahasa Pemrograman:** PHP dan JavaScript

**Styling:** CSS hasil build Tailwind CSS (dipertahankan untuk menjaga tampilan UI)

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
2. Aplikasi menampilkan halaman masuk dengan identitas prototipe **QRIS Quick Access** dan blok **Akses Cepat QRIS**.
3. Pengguna memilih tombol **Buka QRIS** (tanpa perlu login atau memasukkan PIN).
4. Aplikasi langsung membuka halaman **Simulasi Pemindai QRIS** (`/qris`) dengan keterangan bahwa kamera perangkat nonaktif.
5. Pengguna memilih tombol **Simulasikan Pemindaian**.
6. Aplikasi menampilkan **Informasi QRIS** berpenanda **Data Contoh (Simulasi)** (contoh merchant dan nominal pembayaran), disertai opsi **Simulasikan Ulang**.
7. Pengguna memilih tombol **Lanjutkan ke Ringkasan Simulasi**.
8. Aplikasi menampilkan halaman hasil (`/result`) berisi **Ringkasan Simulasi**, status **Berhasil (Simulasi)**, dan keterangan bahwa tidak ada transaksi sungguhan.
9. Pengguna dapat kembali ke halaman pemindai melalui tombol **Pemindai** pada header atau kembali ke halaman masuk melalui tombol **Kembali ke Halaman Masuk**.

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

- PHP native untuk halaman `index.php`, `qris.php`, dan `result.php`.
- JavaScript untuk validasi form PIN simulasi; alur pemindaian simulasi diproses oleh halaman PHP.
- CSS hasil build Tailwind CSS yang sudah ada dan font lokal pada folder `assets/` untuk mempertahankan tampilan antarmuka.
- Git dan GitHub
- InfinityFree untuk hosting versi online dan Laragon/Apache atau server PHP untuk menjalankan versi lokal.

## 14. Dasar Penelitian dan Keterbatasan

Konsep produk ini didasarkan pada kegiatan penelitian UX awal yang melibatkan tiga responden, serta didukung oleh hasil penelitian pengguna, persona, user journey, dan pemetaan kebutuhan.

Temuan penelitian bersifat eksploratif dan tidak dapat digeneralisasi kepada seluruh pengguna SeaBank. Usulan akses langsung ke pemindai merupakan konsep prototipe, bukan pernyataan mengenai fitur atau kebijakan keamanan aplikasi SeaBank yang sebenarnya.

Pemindai dan hasil transaksi dalam aplikasi ini hanya berupa simulasi. Prototipe tidak mengakses kamera sungguhan, tidak melakukan autentikasi rekening bank, dan tidak memproses pembayaran. Produk pembayaran sungguhan memerlukan proses otorisasi dan pembayaran yang aman serta sesuai ketentuan.

## 15. Status Proyek

Repository ini merupakan implementasi kedua QRIS Quick Access dengan pendekatan PRD + UX Skill. Pengembangan mengacu pada dokumen PRD ini, panduan UX pada `.agents/skills/ux-design/SKILL.md`, aturan implementasi pada `AGENTS.md`, dan riwayat perubahan pada `changelog.md`.

- **Repository PRD Only:** https://github.com/biidd/PRD-Only
- **Repository PRD + UX Skill:** https://github.com/biidd/QRIS-Quick-Access-UX-Skill
- **URL Prototipe (Deployment PHP Native):** https://qrisquickaccessprduxskill.free.nf/

Versi terbaru proyek menggunakan PHP Native dan telah berhasil di-deploy ke InfinityFree. Pengujian langsung pada website online telah dilakukan untuk alur utama, mulai dari halaman masuk, akses QRIS, simulasi pemindaian, tampilan informasi contoh, halaman hasil, hingga navigasi kembali.

Riwayat deployment Next.js pada Vercel merupakan bagian dari tahap pengembangan sebelumnya. Deployment tersebut bukan versi PHP Native yang saat ini digunakan.

### Ringkasan Fitur Implementasi Terbaru

- **Identitas prototipe QRIS Quick Access:** Seluruh halaman menampilkan header, lencana `Mode Simulasi`, banner informasi, metadata berbahasa Indonesia, serta footer yang menegaskan bahwa prototipe merupakan studi kasus UX dan bukan aplikasi resmi SeaBank.
- **Akses QRIS tanpa PIN:** Halaman masuk (`/`) menampilkan blok **Akses Cepat QRIS** dengan tombol **Buka QRIS** dan keterangan **"Tanpa perlu login"** agar pengguna dapat membuka pemindai langsung tanpa PIN, sementara form PIN tampil sebagai konteks visual dengan umpan balik inline (`aria-live="polite"`).
- **Pemindaian QRIS simulasi tanpa kamera:** Halaman pemindai (`/qris`) menegaskan status **Kamera Nonaktif** dan bahwa pemindaian hanya simulasi tanpa mengakses kamera perangkat.
- **Ringkasan pembayaran simulasi:** Setelah pemindaian disimulasikan, kartu **Informasi QRIS** pada `/qris` dan **Ringkasan Simulasi** pada `/result` menampilkan penanda **Data Contoh (Simulasi)**, penonjolan nominal (`Rp25.000`), nama merchant (`Contoh Merchant`), dan metode (`QRIS (Simulasi)`).
- **Simulasikan Ulang:** Halaman `/qris` menyediakan tombol sekunder **Simulasikan Ulang** untuk mengembalikan area pemindai ke kondisi awal sebelum simulasi.
- **Informasi bahwa tidak ada transaksi sungguhan:** Seluruh halaman memuat keterangan simulasi, dan halaman `/result` menampilkan status **Berhasil (Simulasi)** beserta kotak peringatan bahwa tidak ada pembayaran, transfer, atau pemindahan dana sungguhan.

### Batasan Implementasi

- Tombol akses QRIS dapat membuka halaman pemindai tanpa memasukkan PIN atau login.
- Pemindaian QRIS masih berupa simulasi dan belum menggunakan kamera perangkat sungguhan.
- Informasi merchant, nominal, dan hasil transaksi merupakan data contoh.
- Prototipe belum terhubung dan belum terintegrasi dengan SeaBank, rekening bank, maupun sistem pembayaran QRIS sungguhan.
- Tidak ada pemrosesan pembayaran nyata; status berhasil pada halaman hasil hanya menunjukkan hasil simulasi, bukan bukti pembayaran.

## 16. Pemeriksaan dan Pengujian

Pengujian terbaru dilakukan pada deployment PHP Native di InfinityFree: https://qrisquickaccessprduxskill.free.nf/. Hasil berikut dicatat berdasarkan pemeriksaan langsung pada website setelah proses deployment.

### Ringkasan Hasil Pengujian Online

| ID | Skenario Pengujian | Hasil Pengujian | Status |
|---|---|---|---|
| TC-01 | Membuka halaman utama | Halaman utama berhasil ditampilkan. | Berhasil |
| TC-02 | Memilih tombol `Buka QRIS` | Halaman simulasi QRIS berhasil dibuka tanpa login atau PIN. | Berhasil |
| TC-03 | Membuka halaman simulasi pemindaian | Halaman pemindai QRIS tampil dengan benar. | Berhasil |
| TC-04 | Memilih tombol `Simulasikan Pemindaian` | Proses simulasi berhasil dijalankan. | Berhasil |
| TC-05 | Memeriksa informasi hasil pemindaian | Informasi merchant contoh dan nominal Rp25.000 berhasil ditampilkan. | Berhasil |
| TC-06 | Membuka halaman hasil | Halaman hasil menampilkan status `Berhasil (Simulasi)`. | Berhasil |
| TC-07 | Menggunakan navigasi kembali | Tombol kembali berfungsi dan mengarahkan pengguna ke halaman awal. | Berhasil |

### Riwayat Pemeriksaan Versi Sebelumnya

Pada tahap pengembangan Next.js sebelum konversi ke PHP Native, pernah dilakukan pemeriksaan `npm run build`, `npm run lint`, dan pengujian fungsional lokal. Hasil tersebut merupakan riwayat versi sebelumnya, bukan proses build atau lint untuk implementasi PHP Native.

Pada tahap konversi PHP Native, sintaks file `index.php`, `qris.php`, `result.php`, dan `includes/layout.php` telah diperiksa menggunakan PHP 8.3 dan dinyatakan lolos pemeriksaan sintaks sebagaimana dicatat pada changelog versi 0.5.0.

### Keterbatasan Pengujian

- Pengujian online mencakup alur utama yang tercantum pada tabel di atas.
- Pengujian kamera fisik tidak dilakukan karena pemindai hanya berupa simulasi dan kamera tidak diaktifkan.
- Pengujian integrasi SeaBank, rekening bank, dan pembayaran QRIS sungguhan tidak dilakukan karena tidak termasuk ruang lingkup prototipe.
- Pengujian formal usability dan audit aksesibilitas menyeluruh belum dilakukan.
