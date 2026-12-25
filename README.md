# KabarJasa (Versi Demo - v36)

KabarJasa adalah aplikasi web untuk membantu usaha jasa memberi kabar progres pesanan kepada pelanggan secara praktis. Pelanggan cukup mengecek kode nota untuk melihat status pengerjaan, catatan teknisi, serta foto bukti dari tahap Awal, Proses, hingga Hasil Akhir, lengkap dengan tombol kirim kabar cepat ke WhatsApp.

Pada versi demo ini, seluruh data pesanan disimpan sementara langsung di browser perangkat yang sedang dipakai (`localStorage`), sehingga bisa langsung dicoba tanpa perlu instalasi atau pengaturan server. Tampilan navbar, favicon, dan logo responsif juga sudah diseragamkan di seluruh halaman.

## Alur Kerja (2 Langkah + Cek Nota)
1. **Pengisian Draf oleh Pelanggan (`index.html`):** Pelanggan mengisi identitas dan rincian kebutuhan layanan melalui halaman beranda. Data yang masuk bersifat draf sementara, belum langsung menjadi nota resmi.
2. **Verifikasi & Penerbitan Nota oleh Admin (`admin.html`):** Admin memeriksa data draf yang masuk di bagian **Draf Masuk dari Beranda** / **Tambah Pesanan Baru**. Jika ada data yang kurang tepat atau perlu disesuaikan, admin dapat mengeditnya terlebih dahulu sebelum menyimpan pesanan menjadi status **Diterima Admin** dan menerbitkan kode nota.
3. **Pemantauan Progres (`cek.html`):** Pelanggan memantau status (`Diterima Admin` → `Diproses` → `Siap Diambil`), catatan teknisi, dan foto bukti menggunakan kode nota atau tautan WhatsApp.

## Fitur yang Bisa Dicoba
- **Halaman Beranda (`index.html`):** Pengenalan singkat cara kerja KabarJasa, formulir pengajuan draf pelanggan, contoh bidang usaha yang cocok (Servis & Bengkel, Laundry & Cuci Sepatu, Jahit & Konveksi, Studio & Percetakan), serta tombol bantuan dan masukan.
- **Dasbor Admin & Teknisi (`admin.html` & `admin.js?v=36`):**
  - Meninjau, mengisi ke form, atau mengosongkan draf pada **Draf Masuk dari Beranda**, lalu menyimpan pesanan dengan kode nota otomatis sesuai jenis layanan (`SRV`, `LND`, `JHT`, `PRT`).
  - Mengunggah foto progres (Awal, Proses, Hasil Akhir) yang otomatis diperkecil ukurannya agar tetap ringan dibuka di ponsel maupun laptop.
  - Mengubah status pesanan (`Diterima Admin`, `Diproses`, `Siap Diambil`) beserta catatan pengerjaan.
  - Mencari pesanan berdasarkan nama atau kode nota, mengembalikan data demo ke kondisi awal (**Reset Demo**), serta membuka pesan WhatsApp otomatis yang sudah berisi tautan cek nota.
- **Halaman Cek Nota (`cek.html`):**
  - Mengecek progres pesanan dengan mengetik kode nota atau langsung membuka tautan yang dikirim dari WhatsApp.
  - Menampilkan tahapan status (`Diterima Admin` → `Diproses` → `Siap Diambil`), catatan teknisi, foto bukti 3 tahap, serta tombol **Coba nota** sekali klik untuk memudahkan pengujian.

## Contoh Data Bawaan
Saat pertama kali dibuka, tersedia dua contoh pesanan dengan urutan terbaru di atas agar langsung bisa dicoba:
- `SRV-102` — Servis Laptop — Bersih Kipas & Pasta — `Siap Diambil`
- `PRT-101` — Cetak Brosur A5 (500 lembar) — `Diproses`

## Cara Mencoba
1. Pastikan `index.html`, `admin.html`, `admin.js`, `cek.html`, serta folder `assets/` (`kabarjasa-logo-master.png` dan `kabarjasa-logo-master-mini.png`) berada di struktur yang sesuai.
2. Buka `index.html` menggunakan browser di ponsel atau laptop dan kirim draf uji coba.
3. Buka menu **Dasbor Admin** untuk memverifikasi/mengedit draf, simpan sebagai **Diterima Admin**, lalu perbarui progresnya.
4. Lihat hasilnya melalui menu **Cek Nota** atau tombol **Kirim WA**.

## Hal yang Perlu Diketahui & Batasan Demo
- **Penyimpanan lokal:** Data hanya tersimpan di browser perangkat yang sedang digunakan (tidak otomatis muncul di ponsel atau browser orang lain, bukan database toko aktif).
- **Sinkronisasi cache:** Jika sebelumnya pernah membuka versi lama, lakukan *hard refresh* dan klik **Reset Demo** di halaman admin agar label `Diterima Admin` dan data contoh tampil sesuai versi terbaru.
- **Data uji:** Gunakan data contoh saja saat mencoba, bukan data pribadi, nomor rekening asli, atau data sensitif.
- **Kapasitas foto:** Jika ruang penyimpanan browser terasa penuh setelah mengunggah banyak foto percobaan, gunakan **Reset Demo** atau hapus pesanan uji coba yang tidak diperlukan.
- **Fitur yang ditunda pada versi demo:** Mode offline penuh (PWA / Service Worker) dan sistem pembayaran otomatis / QRIS dinamis belum disertakan agar fokus pada validasi alur inti; opsi pencatatan pembayaran (Cash / QRIS statis / Transfer manual) atau add-on lain dapat dibahas terpisah sesuai kebutuhan usaha.
