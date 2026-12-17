# Interaction Specification - QRIS Quick Access

## 1. Tujuan

Dokumen ini menjelaskan perilaku kontrol dan respons antarmuka pada prototipe QRIS Quick Access. Spesifikasi dibatasi pada interaksi yang benar-benar tersedia di implementasi PHP Native saat ini.

## 2. Peta Halaman

| Halaman | File | Fungsi |
|---|---|---|
| Halaman Masuk | `index.php` | Menampilkan tombol akses QRIS dan form PIN simulasi. |
| Pemindai QRIS | `qris.php` | Menampilkan area pemindai simulasi dan tombol simulasi pemindaian. |
| Hasil Simulasi | `result.php` | Menampilkan ringkasan contoh dan status Berhasil (Simulasi). |

## 3. Spesifikasi Interaksi

### 3.1 Halaman Masuk

| Elemen | Tindakan Pengguna | Respons Sistem |
|---|---|---|
| Tombol Buka QRIS | Pengguna memilih tombol. | Browser membuka `qris.php` tanpa meminta PIN atau login. |
| Input PIN Simulasi | Pengguna memasukkan angka. | JavaScript membatasi input menjadi angka dan maksimal enam digit. |
| Tombol Masuk (Simulasi) | Pengguna mengirim form. | Sistem tidak melakukan autentikasi. JavaScript menampilkan pesan validasi atau pemberitahuan bahwa login hanya simulasi. |

Catatan: input PIN hanya elemen konteks simulasi. Pengguna tidak boleh memasukkan PIN perbankan asli.

### 3.2 Halaman Pemindai QRIS

| Elemen | Tindakan Pengguna | Respons Sistem |
|---|---|---|
| Tautan Kembali | Pengguna memilih tautan kembali. | Browser kembali ke halaman masuk. |
| Tombol Simulasikan Pemindaian | Pengguna mengirim form simulasi. | Halaman memproses permintaan POST dan menampilkan keadaan QRIS simulasi ditemukan. |
| Informasi QRIS | Pengguna membaca informasi yang muncul. | Sistem menampilkan data contoh merchant dan nominal. |
| Tombol Lanjutkan ke Ringkasan Simulasi | Pengguna memilih tombol. | Browser membuka `result.php`. |
| Tombol Simulasikan Ulang | Pengguna memilih tombol. | Browser membuka kembali `qris.php` pada keadaan awal simulasi. |

Kamera perangkat tidak diaktifkan dan tidak ada data QRIS nyata yang dibaca.

### 3.3 Halaman Hasil

| Elemen | Tindakan Pengguna | Respons Sistem |
|---|---|---|
| Tautan Pemindai pada header | Pengguna memilih tautan. | Browser kembali ke `qris.php`. |
| Kartu Ringkasan Simulasi | Pengguna membaca informasi. | Sistem menampilkan Contoh Merchant, nominal Rp25.000, metode QRIS (Simulasi), dan status Berhasil (Simulasi). |
| Tombol Kembali ke Halaman Masuk | Pengguna memilih tombol. | Browser membuka `index.php`. |

Status Berhasil (Simulasi) hanya menunjukkan bahwa alur prototipe selesai. Status tersebut bukan bukti pembayaran berhasil.

## 4. Validasi Form PIN Simulasi

- Input hanya menerima angka.
- Panjang input dibatasi maksimal enam digit.
- Jika jumlah digit bukan enam, sistem menampilkan pesan validasi.
- Jika enam digit dimasukkan, sistem menampilkan pemberitahuan bahwa login tidak memverifikasi akun nyata.
- Tidak ada kredensial yang dikirim ke layanan perbankan atau disimpan sebagai autentikasi.

## 5. Umpan Balik dan Status

- Halaman pemindai menjelaskan kondisi kamera nonaktif.
- Setelah tombol simulasi dipilih, halaman memberi tahu bahwa data contoh tersedia.
- Informasi merchant dan nominal diberi label Data Contoh (Simulasi).
- Halaman hasil menampilkan status Berhasil (Simulasi).
- Pemberitahuan pada halaman menjelaskan bahwa tidak ada pembayaran atau pemindahan dana sungguhan.

## 6. Navigasi Alur Utama

1. `index.php` → pengguna memilih Buka QRIS.
2. `qris.php` → pengguna memilih Simulasikan Pemindaian.
3. `qris.php` → sistem menampilkan informasi contoh.
4. `result.php` → pengguna melihat ringkasan hasil simulasi.
5. `index.php` atau `qris.php` → pengguna kembali melalui tautan navigasi.

## 7. Kondisi di Luar Spesifikasi

Interaksi berikut tidak tersedia dan tidak boleh dianggap sebagai kemampuan prototipe:
- Membuka kamera perangkat.
- Membaca kode QRIS sungguhan.
- Memverifikasi akun atau PIN SeaBank.
- Mengakses saldo atau rekening.
- Mengirim pembayaran atau transfer.
- Memproses transaksi pada penyedia QRIS.

## 8. File Implementasi Acuan

- `index.php`
- `qris.php`
- `result.php`
- `includes/layout.php`
- `assets/app.js`

Perubahan perilaku interaksi harus memperbarui dokumen ini dan changelog berdasarkan implementasi yang benar-benar dilakukan.