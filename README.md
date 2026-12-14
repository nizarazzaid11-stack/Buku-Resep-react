# Buku Resep

Aplikasi buku masak digital untuk menyimpan resep pribadi, mencari berdasarkan kategori, melihat detail, menandai favorit, dan membuat rencana masak.

## Fitur
- Dashboard dengan tiga statistik dan grafik jumlah resep per kategori.
- Koleksi resep dengan pencarian, filter kategori, dan filter favorit.
- Detail resep berdasarkan ID.
- CRUD resep dengan validasi input.
- Favorit dan fitur unik **Rencana Masak**.
- Penyimpanan browser menggunakan localStorage dan custom hook `useLocalStorage`.
- Inspirasi memasak dari DummyJSON Recipes melalui `fetch()` dan `useEffect`.
- Halaman About, navigasi aktif, Not Found, dan tampilan responsif.

## Tech stack
React, Vite, JavaScript/JSX, Tailwind CSS, React Router DOM, Chart.js, native fetch, localStorage, Lucide React.

## Cara menjalankan
1. Install Node.js versi LTS.
2. Buka folder proyek di VS Code.
3. Jalankan `npm install`.
4. Jalankan `npm run dev`.
5. Buka URL lokal yang tampil di terminal (biasanya `http://localhost:5173`).
6. Untuk cek build: `npm run build`, lalu `npm run preview`.

## Struktur
- `src/components/` komponen reusable
- `src/pages/` halaman aplikasi
- `src/hooks/` custom hook
- `src/data/` data awal
- `DESIGN.md` rancangan
- `AI-LOG.md` catatan penggunaan AI
- `DEMO-NOTES.md` catatan presentasi

## API
`https://dummyjson.com/recipes?limit=3` — hanya untuk panel inspirasi. CRUD resep pribadi tetap berjalan dari data lokal meskipun API gagal.

## Deploy
Push source ke GitHub, impor repository ke Vercel/Netlify, gunakan build command `npm run build` dan output directory `dist`. Untuk React Router, aktifkan rewrite/fallback agar URL selain `/` diarahkan ke `index.html`.

## Demo
Tambahkan URL deploy, screenshot, slide, dan rekaman Jam.dev setelah semuanya dibuat.
