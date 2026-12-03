// Data contoh — BUKAN katalog toko sungguhan.
// Semua judul, penulis, harga, dan stok di bawah ini dibuat-buat
// untuk keperluan demo proyek konsep ini.
const BOOKS = [
  { id: 1,  title: "Senja di Ujung Rel",        author: "Rani Kusuma",    price: 89000,  category: "Fiksi",     stock: 12, rating: 4.8, sold: 214, badge: "Terlaris",  color: "#c0392b", desc: "Novel tentang seorang masinis kereta terakhir yang menemukan surat-surat lama di gerbong kosong." },
  { id: 2,  title: "Kopi Pahit Pagi Hari",      author: "Dimas Prasetyo", price: 75000,  category: "Fiksi",     stock: 8,  rating: 4.7, sold: 187, badge: "",          color: "#8e44ad", desc: "Kumpulan cerita pendek tentang warung kopi kecil dan orang-orang yang singgah di sana." },
  { id: 3,  title: "Belajar Ngoding dari Nol",  author: "Sinta Maharani", price: 129000, category: "Teknologi", stock: 20, rating: 4.9, sold: 342, badge: "Terlaris",  color: "#2980b9", desc: "Panduan praktis pemrograman web untuk pemula: HTML, CSS, JavaScript, sampai deploy pertama." },
  { id: 4,  title: "Dasar-Dasar Data untuk Semua", author: "Budi Santoso", price: 119000, category: "Teknologi", stock: 15, rating: 4.6, sold: 156, badge: "",          color: "#16a085", desc: "Memahami data, spreadsheet, dan visualisasi tanpa latar belakang teknis." },
  { id: 5,  title: "Si Kancil dan Hutan Ajaib", author: "Laras Wulandari", price: 49000,  category: "Anak",      stock: 30, rating: 4.9, sold: 428, badge: "Terlaris",  color: "#27ae60", desc: "Dongeng bergambar tentang Kancil yang menjaga hutan dari para penebang liar." },
  { id: 6,  title: "Petualangan Kiko si Kucing", author: "Rani Kusuma",   price: 55000,  category: "Anak",      stock: 25, rating: 4.8, sold: 301, badge: "",          color: "#e67e22", desc: "Buku cerita anak tentang Kiko yang berkeliling kota mencari rumah baru." },
  { id: 7,  title: "Komik: Detektif Raka Vol. 1", author: "Studio Garis", price: 69000,  category: "Komik",     stock: 18, rating: 4.7, sold: 265, badge: "",          color: "#2c3e50", desc: "Volume pertama petualangan Detektif Raka memecahkan misteri jam yang hilang." },
  { id: 8,  title: "Komik: Robot Kecil Bimo",   author: "Studio Garis",  price: 59000,  category: "Komik",     stock: 22, rating: 4.8, sold: 198, badge: "",          color: "#d35400", desc: "Komik ringan tentang robot kecil yang belajar memahami perasaan manusia." },
  { id: 9,  title: "Mulai Bisnis dari Kos",     author: "Andi Wijaya",   price: 99000,  category: "Bisnis",    stock: 10, rating: 4.6, sold: 143, badge: "",          color: "#7f8c8d", desc: "Langkah nyata memulai usaha kecil dengan modal minim, dari riset sampai jualan pertama." },
  { id: 10, title: "Keuangan Pribadi Tanpa Ribet", author: "Sinta Maharani", price: 109000, category: "Bisnis",  stock: 14, rating: 4.7, sold: 176, badge: "",          color: "#34495e", desc: "Mengatur gaji bulanan, dana darurat, dan tabungan tanpa rumus yang menakutkan." },
  { id: 11, title: "Sejarah Nusantara untuk Pemula", author: "Budi Santoso", price: 139000, category: "Nonfiksi", stock: 9,  rating: 4.8, sold: 129, badge: "",          color: "#a0522d", desc: "Perjalanan sejarah kepulauan Nusantara dari masa kerajaan sampai kemerdekaan." },
  { id: 12, title: "Merawat Tanaman di Rumah",  author: "Laras Wulandari", price: 79000,  category: "Nonfiksi", stock: 17, rating: 4.5, sold: 98,  badge: "",          color: "#2e8b57", desc: "Panduan merawat tanaman hias di dalam rumah: cahaya, air, dan tanah yang tepat." }
];

const CATEGORIES = ["Semua", "Fiksi", "Nonfiksi", "Anak", "Komik", "Teknologi", "Bisnis"];

const STORE = {
  name: "PustakaKita",
  tagline: "Toko Buku Online",
  // Data contoh: alamat, jam buka, dan kontak di bawah ini dibuat-buat.
  address: "Jl. Contoh No. 123, Jakarta (alamat contoh)",
  hours: "Senin–Sabtu, 09.00–18.00 WIB (jam contoh)",
  email: "halo@pustakakita.contoh",
  phone: "+62 812-0000-0000 (nomor contoh)",
  freeShippingMin: 150000
};

function formatRupiah(n) {
  return "Rp" + n.toLocaleString("id-ID");
}

function getBook(id) {
  return BOOKS.find(b => b.id === Number(id));
}
