# PRODUCT REQUIREMENT DOCUMENT — REVISI

## LAPORIN

### Sistem Pengaduan Perundungan dan Kerusakan Fasilitas Sekolah Berbasis QR Code

**Versi:** 2.0
**Platform:** Website
**Backend:** PHP Laravel
**Database:** MySQL/MariaDB
**Akses Pelapor:** Tanpa login
**Akses Pengelola:** Login menggunakan akun sistem

---

# 1. Ringkasan Produk

**Laporin** adalah website pengaduan sekolah yang memungkinkan siswa, guru, dan staf melaporkan:

1. Aktivitas perundungan atau bullying.
2. Kerusakan barang dan fasilitas sekolah.

Pelapor tidak perlu membuat akun dan tidak perlu login menggunakan Google, email, atau metode autentikasi lainnya.

Alur pelaporan dibuat sederhana:

```text
Pindai QR Code
      ↓
Buka Form Laporan
      ↓
Isi Identitas Pelapor
      ↓
Isi Detail Laporan
      ↓
Unggah Bukti
      ↓
Kirim Laporan
      ↓
Mendapat Nomor Laporan dan Kode Akses
```

SuperAdmin dan Wali Kelas tetap menggunakan akun dan login karena keduanya memiliki akses terhadap data laporan yang bersifat sensitif.

---

# 2. Latar Belakang Permasalahan

Sistem pelaporan yang mengharuskan pengguna membuat akun atau login dapat menyebabkan beberapa masalah:

* Pelapor merasa prosesnya terlalu panjang.
* Pelapor lupa email atau password.
* Pelapor enggan melapor karena harus membuat akun.
* Pelapor khawatir akun pribadinya terhubung dengan laporan.
* Proses login menghambat laporan yang sifatnya mendesak.
* Siswa belum tentu mempunyai email aktif.
* Guru dan staf belum tentu ingin menggunakan akun pribadi.

Karena itu, Laporin menggunakan QR Code yang langsung membuka formulir laporan tanpa login.

---

# 3. Solusi Produk

Sekolah menyediakan QR Code Laporin yang dapat dipasang di:

* Setiap ruang kelas.
* Ruang guru.
* Laboratorium.
* Perpustakaan.
* Kantin.
* Toilet.
* Lapangan.
* Area pengumuman.
* Website sekolah.
* Buku panduan siswa.

Setelah QR Code dipindai, pengguna langsung diarahkan ke halaman:

```text
https://laporin-sekolah.sch.id/lapor
```

Pelapor kemudian mengisi identitas dan detail laporan.

Pelapor tidak memiliki akun, password, atau dashboard pribadi.

Untuk memantau laporan, pelapor menggunakan:

* Nomor laporan.
* Kode akses rahasia.

---

# 4. Tujuan Produk

Laporin dibuat untuk:

1. Mempermudah proses pelaporan di lingkungan sekolah.
2. Menghilangkan kewajiban login bagi pelapor.
3. Mempercepat penyampaian laporan perundungan.
4. Mempermudah pencatatan kerusakan fasilitas.
5. Menyimpan laporan secara terstruktur.
6. Membantu wali kelas mengetahui kejadian di kelasnya.
7. Membantu SuperAdmin mengelola seluruh laporan.
8. Menjaga kerahasiaan data pelapor.
9. Memberikan pelapor cara untuk memantau laporan tanpa akun.
10. Mengurangi laporan lisan yang tidak terdokumentasi.

---

# 5. Jenis Pengguna Sistem

Sistem mempunyai tiga jenis aktor:

1. SuperAdmin.
2. Pelapor.
3. Wali Kelas.

Namun, hanya dua jenis pengguna yang mempunyai akun sistem:

```text
SuperAdmin
Wali Kelas
```

Pelapor merupakan pengguna publik atau guest dan tidak mempunyai akun.

---

# 6. Perubahan Struktur Role

## 6.1 SuperAdmin

SuperAdmin login ke dashboard menggunakan email dan password.

SuperAdmin mempunyai akses penuh terhadap sistem.

### Hak akses SuperAdmin

* Login.
* Logout.
* Mengelola akun SuperAdmin.
* Mengelola akun Wali Kelas.
* Mengelola data kelas.
* Mengelola mata pelajaran.
* Mengelola unit staf.
* Mengelola lokasi sekolah.
* Mengelola kategori laporan.
* Mengelola QR Code.
* Melihat seluruh laporan.
* Menambah laporan secara manual.
* Mengubah seluruh laporan.
* Menghapus laporan dengan soft delete.
* Memulihkan laporan.
* Memverifikasi laporan.
* Menolak laporan.
* Menugaskan laporan.
* Mengubah status laporan.
* Memberikan catatan.
* Mengunggah bukti penyelesaian.
* Mengatur kelas yang diawasi wali kelas.
* Melihat statistik.
* Mengunduh laporan.
* Melihat riwayat aktivitas.
* Mengelola pengaturan website.

---

## 6.2 Pelapor

Pelapor tidak perlu login dan tidak memiliki akun.

Pelapor dapat berasal dari:

* Siswa.
* Guru.
* Staf sekolah.

### Hak akses Pelapor

* Memindai QR Code.
* Membuka formulir laporan.
* Mengisi identitas.
* Membuat laporan perundungan.
* Membuat laporan kerusakan fasilitas.
* Mengunggah foto atau bukti.
* Mengirim laporan.
* Mendapatkan nomor laporan.
* Mendapatkan kode akses.
* Memeriksa status laporan.
* Membaca balasan yang ditujukan kepada pelapor.
* Menambahkan informasi tambahan.
* Mengonfirmasi laporan selesai.

### Batasan Pelapor

Pelapor tidak dapat:

* Melihat laporan orang lain.
* Melihat seluruh data sekolah.
* Mengubah status laporan.
* Membuka catatan internal.
* Menghapus laporan setelah dikirim.
* Mengakses dashboard SuperAdmin.
* Mengakses dashboard Wali Kelas.

---

## 6.3 Wali Kelas

Wali Kelas menggunakan akun untuk login.

Wali Kelas hanya dapat mengakses laporan yang berkaitan dengan kelas yang diawasinya.

### Hak akses Wali Kelas

* Login.
* Logout.
* Melihat dashboard kelas.
* Melihat laporan dari siswa di kelasnya.
* Melihat laporan yang berkaitan dengan kelasnya.
* Melihat laporan kerusakan di ruang kelasnya.
* Melihat identitas pelapor yang berhak dilihat.
* Melihat kronologi.
* Melihat bukti laporan.
* Memberikan catatan tindak lanjut.
* Mengubah status laporan yang ditugaskan.
* Mengunduh rekap laporan kelas.
* Melihat riwayat penanganan laporan.

### Batasan Wali Kelas

Wali Kelas tidak dapat:

* Melihat laporan kelas lain.
* Mengelola akun pengguna.
* Menghapus laporan.
* Mengelola QR Code.
* Mengubah daftar kelas.
* Mengubah daftar mata pelajaran.
* Mengakses pengaturan utama.
* Membaca laporan umum yang tidak berkaitan dengan kelasnya.

---

# 7. Matriks Hak Akses

| Fitur                 | SuperAdmin |   Pelapor tanpa login |         Wali Kelas |
| --------------------- | ---------: | --------------------: | -----------------: |
| Membuka form QR       |         Ya |                    Ya |                 Ya |
| Mengirim laporan      |         Ya |                    Ya |              Tidak |
| Login dashboard       |         Ya |                 Tidak |                 Ya |
| Melihat semua laporan |         Ya |                 Tidak |              Tidak |
| Melacak laporan       |         Ya |       Ya, dengan kode | Ya, jika berwenang |
| Melihat laporan kelas |         Ya |                 Tidak |                 Ya |
| Mengubah laporan      |         Ya |                 Tidak |              Tidak |
| Mengubah status       |         Ya |                 Tidak |           Terbatas |
| Memberikan catatan    |         Ya |    Informasi tambahan |                 Ya |
| Menghapus laporan     |         Ya |                 Tidak |              Tidak |
| Mengelola pengguna    |         Ya |                 Tidak |              Tidak |
| Mengelola QR Code     |         Ya |                 Tidak |              Tidak |
| Mengunduh PDF         |         Ya | Bukti laporan sendiri |        Rekap kelas |
| Melihat statistik     |         Ya |                 Tidak |    Statistik kelas |

---

# 8. Arsitektur Akses Sistem

```text
                        WEBSITE LAPORIN
                              │
              ┌───────────────┴────────────────┐
              │                                │
       AKSES PUBLIK                      AKSES TERBATAS
              │                                │
        Pindai QR Code                 Login email/password
              │                                │
        Form Pelaporan                ┌────────┴─────────┐
              │                       │                  │
      Pelapor tanpa akun        SuperAdmin         Wali Kelas
```

---

# 9. Flowchart Utama Sistem

```mermaid
flowchart TD
    A[Pengguna Membuka Website Laporin] --> B{Jenis Akses}

    B -- Pindai QR Code --> C[Halaman Form Laporan]
    B -- Login Pengelola --> D[Halaman Login]

    C --> E[Pelapor Mengisi Identitas]
    E --> F[Pelapor Mengisi Detail Laporan]
    F --> G[Pelapor Mengunggah Bukti]
    G --> H[Pelapor Mengirim Laporan]
    H --> I[Sistem Membuat Nomor Laporan dan Kode Akses]
    I --> J[Status Menunggu Verifikasi]

    D --> K[Masukkan Email dan Password]
    K --> L{Login Valid?}

    L -- Tidak --> M[Tampilkan Pesan Kesalahan]
    M --> K

    L -- Ya --> N{Periksa Role}

    N -- SuperAdmin --> O[Dashboard SuperAdmin]
    N -- Wali Kelas --> P[Dashboard Wali Kelas]
```

---

# 10. Flowchart Pelaporan Melalui QR Code

```mermaid
flowchart TD
    A[Pelapor Memindai QR Code] --> B[Browser Membuka Form Laporin]
    B --> C[Sistem Memeriksa QR Code]

    C --> D{QR Code Aktif?}

    D -- Tidak --> E[Tampilkan QR Code Tidak Berlaku]
    D -- Ya --> F[Tampilkan Form Laporan]

    F --> G[Pilih Jenis Pelapor]
    G --> H{Jenis Pelapor}

    H -- Siswa --> I[Isi Nama dan Pilih Kelas]
    H -- Guru --> J[Isi Nama dan Pilih Mata Pelajaran]
    H -- Staf --> K[Isi Nama dan Pilih Unit Staf]

    I --> L[Pilih Jenis Laporan]
    J --> L
    K --> L

    L --> M{Jenis Laporan}

    M -- Perundungan --> N[Tampilkan Form Perundungan]
    M -- Kerusakan --> O[Tampilkan Form Kerusakan]

    N --> P[Isi Detail dan Kronologi]
    O --> P

    P --> Q[Unggah Bukti Jika Ada]
    Q --> R[Isi Verifikasi Keamanan]
    R --> S[Setujui Pernyataan Kebenaran Data]
    S --> T[Periksa Kembali Laporan]

    T --> U{Data Sudah Benar?}

    U -- Belum --> V[Kembali Mengubah Data]
    V --> T

    U -- Sudah --> W[Kirim Laporan]
    W --> X[Sistem Menyimpan Laporan]
    X --> Y[Sistem Membuat Nomor Laporan]
    Y --> Z[Sistem Membuat Kode Akses]
    Z --> AA[Tampilkan Bukti Pengiriman]
```

---

# 11. Flowchart Pelacakan Laporan Tanpa Login

```mermaid
flowchart TD
    A[Pelapor Membuka Halaman Lacak Laporan] --> B[Masukkan Nomor Laporan]
    B --> C[Masukkan Kode Akses]
    C --> D[Klik Cari Laporan]

    D --> E{Data Cocok?}

    E -- Tidak --> F[Tampilkan Nomor atau Kode Tidak Valid]
    F --> B

    E -- Ya --> G[Tampilkan Ringkasan Laporan]
    G --> H[Tampilkan Status]
    H --> I[Tampilkan Riwayat yang Boleh Dilihat Pelapor]
    I --> J{Ada Permintaan Informasi Tambahan?}

    J -- Tidak --> K[Selesai]
    J -- Ya --> L[Pelapor Menambahkan Keterangan]
    L --> M[Sistem Menyimpan Keterangan]
    M --> G
```

---

# 12. Flowchart Penanganan oleh SuperAdmin

```mermaid
flowchart TD
    A[Laporan Baru Masuk] --> B[Status Menunggu Verifikasi]
    B --> C[SuperAdmin Membuka Laporan]

    C --> D[Periksa Identitas, Kronologi, dan Bukti]
    D --> E{Laporan Memenuhi Syarat?}

    E -- Tidak --> F[Pilih Alasan Penolakan]
    F --> G[Status Ditolak]
    G --> H[Pelapor Dapat Melihat Alasan melalui Halaman Pelacakan]

    E -- Ya --> I[Status Diverifikasi]
    I --> J{Jenis Laporan}

    J -- Perundungan --> K[Periksa Kelas Terkait]
    K --> L[Tugaskan kepada Wali Kelas]
    L --> M[Status Ditugaskan]

    J -- Kerusakan --> N[Periksa Lokasi Kerusakan]
    N --> O{Kerusakan Berkaitan dengan Kelas?}

    O -- Ya --> P[Tampilkan kepada Wali Kelas Terkait]
    O -- Tidak --> Q[Ditangani SuperAdmin atau Petugas Sekolah]

    P --> R[Status Sedang Ditangani]
    Q --> R
    M --> R

    R --> S[Tambahkan Catatan dan Bukti Penanganan]
    S --> T[Status Menunggu Konfirmasi]

    T --> U{Pelapor Mengonfirmasi?}

    U -- Sudah Selesai --> V[Status Selesai]
    U -- Belum Selesai --> W[Status Dibuka Kembali]

    W --> R
    V --> X[Laporan Diarsipkan]
```

---

# 13. Flowchart Akses Wali Kelas

```mermaid
flowchart TD
    A[Wali Kelas Login] --> B[Sistem Membaca Kelas yang Diawasi]
    B --> C[Sistem Mencari Laporan yang Berkaitan]

    C --> D{Laporan Ditemukan?}

    D -- Tidak --> E[Tampilkan Belum Ada Laporan]
    D -- Ya --> F[Tampilkan Daftar Laporan]

    F --> G[Wali Kelas Membuka Detail]
    G --> H{Berhubungan dengan Kelas yang Diawasi?}

    H -- Tidak --> I[Akses Ditolak]
    H -- Ya --> J[Tampilkan Detail Laporan]

    J --> K[Melihat Identitas Pelapor]
    K --> L[Melihat Kronologi]
    L --> M[Melihat Bukti]
    M --> N[Memberikan Catatan Tindak Lanjut]
    N --> O[Mengubah Status yang Diizinkan]
    O --> P[Simpan Riwayat Aktivitas]
```

---

# 14. Flowchart Pengelolaan QR Code

```mermaid
flowchart TD
    A[SuperAdmin Membuka Menu QR Code] --> B[Pilih Tambah QR Code]
    B --> C[Pilih Jenis QR Code]

    C --> D{Jenis QR}

    D -- Umum --> E[QR Mengarah ke Form Umum]
    D -- Per Kelas --> F[Pilih Kelas]
    D -- Per Lokasi --> G[Pilih Lokasi]

    E --> H[Sistem Membuat URL]
    F --> H
    G --> H

    H --> I[Sistem Membuat Gambar QR Code]
    I --> J[SuperAdmin Mengunduh QR Code]
    J --> K[QR Code Dicetak dan Dipasang]
```

---

# 15. Jenis QR Code

## 15.1 QR Code Umum

QR Code umum mengarah ke form kosong:

```text
https://laporin-sekolah.sch.id/lapor
```

Pelapor memilih sendiri kelas dan lokasi kejadian.

QR Code umum dapat dipasang di:

* Papan pengumuman.
* Website sekolah.
* Ruang guru.
* Lobi.
* Kantin.

---

## 15.2 QR Code Per Kelas

QR Code kelas dapat otomatis mengisi kelas terkait.

Contoh:

```text
https://laporin-sekolah.sch.id/lapor?q=XI-RPL-2
```

Ketika dipindai di kelas XI RPL 2:

```text
Kelas atau lokasi terkait: XI RPL 2
```

Field tersebut tetap dapat diubah jika kejadian terjadi di tempat lain.

---

## 15.3 QR Code Per Lokasi

QR Code lokasi otomatis mengisi tempat kejadian atau kerusakan.

Contoh:

```text
https://laporin-sekolah.sch.id/lapor?q=LAB-RPL
```

Data yang otomatis terisi:

```text
Lokasi: Laboratorium RPL
```

QR Code ini cocok untuk:

* Laboratorium.
* Perpustakaan.
* Toilet.
* Lapangan.
* Kantin.
* Ruang kelas.
* Ruang praktik.

---

# 16. Struktur Form Pelaporan

Website hanya mempunyai satu halaman formulir utama.

Bagian form berubah secara dinamis berdasarkan:

1. Jenis pelapor.
2. Jenis laporan.
3. QR Code yang dipindai.

---

# 17. Bagian Pertama — Informasi QR Code

Jika QR Code berasal dari kelas atau lokasi tertentu, sistem menampilkan:

```text
Anda mengakses Laporin melalui:

Lokasi: Ruang XI RPL 2
```

Pelapor dapat memilih:

```text
[Gunakan lokasi ini]
[Ubah lokasi]
```

---

# 18. Bagian Kedua — Identitas Pelapor

## Field umum

| Field         | Jenis Input | Wajib |
| ------------- | ----------- | ----: |
| Jenis pelapor | Dropdown    |    Ya |
| Nama lengkap  | Text        |    Ya |
| Nomor kontak  | Text        | Tidak |
| Email         | Email       | Tidak |

Pilihan jenis pelapor:

```text
Siswa
Guru
Staf
```

Nomor kontak dan email tidak wajib. Salah satu dapat digunakan jika pelapor ingin menerima pemberitahuan.

---

## 18.1 Form Identitas Siswa

Jika memilih siswa, tampilkan:

| Field        | Input    | Wajib |
| ------------ | -------- | ----: |
| Nama lengkap | Text     |    Ya |
| Kelas        | Dropdown |    Ya |
| Nomor absen  | Number   | Tidak |
| Nomor kontak | Text     | Tidak |

Contoh:

```text
Jenis Pelapor : Siswa
Nama           : Muhammad Faris Azmiarif
Kelas          : XI RPL 2
Nomor Absen    : 18
```

---

## 18.2 Form Identitas Guru

Jika memilih guru, tampilkan:

| Field          | Input    | Wajib |
| -------------- | -------- | ----: |
| Nama lengkap   | Text     |    Ya |
| Mata pelajaran | Dropdown |    Ya |
| Nomor kontak   | Text     | Tidak |

Contoh mata pelajaran:

```text
Bahasa Indonesia
Bahasa Inggris
Matematika
Pendidikan Pancasila
Pendidikan Agama
Pemrograman Web
Basis Data
Informatika
Produktif RPL
PJOK
Lainnya
```

---

## 18.3 Form Identitas Staf

Jika memilih staf, tampilkan:

| Field            | Input    | Wajib |
| ---------------- | -------- | ----: |
| Nama lengkap     | Text     |    Ya |
| Unit atau bagian | Dropdown |    Ya |
| Nomor kontak     | Text     | Tidak |

Contoh unit staf:

```text
Tata Usaha
Perpustakaan
Laboratorium
Keamanan
Kebersihan
Sarana dan Prasarana
Kantin
Lainnya
```

---

# 19. Bagian Ketiga — Jenis Laporan

Pelapor memilih:

```text
Perundungan atau Bullying
Kerusakan Barang atau Fasilitas
```

Setelah dipilih, bagian detail laporan berubah secara otomatis.

---

# 20. Form Laporan Perundungan

| Field                | Jenis Input   | Wajib |
| -------------------- | ------------- | ----: |
| Judul laporan        | Text          |    Ya |
| Jenis perundungan    | Dropdown      |    Ya |
| Posisi pelapor       | Dropdown      |    Ya |
| Nama korban          | Text          |    Ya |
| Kelas korban         | Dropdown      |    Ya |
| Nama terduga pelaku  | Text          | Tidak |
| Kelas terduga pelaku | Dropdown      | Tidak |
| Kelas terkait        | Dropdown      |    Ya |
| Tanggal kejadian     | Date          |    Ya |
| Waktu kejadian       | Time          | Tidak |
| Lokasi kejadian      | Dropdown/Text |    Ya |
| Kronologi            | Textarea      |    Ya |
| Nama saksi           | Text          | Tidak |
| Dampak kejadian      | Textarea      | Tidak |
| Bukti                | File          | Tidak |
| Tingkat urgensi      | Dropdown      |    Ya |

## Posisi pelapor

```text
Saya adalah korban
Saya melihat kejadian
Saya menerima informasi dari korban
Saya adalah guru atau staf yang mengetahui kejadian
Lainnya
```

## Jenis perundungan

```text
Perundungan verbal
Perundungan fisik
Perundungan sosial
Perundungan digital
Ancaman
Pengucilan
Pemaksaan
Pelecehan
Perusakan barang pribadi
Lainnya
```

## Tingkat urgensi

```text
Rendah
Sedang
Tinggi
Darurat
```

Jika memilih darurat, tampilkan:

> Jika terdapat ancaman keselamatan langsung, segera hubungi guru, wali kelas, petugas sekolah, orang tua, atau pihak yang dapat memberikan bantuan. Jangan hanya menunggu laporan website diproses.

---

# 21. Form Laporan Kerusakan

| Field                      | Jenis Input   | Wajib |
| -------------------------- | ------------- | ----: |
| Judul laporan              | Text          |    Ya |
| Nama barang atau fasilitas | Text          |    Ya |
| Kategori barang            | Dropdown      |    Ya |
| Lokasi kerusakan           | Dropdown/Text |    Ya |
| Kelas terkait              | Dropdown      | Tidak |
| Tanggal ditemukan          | Date          |    Ya |
| Waktu ditemukan            | Time          | Tidak |
| Kondisi barang             | Dropdown      |    Ya |
| Deskripsi kerusakan        | Textarea      |    Ya |
| Dugaan penyebab            | Textarea      | Tidak |
| Foto kerusakan             | File          |    Ya |
| Tingkat prioritas          | Dropdown      |    Ya |

## Kategori barang

```text
Meja dan kursi
Peralatan kelas
Peralatan elektronik
Komputer
Proyektor
Peralatan laboratorium
Peralatan olahraga
Pintu dan jendela
Lampu dan listrik
Jaringan internet
Toilet
Fasilitas umum
Lainnya
```

## Kondisi barang

```text
Rusak ringan
Rusak sedang
Rusak berat
Tidak dapat digunakan
Berbahaya
```

## Tingkat prioritas

```text
Rendah
Sedang
Tinggi
Darurat
```

---

# 22. Bagian Pernyataan Pelapor

Sebelum laporan dikirim, pelapor wajib mencentang:

```text
Saya menyatakan bahwa informasi yang saya masukkan sesuai dengan
kejadian yang saya ketahui dan tidak dibuat untuk merugikan pihak lain.
```

Checkbox:

```text
[ ] Saya menyetujui pernyataan tersebut
```

Laporan tidak dapat dikirim jika checkbox belum dicentang.

---

# 23. Verifikasi Anti-Spam

Karena form tidak menggunakan login, sistem harus mempunyai perlindungan dari laporan palsu dan spam.

Perlindungan minimum:

* CAPTCHA.
* Rate limiting.
* Validasi sisi server.
* Honeypot tersembunyi.
* Pembatasan jumlah laporan dari satu alamat IP.
* Pembatasan ukuran file.
* Pemeriksaan jenis file.
* Pendeteksian pengiriman berulang.
* Waktu minimum pengisian form.
* Penyimpanan audit teknis.

Contoh aturan:

```text
Maksimal 5 laporan dalam 30 menit dari perangkat atau IP yang sama.
```

Pembatasan tidak boleh terlalu ketat agar laporan penting tetap dapat dikirim.

---

# 24. Halaman Berhasil Mengirim Laporan

Setelah laporan berhasil dikirim, tampilkan:

```text
Laporan berhasil dikirim.

Nomor Laporan:
LPR-2026-07-00001

Kode Akses:
482913

Simpan nomor laporan dan kode akses tersebut untuk memeriksa
perkembangan laporan.

[Salin Informasi]
[Unduh Bukti Laporan]
[Lacak Laporan]
```

Kode akses hanya ditampilkan pada pelapor dan disimpan dalam bentuk hash di database.

---

# 25. Pelacakan Tanpa Akun

Alamat pelacakan:

```text
https://laporin-sekolah.sch.id/lacak
```

Field:

```text
Nomor Laporan:
[........................]

Kode Akses:
[......]

[Cari Laporan]
```

Informasi yang dapat dilihat pelapor:

* Nomor laporan.
* Jenis laporan.
* Tanggal laporan.
* Status.
* Riwayat status publik.
* Pesan dari pihak sekolah.
* Permintaan informasi tambahan.
* Bukti penyelesaian.
* Tombol konfirmasi selesai.
* Tombol tambahkan informasi.

Informasi yang tidak boleh terlihat:

* Catatan internal.
* Identitas petugas tertentu jika bersifat rahasia.
* Data laporan lain.
* Audit log.
* Percakapan internal sekolah.

---

# 26. Status Laporan

| Status                        | Keterangan                             |
| ----------------------------- | -------------------------------------- |
| Menunggu Verifikasi           | Laporan baru dikirim                   |
| Memerlukan Informasi Tambahan | Data belum lengkap                     |
| Diverifikasi                  | Laporan dinyatakan dapat diproses      |
| Ditolak                       | Laporan tidak dapat diproses           |
| Ditugaskan                    | Laporan diberikan kepada pihak terkait |
| Sedang Ditangani              | Proses penanganan sedang berjalan      |
| Menunggu Konfirmasi           | Penanganan dinyatakan selesai          |
| Dibuka Kembali                | Masalah belum selesai                  |
| Selesai                       | Penanganan telah selesai               |
| Diarsipkan                    | Laporan sudah ditutup                  |

---

# 27. Alur Status

```text
Menunggu Verifikasi
        ↓
Diverifikasi
        ↓
Ditugaskan
        ↓
Sedang Ditangani
        ↓
Menunggu Konfirmasi
        ↓
Selesai
        ↓
Diarsipkan
```

Alur alternatif:

```text
Menunggu Verifikasi
        ↓
Memerlukan Informasi Tambahan
        ↓
Diverifikasi
```

Alur penolakan:

```text
Menunggu Verifikasi
        ↓
Ditolak
```

Alur pembukaan kembali:

```text
Menunggu Konfirmasi
        ↓
Dibuka Kembali
        ↓
Sedang Ditangani
```

---

# 28. Aturan Akses Wali Kelas

Wali Kelas dapat melihat laporan jika memenuhi salah satu kondisi:

```text
Kelas pelapor sama dengan kelas yang diawasi
```

atau:

```text
Kelas terkait sama dengan kelas yang diawasi
```

atau:

```text
Kelas korban sama dengan kelas yang diawasi
```

atau:

```text
Laporan secara langsung ditugaskan oleh SuperAdmin
```

Contoh pertama:

```text
Pelapor       : Siswa
Kelas Pelapor : XI RPL 2
Wali Kelas    : Wali Kelas XI RPL 2

Hasil:
Wali kelas dapat melihat laporan.
```

Contoh kedua:

```text
Pelapor       : Guru
Mata Pelajaran: Pemrograman Web
Kelas Terkait : XI RPL 2

Hasil:
Wali kelas XI RPL 2 dapat melihat laporan.
```

Contoh ketiga:

```text
Pelapor       : Staf Laboratorium
Lokasi        : Laboratorium RPL
Kelas Terkait : XI RPL 2

Hasil:
Wali kelas XI RPL 2 dapat melihat laporan jika laporan ditandai
berkaitan dengan kelas tersebut.
```

---

# 29. Halaman Website

## 29.1 Halaman Publik

* Beranda.
* Tentang Laporin.
* Panduan Pelaporan.
* Form Laporan.
* Lacak Laporan.
* Informasi Darurat.
* Kebijakan Privasi.
* Login Pengelola.

## 29.2 Halaman SuperAdmin

* Dashboard.
* Semua Laporan.
* Laporan Perundungan.
* Laporan Kerusakan.
* Detail Laporan.
* Verifikasi Laporan.
* Penugasan Laporan.
* Manajemen Wali Kelas.
* Manajemen Kelas.
* Manajemen Mata Pelajaran.
* Manajemen Unit Staf.
* Manajemen Lokasi.
* Manajemen QR Code.
* Statistik.
* Ekspor Laporan.
* Audit Log.
* Pengaturan Website.
* Profil.

## 29.3 Halaman Wali Kelas

* Dashboard.
* Laporan Kelas.
* Detail Laporan.
* Catatan Tindak Lanjut.
* Riwayat Penanganan.
* Rekap Kelas.
* Profil.

---

# 30. Dashboard SuperAdmin

Dashboard menampilkan:

* Total laporan.
* Laporan baru.
* Laporan perundungan.
* Laporan kerusakan.
* Laporan menunggu verifikasi.
* Laporan sedang ditangani.
* Laporan selesai.
* Laporan ditolak.
* Laporan darurat.
* Laporan berdasarkan kelas.
* Laporan berdasarkan lokasi.
* Laporan berdasarkan bulan.
* Rata-rata waktu penanganan.
* Daftar laporan terbaru.
* Daftar laporan terlambat ditangani.
* Aktivitas pengelola terbaru.

---

# 31. Dashboard Wali Kelas

Dashboard menampilkan:

* Nama wali kelas.
* Kelas yang diawasi.
* Jumlah laporan kelas.
* Laporan baru.
* Laporan perundungan.
* Kerusakan di kelas.
* Laporan sedang ditangani.
* Laporan selesai.
* Laporan dengan urgensi tinggi.
* Daftar laporan terbaru.
* Filter status.
* Filter tanggal.
* Filter jenis laporan.

---

# 32. Struktur Database Revisi

## 32.1 Tabel users

Tabel ini hanya menyimpan SuperAdmin dan Wali Kelas.

| Kolom         | Tipe                |
| ------------- | ------------------- |
| id            | BIGINT              |
| name          | VARCHAR             |
| email         | VARCHAR             |
| password      | VARCHAR             |
| role          | ENUM                |
| phone         | VARCHAR, nullable   |
| is_active     | BOOLEAN             |
| last_login_at | TIMESTAMP, nullable |
| created_at    | TIMESTAMP           |
| updated_at    | TIMESTAMP           |
| deleted_at    | TIMESTAMP, nullable |

Nilai role:

```text
superadmin
wali_kelas
```

Tidak ada role pelapor di tabel users.

---

## 32.2 Tabel classes

| Kolom         | Tipe              |
| ------------- | ----------------- |
| id            | BIGINT            |
| class_name    | VARCHAR           |
| grade_level   | VARCHAR           |
| major         | VARCHAR           |
| academic_year | VARCHAR           |
| room_name     | VARCHAR, nullable |
| is_active     | BOOLEAN           |
| created_at    | TIMESTAMP         |
| updated_at    | TIMESTAMP         |

---

## 32.3 Tabel subjects

| Kolom        | Tipe      |
| ------------ | --------- |
| id           | BIGINT    |
| subject_name | VARCHAR   |
| is_active    | BOOLEAN   |
| created_at   | TIMESTAMP |
| updated_at   | TIMESTAMP |

---

## 32.4 Tabel staff_units

| Kolom      | Tipe      |
| ---------- | --------- |
| id         | BIGINT    |
| unit_name  | VARCHAR   |
| is_active  | BOOLEAN   |
| created_at | TIMESTAMP |
| updated_at | TIMESTAMP |

---

## 32.5 Tabel locations

| Kolom         | Tipe             |
| ------------- | ---------------- |
| id            | BIGINT           |
| location_name | VARCHAR          |
| location_type | VARCHAR          |
| class_id      | BIGINT, nullable |
| is_active     | BOOLEAN          |
| created_at    | TIMESTAMP        |
| updated_at    | TIMESTAMP        |

---

## 32.6 Tabel homeroom_classes

| Kolom            | Tipe      |
| ---------------- | --------- |
| id               | BIGINT    |
| homeroom_user_id | BIGINT    |
| class_id         | BIGINT    |
| academic_year    | VARCHAR   |
| created_at       | TIMESTAMP |
| updated_at       | TIMESTAMP |

---

## 32.7 Tabel qr_codes

| Kolom         | Tipe             |
| ------------- | ---------------- |
| id            | BIGINT           |
| qr_identifier | VARCHAR          |
| qr_name       | VARCHAR          |
| qr_type       | ENUM             |
| class_id      | BIGINT, nullable |
| location_id   | BIGINT, nullable |
| target_url    | TEXT             |
| is_active     | BOOLEAN          |
| scan_count    | BIGINT           |
| created_by    | BIGINT           |
| created_at    | TIMESTAMP        |
| updated_at    | TIMESTAMP        |

Nilai qr_type:

```text
general
class
location
```

---

## 32.8 Tabel reports

| Kolom                   | Tipe                |
| ----------------------- | ------------------- |
| id                      | BIGINT              |
| report_number           | VARCHAR             |
| public_token            | UUID                |
| access_code_hash        | VARCHAR             |
| qr_code_id              | BIGINT, nullable    |
| reporter_type           | ENUM                |
| reporter_name           | VARCHAR             |
| reporter_class_id       | BIGINT, nullable    |
| reporter_absence_number | INTEGER, nullable   |
| reporter_subject_id     | BIGINT, nullable    |
| reporter_staff_unit_id  | BIGINT, nullable    |
| reporter_phone          | VARCHAR, nullable   |
| reporter_email          | VARCHAR, nullable   |
| report_type             | ENUM                |
| title                   | VARCHAR             |
| related_class_id        | BIGINT, nullable    |
| location_id             | BIGINT, nullable    |
| custom_location         | VARCHAR, nullable   |
| incident_date           | DATE                |
| incident_time           | TIME, nullable      |
| description             | TEXT                |
| urgency                 | ENUM                |
| status                  | ENUM                |
| consent_accepted_at     | TIMESTAMP           |
| rejection_reason        | TEXT, nullable      |
| assigned_to_user_id     | BIGINT, nullable    |
| verified_by             | BIGINT, nullable    |
| verified_at             | TIMESTAMP, nullable |
| submitted_ip_hash       | VARCHAR, nullable   |
| submitted_user_agent    | TEXT, nullable      |
| created_at              | TIMESTAMP           |
| updated_at              | TIMESTAMP           |
| deleted_at              | TIMESTAMP, nullable |

Nilai reporter_type:

```text
siswa
guru
staff
```

Nilai report_type:

```text
bullying
damage
```

---

## 32.9 Tabel bullying_details

| Kolom                  | Tipe              |
| ---------------------- | ----------------- |
| id                     | BIGINT            |
| report_id              | BIGINT            |
| reporter_position      | VARCHAR           |
| bullying_type          | VARCHAR           |
| victim_name            | VARCHAR           |
| victim_class_id        | BIGINT            |
| alleged_actor_name     | VARCHAR, nullable |
| alleged_actor_class_id | BIGINT, nullable  |
| witness_name           | VARCHAR, nullable |
| impact_description     | TEXT, nullable    |
| created_at             | TIMESTAMP         |
| updated_at             | TIMESTAMP         |

---

## 32.10 Tabel damage_details

| Kolom            | Tipe           |
| ---------------- | -------------- |
| id               | BIGINT         |
| report_id        | BIGINT         |
| item_name        | VARCHAR        |
| item_category    | VARCHAR        |
| damage_condition | VARCHAR        |
| suspected_cause  | TEXT, nullable |
| priority         | ENUM           |
| created_at       | TIMESTAMP      |
| updated_at       | TIMESTAMP      |

---

## 32.11 Tabel report_attachments

| Kolom               | Tipe             |
| ------------------- | ---------------- |
| id                  | BIGINT           |
| report_id           | BIGINT           |
| uploaded_by_user_id | BIGINT, nullable |
| uploader_type       | ENUM             |
| original_name       | VARCHAR          |
| stored_name         | VARCHAR          |
| file_path           | VARCHAR          |
| mime_type           | VARCHAR          |
| file_size           | BIGINT           |
| attachment_type     | VARCHAR          |
| created_at          | TIMESTAMP        |

Nilai uploader_type:

```text
reporter
superadmin
wali_kelas
```

---

## 32.12 Tabel report_notes

| Kolom       | Tipe             |
| ----------- | ---------------- |
| id          | BIGINT           |
| report_id   | BIGINT           |
| user_id     | BIGINT, nullable |
| author_type | ENUM             |
| note        | TEXT             |
| visibility  | ENUM             |
| created_at  | TIMESTAMP        |
| updated_at  | TIMESTAMP        |

Nilai visibility:

```text
internal
reporter_visible
```

Nilai author_type:

```text
reporter
superadmin
wali_kelas
```

---

## 32.13 Tabel report_status_histories

| Kolom              | Tipe             |
| ------------------ | ---------------- |
| id                 | BIGINT           |
| report_id          | BIGINT           |
| changed_by_user_id | BIGINT, nullable |
| actor_type         | VARCHAR          |
| previous_status    | VARCHAR          |
| new_status         | VARCHAR          |
| public_note        | TEXT, nullable   |
| internal_note      | TEXT, nullable   |
| created_at         | TIMESTAMP        |

---

## 32.14 Tabel notifications

| Kolom      | Tipe                |
| ---------- | ------------------- |
| id         | UUID                |
| user_id    | BIGINT              |
| title      | VARCHAR             |
| message    | TEXT                |
| report_id  | BIGINT, nullable    |
| read_at    | TIMESTAMP, nullable |
| created_at | TIMESTAMP           |

Notifikasi dalam tabel ini digunakan untuk SuperAdmin dan Wali Kelas.

---

## 32.15 Tabel audit_logs

| Kolom           | Tipe              |
| --------------- | ----------------- |
| id              | BIGINT            |
| user_id         | BIGINT, nullable  |
| actor_type      | VARCHAR           |
| action          | VARCHAR           |
| model_type      | VARCHAR           |
| model_id        | BIGINT            |
| old_values      | JSON, nullable    |
| new_values      | JSON, nullable    |
| ip_address_hash | VARCHAR, nullable |
| user_agent      | TEXT, nullable    |
| created_at      | TIMESTAMP         |

---

# 33. Relasi Database

```mermaid
erDiagram
    USERS ||--o{ HOMEROOM_CLASSES : mengawasi
    CLASSES ||--o{ HOMEROOM_CLASSES : diawasi

    USERS ||--o{ QR_CODES : membuat
    CLASSES ||--o{ QR_CODES : memiliki
    LOCATIONS ||--o{ QR_CODES : memiliki

    CLASSES ||--o{ REPORTS : reporter_class
    CLASSES ||--o{ REPORTS : related_class
    SUBJECTS ||--o{ REPORTS : reporter_subject
    STAFF_UNITS ||--o{ REPORTS : reporter_unit
    LOCATIONS ||--o{ REPORTS : lokasi
    QR_CODES ||--o{ REPORTS : sumber

    REPORTS ||--o| BULLYING_DETAILS : memiliki
    REPORTS ||--o| DAMAGE_DETAILS : memiliki
    REPORTS ||--o{ REPORT_ATTACHMENTS : memiliki
    REPORTS ||--o{ REPORT_NOTES : memiliki
    REPORTS ||--o{ REPORT_STATUS_HISTORIES : memiliki

    USERS ||--o{ REPORT_NOTES : menulis
    USERS ||--o{ REPORT_STATUS_HISTORIES : mengubah
    USERS ||--o{ AUDIT_LOGS : menghasilkan
```

---

# 34. Nomor Laporan dan Kode Akses

## Nomor laporan

Format:

```text
LPR-2026-07-00001
```

Penjelasan:

```text
LPR   = Kode aplikasi
2026  = Tahun
07    = Bulan
00001 = Nomor urut
```

## Kode akses

Kode akses terdiri dari enam angka acak:

```text
482913
```

Kode tidak boleh menggunakan urutan sederhana seperti:

```text
123456
111111
000001
```

Kode akses disimpan dalam bentuk hash.

---

# 35. Validasi Form

## Validasi identitas

* Jenis pelapor wajib dipilih.
* Nama minimal tiga karakter.
* Siswa wajib memilih kelas.
* Guru wajib memilih mata pelajaran.
* Staf wajib memilih unit.
* Nomor kontak hanya boleh berisi karakter yang valid.
* Email harus menggunakan format yang benar.

## Validasi laporan

* Judul minimal lima karakter.
* Deskripsi minimal dua puluh karakter.
* Tanggal kejadian tidak boleh melebihi hari ini.
* Jenis laporan wajib dipilih.
* Tingkat urgensi wajib dipilih.
* Pernyataan kebenaran data wajib disetujui.

## Validasi file

File yang diperbolehkan:

```text
JPG
JPEG
PNG
WEBP
PDF
MP4
```

Batas ukuran yang disarankan:

```text
Gambar : maksimal 5 MB
PDF    : maksimal 10 MB
Video  : maksimal 20 MB
```

Server harus memeriksa:

* MIME type.
* Ekstensi.
* Ukuran.
* Nama file.
* Isi file.
* Hak akses file.

---

# 36. Keamanan File Bukti

File bukti tidak boleh disimpan langsung dalam folder publik.

Alur membuka bukti:

```text
Pengguna meminta file
        ↓
Controller memeriksa hak akses
        ↓
Sistem memastikan pengguna berwenang
        ↓
File dikirim melalui response aplikasi
```

URL file tidak boleh dapat ditebak.

Contoh URL yang harus dihindari:

```text
/uploads/bukti1.jpg
/uploads/bukti2.jpg
```

Gunakan nama acak:

```text
storage/reports/7f0c8b27-8c98-4aa2-bukti.enc
```

---

# 37. Privasi Data Pelapor

Karena laporan bullying dapat mengandung informasi sensitif, sistem harus menerapkan:

1. Identitas pelapor tidak ditampilkan di halaman publik.
2. Nomor laporan tidak cukup untuk membuka laporan.
3. Pelapor harus memasukkan kode akses.
4. SuperAdmin dapat melihat seluruh identitas.
5. Wali Kelas hanya dapat melihat laporan yang berkaitan dengan kelasnya.
6. Catatan internal tidak terlihat oleh pelapor.
7. Bukti laporan tidak dapat dibuka tanpa pemeriksaan akses.
8. Password pengelola disimpan menggunakan hashing.
9. Data kontak tidak digunakan di luar penanganan laporan.
10. Aktivitas pengelola dicatat dalam audit log.
11. Data sensitif tidak boleh muncul dalam URL.
12. Halaman pelacakan harus mempunyai rate limiting.
13. Kode akses tidak boleh dicatat dalam log biasa.

---

# 38. Aturan Bisnis

## 38.1 Aturan Pelapor

1. Pelapor tidak perlu login.
2. Pelapor wajib mengisi identitas.
3. Pelapor wajib memilih jenis pelapor.
4. Pelapor wajib memilih jenis laporan.
5. Pelapor hanya dapat melihat laporan menggunakan nomor dan kode akses.
6. Pelapor wajib menyimpan kode akses.
7. Pelapor tidak dapat mengubah isi utama laporan setelah dikirim.
8. Pelapor dapat menambahkan informasi tambahan.
9. Pelapor dapat mengonfirmasi penyelesaian.
10. Pelapor tidak dapat melihat catatan internal.

## 38.2 Aturan SuperAdmin

1. SuperAdmin wajib login.
2. SuperAdmin dapat mengelola seluruh data.
3. SuperAdmin memverifikasi laporan.
4. SuperAdmin wajib memberikan alasan jika menolak laporan.
5. SuperAdmin menentukan kelas terkait.
6. SuperAdmin menugaskan laporan kepada Wali Kelas.
7. Penghapusan menggunakan soft delete.
8. Setiap perubahan dicatat dalam audit log.

## 38.3 Aturan Wali Kelas

1. Wali Kelas wajib login.
2. Wali Kelas hanya melihat kelas yang diawasi.
3. Akses diperiksa melalui middleware dan policy.
4. Perubahan URL tidak boleh membuka laporan kelas lain.
5. Wali Kelas tidak dapat menghapus laporan.
6. Wali Kelas hanya dapat mengubah status tertentu.
7. Semua aktivitas dicatat.

## 38.4 Aturan QR Code

1. QR Code dapat diaktifkan atau dinonaktifkan.
2. QR Code mempunyai identifier unik.
3. QR Code tidak menyimpan data pribadi.
4. QR Code hanya mengarah ke form resmi.
5. QR Code kelas dapat mengisi kelas secara otomatis.
6. QR Code lokasi dapat mengisi lokasi secara otomatis.
7. Scan count hanya digunakan untuk statistik.
8. QR Code yang dinonaktifkan tidak dapat digunakan untuk mengirim laporan.

---

# 39. Status yang Dapat Diubah Wali Kelas

Wali Kelas hanya dapat melakukan perubahan berikut:

```text
Ditugaskan → Sedang Ditangani
Sedang Ditangani → Menunggu Konfirmasi
Dibuka Kembali → Sedang Ditangani
```

Wali Kelas tidak dapat:

```text
Menolak laporan
Menghapus laporan
Mengarsipkan laporan
Mengubah identitas pelapor
Mengubah kelas pengawasan
```

---

# 40. Kebutuhan Fungsional

## Modul Form Publik

* Membaca parameter QR Code.
* Menampilkan form dinamis.
* Mengisi kelas atau lokasi secara otomatis.
* Validasi identitas.
* Validasi laporan.
* Upload bukti.
* CAPTCHA.
* Persetujuan pernyataan.
* Membuat nomor laporan.
* Membuat kode akses.
* Menampilkan bukti pengiriman.

## Modul Pelacakan

* Memeriksa nomor laporan.
* Memeriksa kode akses.
* Menampilkan status.
* Menampilkan riwayat publik.
* Menampilkan permintaan informasi tambahan.
* Menerima informasi tambahan.
* Menerima konfirmasi selesai.

## Modul SuperAdmin

* Login.
* Dashboard.
* CRUD pengguna.
* CRUD kelas.
* CRUD mata pelajaran.
* CRUD unit staf.
* CRUD lokasi.
* CRUD QR Code.
* CRUD laporan.
* Verifikasi laporan.
* Penolakan laporan.
* Penugasan laporan.
* Status laporan.
* Statistik.
* Ekspor.
* Audit log.

## Modul Wali Kelas

* Login.
* Dashboard kelas.
* Daftar laporan kelas.
* Detail laporan.
* Catatan tindak lanjut.
* Perubahan status terbatas.
* Rekap laporan.

---

# 41. Kebutuhan Nonfungsional

## Keamanan

* HTTPS.
* CSRF protection.
* Content Security Policy.
* Rate limiting.
* Server-side validation.
* Authorization policy.
* CAPTCHA.
* Password hashing.
* Audit log.
* File access protection.

## Performa

* Form dimuat kurang dari tiga detik pada kondisi normal.
* Daftar laporan menggunakan pagination.
* Database menggunakan index.
* Gambar dikompresi.
* Query menggunakan eager loading jika diperlukan.
* QR Code dapat dibuka dengan cepat melalui perangkat seluler.

## Kemudahan Penggunaan

* Tampilan mobile-first.
* Tombol berukuran cukup besar.
* Form tidak terlalu panjang dalam satu layar.
* Form dibagi menjadi beberapa langkah.
* Tersedia indikator progres.
* Pesan kesalahan mudah dipahami.
* Tidak ada kewajiban login bagi pelapor.

## Ketersediaan

* Backup database berkala.
* Backup file bukti.
* Log kesalahan.
* Halaman kesalahan yang informatif.
* Pemulihan laporan yang terhapus.

---

# 42. Desain Form Multi-Step

Agar pelapor tidak merasa form terlalu panjang, form dibagi menjadi empat langkah.

## Langkah 1 — Identitas

```text
Jenis pelapor
Nama
Kelas atau mata pelajaran atau unit staf
Kontak opsional
```

## Langkah 2 — Jenis Laporan

```text
Perundungan
Kerusakan fasilitas
```

## Langkah 3 — Detail Kejadian

```text
Judul
Tanggal
Lokasi
Kronologi
Data korban atau barang
Bukti
Urgensi
```

## Langkah 4 — Konfirmasi

```text
Ringkasan data
Pernyataan kebenaran
CAPTCHA
Tombol kirim
```

Progress bar:

```text
Identitas → Jenis Laporan → Detail → Konfirmasi
```

---

# 43. Contoh Tampilan Form

```text
LAPORIN

Langkah 1 dari 4 — Identitas Pelapor

Jenis Pelapor
[ Siswa ▼ ]

Nama Lengkap
[ Muhammad Faris Azmiarif ]

Kelas
[ XI RPL 2 ▼ ]

Nomor Absen
[ 18 ]

Nomor Kontak — Opsional
[ 08xxxxxxxxxx ]

[ Selanjutnya ]
```

Langkah berikutnya:

```text
Langkah 2 dari 4 — Jenis Laporan

Apa yang ingin dilaporkan?

[ Perundungan atau Bullying ]

[ Kerusakan Barang atau Fasilitas ]

[ Kembali ] [ Selanjutnya ]
```

---

# 44. Use Case

## Pelapor

* Memindai QR Code.
* Membuka form.
* Memilih jenis pelapor.
* Mengisi identitas.
* Memilih jenis laporan.
* Mengisi kronologi.
* Mengunggah bukti.
* Mengirim laporan.
* Menerima nomor laporan.
* Menerima kode akses.
* Melacak status.
* Menambahkan informasi.
* Mengonfirmasi penyelesaian.

## SuperAdmin

* Login.
* Mengelola Wali Kelas.
* Mengelola kelas.
* Mengelola mata pelajaran.
* Mengelola unit staf.
* Mengelola lokasi.
* Mengelola QR Code.
* Melihat seluruh laporan.
* Memverifikasi laporan.
* Menolak laporan.
* Menugaskan laporan.
* Mengubah status.
* Mengunduh laporan.
* Melihat statistik.
* Melihat audit log.

## Wali Kelas

* Login.
* Melihat laporan kelas.
* Membuka detail.
* Melihat identitas pelapor.
* Melihat bukti.
* Menambahkan tindak lanjut.
* Mengubah status terbatas.
* Mengunduh rekap kelas.

---

# 45. Acceptance Criteria

## QR Code

* QR Code dapat dipindai melalui kamera HP.
* QR Code membuka halaman form resmi.
* QR umum membuka form kosong.
* QR kelas mengisi kelas otomatis.
* QR lokasi mengisi lokasi otomatis.
* QR yang dinonaktifkan tidak dapat digunakan.
* SuperAdmin dapat mengunduh gambar QR.

## Form Pelapor

* Pelapor tidak diminta login.
* Pelapor tidak diminta membuat akun.
* Siswa dapat memilih kelas.
* Guru dapat memilih mata pelajaran.
* Staf dapat memilih unit.
* Form berubah berdasarkan jenis pelapor.
* Form berubah berdasarkan jenis laporan.
* Pelapor dapat mengunggah bukti.
* CAPTCHA harus berhasil.
* Pernyataan wajib dicentang.
* Laporan mendapatkan nomor unik.
* Laporan mendapatkan kode akses.

## Pelacakan

* Nomor laporan saja tidak cukup untuk membuka data.
* Nomor laporan dan kode yang benar membuka laporan.
* Kode salah menghasilkan pesan kesalahan.
* Pelapor hanya melihat data publik.
* Pelapor dapat menambahkan informasi.
* Pelapor dapat mengonfirmasi penyelesaian.

## SuperAdmin

* SuperAdmin dapat melihat seluruh laporan.
* SuperAdmin dapat memverifikasi laporan.
* SuperAdmin dapat menolak laporan dengan alasan.
* SuperAdmin dapat menugaskan laporan.
* SuperAdmin dapat mengelola QR Code.
* SuperAdmin dapat mengelola kelas dan lokasi.
* Semua perubahan tersimpan dalam audit log.

## Wali Kelas

* Wali Kelas hanya melihat kelasnya.
* Wali Kelas tidak dapat membuka laporan kelas lain.
* Wali Kelas dapat melihat laporan yang ditugaskan.
* Wali Kelas dapat menambahkan catatan.
* Wali Kelas dapat memperbarui status terbatas.
* Wali Kelas tidak dapat menghapus laporan.

---

# 46. Fitur MVP

Fitur yang wajib selesai pada versi pertama:

1. Login SuperAdmin.
2. Login Wali Kelas.
3. Manajemen role.
4. Manajemen kelas.
5. Manajemen mata pelajaran.
6. Manajemen unit staf.
7. Manajemen lokasi.
8. QR Code umum.
9. Form pelaporan tanpa login.
10. Form identitas dinamis.
11. Laporan perundungan.
12. Laporan kerusakan.
13. Upload foto.
14. CAPTCHA.
15. Nomor laporan.
16. Kode akses.
17. Halaman pelacakan.
18. Verifikasi laporan.
19. Penugasan Wali Kelas.
20. Status laporan.
21. Catatan tindak lanjut.
22. Dashboard SuperAdmin.
23. Dashboard Wali Kelas.
24. Pembatasan akses kelas.
25. Riwayat status.
26. Ekspor PDF sederhana.

---

# 47. Fitur Pengembangan Berikutnya

Setelah MVP selesai:

* QR Code per kelas.
* QR Code per lokasi.
* Notifikasi WhatsApp.
* Notifikasi email.
* Mode identitas rahasia.
* Jadwal pertemuan dengan Wali Kelas.
* Penugasan kepada guru BK.
* Penugasan kepada petugas sarana prasarana.
* Sistem batas waktu penanganan.
* Pengingat laporan belum diproses.
* Multi-sekolah.
* Aplikasi Android.
* Dashboard kepala sekolah.
* Statistik tren perundungan.
* Deteksi laporan duplikat.
* Sistem survei kepuasan.
* Kode akses dikirim ke nomor kontak.
* PWA agar website dapat dipasang seperti aplikasi.

---

# 48. Teknologi yang Disarankan

```text
Backend          : PHP 8.3 atau lebih baru
Framework        : Laravel
Frontend         : Blade
CSS              : Bootstrap 5
JavaScript       : Alpine.js atau JavaScript biasa
Database         : MySQL atau MariaDB
Authentication   : Laravel Breeze
Authorization    : Laravel Policy dan Middleware
Role Permission  : Spatie Laravel Permission
QR Code          : Simple QR Code
PDF              : DomPDF
Chart            : Chart.js
CAPTCHA          : Cloudflare Turnstile atau reCAPTCHA
Audit Log        : Spatie Activitylog
File Storage     : Laravel Private Storage
Version Control  : GitHub
```

---

# 49. Pembagian Tugas Tim Tiga Orang

## Anggota 1 — Backend dan Database

* Membuat database.
* Membuat migration.
* Membuat model.
* Membuat relasi.
* Membuat login pengelola.
* Membuat role dan permission.
* Membuat proses laporan.
* Membuat kode akses.
* Membuat pelacakan laporan.
* Membuat authorization Wali Kelas.
* Membuat audit log.

## Anggota 2 — Frontend dan UI/UX

* Membuat halaman publik.
* Membuat form multi-step.
* Membuat form dinamis.
* Membuat dashboard.
* Membuat halaman pelacakan.
* Membuat halaman detail.
* Membuat tampilan responsif.
* Membuat progress bar.
* Membuat pesan validasi.

## Anggota 3 — QR Code, File, Testing, dan Deployment

* Membuat modul QR Code.
* Membuat download QR.
* Membuat upload file.
* Membuat akses file privat.
* Membuat PDF.
* Mengintegrasikan CAPTCHA.
* Melakukan testing.
* Memeriksa keamanan.
* Membuat dokumentasi.
* Melakukan deployment.

---

# 50. Kesimpulan Revisi

Pada rancangan terbaru, Laporin tidak lagi mewajibkan pelapor untuk login.

Pelapor cukup:

```text
Pindai QR Code
Isi identitas
Isi laporan
Kirim
Simpan nomor laporan dan kode akses
```

SuperAdmin dan Wali Kelas tetap menggunakan login karena keduanya dapat membuka data sensitif dan melakukan tindak lanjut.

Struktur aktor menjadi:

```text
SuperAdmin  : mempunyai akun dan akses penuh
Wali Kelas  : mempunyai akun dan akses berdasarkan kelas
Pelapor     : tidak mempunyai akun dan mengakses melalui QR Code
```

Untuk tetap memberikan akses pemantauan tanpa login, setiap laporan menghasilkan:

```text
Nomor laporan
Kode akses rahasia
```

Dengan rancangan tersebut, proses pelaporan menjadi lebih cepat dan sederhana tanpa menghilangkan keamanan, privasi, pembatasan akses, serta kemampuan pelapor untuk memeriksa perkembangan laporannya.