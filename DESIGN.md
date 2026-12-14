# DESIGN — Buku Resep

## Masalah dan pengguna
- Masalah: resep sering tersebar dan sulit ditemukan kembali.
- Pengguna utama: orang yang ingin menyimpan dan mengatur resep masakan pribadi.
- Aksi utama: menyimpan resep, mencari resep, melihat detail, menandai favorit, dan merencanakan masakan.

## Fitur
- Fitur wajib: dashboard statistik dan grafik, koleksi, search, filter, detail, CRUD, validasi, API, localStorage, routing, responsive.
- Fitur unik: **Rencana Masak** — tandai resep yang ingin dimasak; status terlihat di kartu dan halaman kelola.
- Tambahan: daftar inspirasi dari DummyJSON Recipes.

## Halaman dan alur pengguna
| Route | Isi halaman | Aksi utama |
|---|---|---|
| / | Sambutan, statistik, grafik kategori, favorit, inspirasi | Buka koleksi |
| /explore | Daftar, search, filter kategori/favorit | Cari dan buka resep |
| /explore/:id | Detail bahan dan langkah | Favorit / rencanakan |
| /manage | Form tambah/edit dan daftar resep | CRUD |
| /about | Tujuan aplikasi dan teknologi | Membaca informasi |
| * | Halaman tidak ditemukan | Kembali ke beranda |

Alur utama: buka dashboard → koleksi → detail → favorit/rencanakan → kelola → tambah/edit/hapus → refresh.

## Sketsa tampilan
- Desktop: navbar horizontal, hero besar, tiga kartu statistik, panel grafik dan favorit, kartu resep.
- Mobile: navbar dapat digeser, konten satu kolom, form dan kartu memenuhi lebar layar.
- Gaya: krem, hijau zaitun, putih hangat; Playfair Display untuk judul dan DM Sans untuk isi.
- Referensi: contoh Buku Resep dari handbook React Journey HSI.

## Model data
- Entitas: Recipe.
- Field: id, name, category, duration, servings, difficulty, image, description, ingredients[], steps[], favorite, planned.
- Contoh: `{ "id":"r1", "name":"Nasi Goreng Kampung", "category":"Indonesia", "duration":20, "servings":2, "difficulty":"Mudah", "favorite":true, "planned":false }`.
- Sumber data awal: enam resep fiktif di `src/data/seedRecipes.js`.
- Key localStorage: `buku-resep-data-v1`.
- API baca-saja: `https://dummyjson.com/recipes?limit=3`, ditampilkan pada panel Inspirasi di dashboard.

## Komponen dan aliran data
| Komponen | Tanggung jawab | Props / callback |
|---|---|---|
| Navbar | Navigasi utama | NavLink |
| StatCard | Kartu statistik | icon, label, value |
| RecipeCard | Kartu resep | recipe, onFavorite, onPlan |
| RecipeForm | Form controlled untuk tambah/edit | initialRecipe, onSave, onCancel |
| CategoryChart | Grafik jumlah resep per kategori | recipes |
| Inspiration | Request API dan tampilkan inspirasi | state internal |
| Dashboard | Ringkasan | recipes, callback |
| Explore | Search dan filter | recipes, callback |

- Pemilik state daftar: `App`.
- Setelah form disimpan: `RecipeForm` memvalidasi lalu memanggil `onSave`; `App` memperbarui state; hook menyimpan perubahan ke localStorage.
- Hook: `useLocalStorage`.
- Statistik dan grafik dihitung dari state resep terkini.

## Kriteria selesai
- [x] Pengguna dapat menambah, melihat, mengedit, dan menghapus item.
- [x] Perubahan disimpan di localStorage.
- [x] Search, filter, detail, statistik, dan fitur unik tersedia.
- [x] Loading/error API ditangani.
- [x] Tampilan responsif dirancang untuk ponsel dan desktop.
- [ ] Build dan uji browser harus dilakukan di komputer pengguna.
