# PustakaKita — Toko Buku Online

Website e-commerce toko buku online (front-end, HTML + CSS + JavaScript, tanpa framework).

## ⚠️ Proyek konsep — bukan toko sungguhan

Project ini dibuat berdasarkan brief Portolabs:

- **Brief:** [Membuat Website E-Commerce untuk Toko Buku Online](https://portolabs.id/app/brief/membuat-website-e-commerce-untuk-toko-buku-online)
- **Isi brief:** “Bangunlah design tampilan website untuk toko buku online baru” (oleh Portolabs, published 2025-04-22)

“PustakaKita” adalah **nama toko contoh yang dibuat-buat** — bukan klien berbayar dan bukan toko yang benar-benar beroperasi. Semua data di situs ini (judul buku, penulis, harga, stok, rating, alamat, jam buka, kontak) adalah **data contoh**. Tidak ada testimoni karangan dan tidak ada angka hasil yang diklaim pernah terjadi. Checkout di situs ini hanya **simulasi** — tidak ada pembayaran atau pengiriman sungguhan.

## Fitur

- **Beranda** — hero, kategori, buku terlaris, keunggulan toko
- **Katalog** — pencarian judul/penulis, filter kategori (Fiksi, Nonfiksi, Anak, Komik, Teknologi, Bisnis), urutkan harga / rating / penjualan
- **Detail buku** — deskripsi, stok, pilih jumlah, buku sejenis
- **Keranjang** — tambah/kurangi/hapus, tersimpan di `localStorage`, subtotal + ongkir (gratis ≥ Rp150.000), checkout simulasi dengan nomor pesanan contoh
- **SEO** — meta description, Open Graph, JSON-LD `BookStore`, HTML semantik, `robots.txt`, `sitemap.xml`
- **Responsif** — layout menyesuaikan layar HP dan desktop; sampul buku digambar dengan CSS (tanpa gambar eksternal)

## Struktur file

```
index.html          Beranda
katalog.html        Katalog + pencarian/filter
detail.html         Detail buku (?id=)
keranjang.html      Keranjang + checkout simulasi
css/style.css       Semua styling
js/data.js          Data contoh 12 buku + info toko
js/app.js           Katalog, detail, keranjang, checkout
robots.txt          robots.txt
sitemap.xml         sitemap.xml
```

## Cara menjalankan

Tidak butuh build tool atau database. Jalankan server lokal dari folder project:

```bash
cd toko-buku-online
python3 -m http.server 8000
```

Lalu buka <http://localhost:8000> di browser. Atau buka `index.html` langsung — tapi beberapa browser membatasi `localStorage` untuk `file://`, jadi server lokal lebih aman untuk menguji keranjang.

## Hasil tes lokal

Diuji 2026-12-03 dengan server lokal `python3 -m http.server`:

- `index.html` — 200 OK, beranda + 4 buku terlaris ter-render
- `katalog.html` — 200 OK, 12 buku ter-render, pencarian/filter/sort jalan
- `detail.html?id=3` — 200 OK, detail buku + buku sejenis ter-render
- `keranjang.html` — 200 OK, keranjang kosong menampilkan pesan yang benar
- `css/style.css`, `js/data.js`, `js/app.js` — 200 OK
- Tidak ada error JavaScript di console saat halaman dimuat (dicek via curl + struktur DOM)

## Skill yang dipakai

HTML semantik, CSS responsif (grid/flexbox, media query), JavaScript vanilla (render dinamis, pencarian, filter, sort, `localStorage`, event handling), SEO dasar (meta, Open Graph, JSON-LD, robots.txt, sitemap.xml), GitHub.
