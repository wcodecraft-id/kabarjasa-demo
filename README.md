# KabarJasa (Versi Demo)

**KabarJasa** adalah aplikasi web untuk membantu usaha jasa memberi kabar progres pesanan kepada pelanggan secara praktis. Pelanggan cukup mengecek kode nota untuk melihat status pengerjaan, catatan teknisi, serta foto bukti dari tahap **Awal**, **Proses**, hingga **Hasil Akhir**, lengkap dengan tombol kirim kabar cepat ke **WhatsApp**.

Pada versi demo ini, seluruh data pesanan disimpan sementara langsung di browser perangkat yang sedang dipakai (`localStorage`), sehingga bisa langsung dicoba tanpa perlu instalasi atau pengaturan server.

## Fitur yang Bisa Dicoba
- **Halaman Beranda (`index.html`):** Pengenalan singkat cara kerja KabarJasa, contoh bidang usaha yang cocok (Servis & Bengkel, Laundry & Cuci Sepatu, Jahit & Konveksi, Studio & Percetakan), serta tombol bantuan dan masukan.
- **Dasbor Admin & Teknisi (`admin.html` & `admin.js`):**
  - Mencatat pesanan baru dengan kode nota otomatis sesuai jenis layanan (`SRV`, `LND`, `JHT`, `PRT`).
  - Mengunggah foto progres (**Awal**, **Proses**, **Hasil Akhir**) yang otomatis diperkecil ukurannya agar tetap ringan dibuka di ponsel maupun laptop.
  - Mengubah status pesanan (**Diterima**, **Diproses**, **Siap Diambil**) beserta catatan pengerjaan.
  - Mencari pesanan berdasarkan nama atau kode nota, mengembalikan data demo ke kondisi awal (**Reset Demo**), serta membuka pesan WhatsApp otomatis yang sudah berisi tautan cek nota.
- **Halaman Cek Nota (`cek.html`):**
  - Mengecek progres pesanan dengan mengetik kode nota atau langsung membuka tautan yang dikirim dari WhatsApp.
  - Menampilkan tahapan status, catatan teknisi, foto bukti 3 tahap, serta tombol **Coba nota** sekali klik untuk memudahkan pengujian.

## Contoh Data Bawaan
Saat pertama kali dibuka, sudah tersedia dua contoh pesanan agar langsung bisa dicoba:
- **`PRT-101`** — Cetak Brosur A5 (500 lembar) — *Diproses*
- **`SRV-102`** — Servis Laptop — Bersih Kipas & Pasta — *Siap Diambil*

## Cara Mencoba
1. Pastikan file `index.html`, `admin.html`, `admin.js`, dan `cek.html` berada di dalam satu folder yang sama.
2. Buka file `index.html` menggunakan browser di ponsel atau laptop.
3. Buka menu **Dasbor Admin** untuk menambah atau memperbarui pesanan, lalu lihat hasilnya melalui menu **Cek Nota** atau tombol **Kirim WA**.

## Hal yang Perlu Diketahui
- Karena ini versi demo, data hanya tersimpan di browser perangkat yang sedang digunakan (tidak otomatis muncul di ponsel atau browser orang lain).
- Sebaiknya gunakan data contoh saja saat mencoba, bukan data pribadi atau data sensitif asli.
- Jika ruang penyimpanan browser terasa penuh setelah mengunggah banyak foto percobaan, gunakan tombol **Reset Demo** atau hapus pesanan uji coba yang tidak diperlukan.
