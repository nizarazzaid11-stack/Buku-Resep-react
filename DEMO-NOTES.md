# Catatan Demo Day — Buku Resep

Durasi target: 4–5 menit. Gunakan sebagai panduan bicara, bukan untuk dibaca terlalu cepat.

## 1. Pembukaan (30 detik)
“Assalamu’alaikum warahmatullahi wabarakatuh. Perkenalkan, saya akan mempresentasikan project React saya yang bernama Buku Resep. Aplikasi ini dibuat untuk membantu pengguna menyimpan resep masakan, mencari resep dengan mudah, dan merencanakan masakan yang ingin dibuat.”

## 2. Masalah dan solusi (30 detik)
“Masalah yang ingin saya selesaikan adalah resep sering tersimpan di banyak tempat sehingga sulit dicari kembali. Karena itu, saya membuat satu aplikasi yang menggabungkan koleksi resep, pencarian, kategori, favorit, dan detail bahan serta langkah memasak.”

## 3. Demo dashboard (45 detik)
“Tampilan awal adalah Dashboard. Di sini ada tiga statistik, yaitu jumlah resep tersimpan, jumlah resep favorit, dan rata-rata durasi memasak. Di bawahnya ada grafik jumlah resep berdasarkan kategori dan daftar resep favorit. Grafik dan statistik dihitung dari data resep yang tersimpan.”

Aksi: tunjukkan tiga kartu statistik dan grafik kategori.

## 4. Demo koleksi dan detail (60 detik)
“Pada halaman Koleksi, pengguna bisa mencari resep berdasarkan nama, memilih kategori, dan menampilkan resep favorit saja. Setiap resep ditampilkan sebagai kartu. Jika salah satu kartu dibuka, aplikasi menampilkan detail resep, termasuk deskripsi, durasi, porsi, bahan, dan langkah memasak.”

Aksi: cari “nasi”, pilih kategori Indonesia, buka salah satu detail.

## 5. Demo CRUD dan penyimpanan (60 detik)
“Pada halaman Kelola, pengguna dapat menambah resep melalui form. Form ini menggunakan controlled input, jadi nilai input dikendalikan oleh state React. Saat tombol simpan ditekan, form memvalidasi data lalu mengirim data ke parent melalui callback. Parent memperbarui state daftar resep. Pengguna juga bisa mengedit dan menghapus resep.”

Aksi: tambah satu resep contoh, edit namanya, lalu hapus bila diperlukan. Refresh untuk membuktikan data tersimpan.

“Penyimpanan menggunakan custom hook useLocalStorage. Hook ini membaca data dari localStorage saat aplikasi dibuka dan menyimpan kembali ketika state berubah.”

## 6. Fitur unik dan API (40 detik)
“Fitur unik aplikasi ini adalah Rencana Masak. Pengguna dapat menandai resep yang ingin dimasak, sehingga statusnya terlihat pada kartu dan halaman kelola. Selain data lokal, dashboard juga mengambil tiga inspirasi resep dari DummyJSON menggunakan fetch dan useEffect. Jika request gagal, aplikasi menampilkan pesan error dan fitur koleksi lokal tetap bisa digunakan.”

Aksi: klik Rencanakan pada satu resep dan tunjukkan panel Inspirasi.

## 7. Penjelasan aliran data React (40 detik)
“State utama daftar resep berada di App. Data dan fungsi seperti onFavorite, onPlan, onSave, dan onDelete dikirim ke komponen anak melalui props. Dengan begitu, komponen anak mengirim aksi ke parent, lalu parent memperbarui state. React merender ulang tampilan berdasarkan state terbaru.”

## 8. Penutup (20 detik)
“Dari project ini saya belajar menggunakan component, props, state, event handler, controlled form, CRUD, React Router, useEffect, fetch, custom hook, dan localStorage. Terima kasih. Wassalamu’alaikum warahmatullahi wabarakatuh.”

## Checklist sebelum rekaman
- [ ] Jalankan `npm run build` dan pastikan tidak ada error.
- [ ] Tambahkan satu resep contoh sebelum demo.
- [ ] Pastikan dashboard menampilkan statistik dan grafik.
- [ ] Uji search, filter, detail, favorit, dan Rencana Masak.
- [ ] Uji tambah, edit, hapus, lalu refresh browser.
- [ ] Pastikan panel API berhasil dimuat atau pesan error tampil dengan wajar.
- [ ] Uji tampilan desktop dan ponsel.
- [ ] Siapkan URL deploy, slide, dan Jam.dev.
