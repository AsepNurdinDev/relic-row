/* ===========================================================
   RELIC & ROW — Shared data & config
   Ganti nilai di SITE_CONFIG untuk sesuaikan nomor WA & teks.
   Ganti/​tambah item di PRODUCTS untuk konten katalog.
   =========================================================== */

const SITE_CONFIG = {
  // GANTI dengan nomor WhatsApp toko (format 62xxxxxxxxxx, tanpa "+" atau "0" di depan)
  waNumber: "6281234567890",
  waDefaultMessage: (productName) =>
    productName
      ? `Halo Relic & Row, saya mau tanya/pesan produk "${productName}". Apakah masih tersedia?`
      : "Halo Relic & Row, saya mau tanya-tanya soal produk vintage kalian.",
};

function waLink(productName) {
  const text = encodeURIComponent(SITE_CONFIG.waDefaultMessage(productName));
  return `https://wa.me/${SITE_CONFIG.waNumber}?text=${text}`;
}

function formatRupiah(n) {
  return "Rp " + n.toLocaleString("id-ID");
}

/* Path helper — semua foto sengaja dikosongkan (belum ada file asli).
   Kalau file dengan nama yang sama sudah kamu taruh di folder ini,
   foto akan otomatis muncul. Selama belum ada, akan tampil kotak
   placeholder bermotif garis + nama file yang perlu diisi. */
function productImg(file) {
  return `assets/images/products/${file}`;
}

const CATEGORIES = [
  { slug: "sweatshirt", label: "Sweatshirt" },
  { slug: "kaos", label: "Kaos" },
  { slug: "jaket", label: "Jaket" },
  { slug: "celana-panjang", label: "Celana Panjang" },
  { slug: "celana-track", label: "Celana Track" },
  { slug: "kemeja", label: "Kemeja" },
  { slug: "celana-pendek", label: "Celana Pendek" },
  { slug: "jersey", label: "Jersey" },
  { slug: "tank-top", label: "Tank Top" },
  { slug: "aksesoris", label: "Aksesoris" },
  { slug: "youth", label: "Youth" },
  { slug: "sale", label: "Sale" },
];

const BRANDS = ["Nike", "Ralph Lauren", "Carhartt", "Adidas", "Champion", "Levi's"];

const PRODUCTS = [
  { id: 1, slug: "sweater-rajut-zip-abu", name: "Sweater Rajut Zip Abu-abu", category: "sweatshirt", brand: "Ralph Lauren", price: 349000, tag: "Baru", sizes: ["S","M","L"], cover: "sweater-rajut-zip-abu-01.jpg", gallery: ["sweater-rajut-zip-abu-01.jpg","sweater-rajut-zip-abu-02.jpg","sweater-rajut-zip-abu-03.jpg","sweater-rajut-zip-abu-04.jpg"], desc: "Sweater rajut half-zip warna abu netral, tekstur rajutan rapat dan hangat. Cocok dilayer dengan kemeja flanel atau dipakai sendiri." , kondisi: "Sangat baik — tanpa noda/bolong", bahan: "70% Wool, 30% Acrylic", ukuran: "Lebar dada 54cm, panjang 66cm" },
  { id: 2, slug: "kaos-grafis-balap-90an", name: "Kaos Grafis Balap 90-an", category: "kaos", brand: "Champion", price: 279000, tag: "Baru", sizes: ["M","L","XL"], cover: "kaos-grafis-balap-01.jpg", gallery: ["kaos-grafis-balap-01.jpg","kaos-grafis-balap-02.jpg","kaos-grafis-balap-03.jpg"], desc: "Kaos grafis bertema balap era 90-an, sablon masih tebal dan tidak retak. Bahan katun tebal khas produksi lama.", kondisi: "Baik — sedikit fading alami khas vintage", bahan: "100% Cotton", ukuran: "Lebar dada 56cm, panjang 70cm" },
  { id: 3, slug: "jaket-kanvas-hijau-lumut", name: "Jaket Kanvas Hijau Lumut", category: "jaket", brand: "Carhartt", price: 799000, oldPrice: 950000, tag: "Terbatas", sizes: ["M","L"], cover: "jaket-kanvas-hijau-01.jpg", gallery: ["jaket-kanvas-hijau-01.jpg","jaket-kanvas-hijau-02.jpg","jaket-kanvas-hijau-03.jpg","jaket-kanvas-hijau-04.jpg"], desc: "Jaket kerja kanvas tebal warna hijau lumut, lapisan dalam corduroy hangat. Item arsip dengan stok sangat terbatas.", kondisi: "Sangat baik", bahan: "Canvas duck 12oz, lining corduroy", ukuran: "Lebar dada 58cm, panjang 72cm" },
  { id: 4, slug: "kemeja-flanel-kotak-kotak", name: "Kemeja Flanel Kotak-kotak", category: "kemeja", brand: "Levi's", price: 259000, sizes: ["S","M","L","XL"], cover: "kemeja-flanel-01.jpg", gallery: ["kemeja-flanel-01.jpg","kemeja-flanel-02.jpg","kemeja-flanel-03.jpg"], desc: "Kemeja flanel motif kotak klasik, bahan tebal cocok untuk cuaca dingin atau dilayer.", kondisi: "Baik", bahan: "100% Cotton Flannel", ukuran: "Lebar dada 55cm, panjang 74cm" },
  { id: 5, slug: "celana-pendek-katun-krem", name: "Celana Pendek Katun Krem", category: "celana-pendek", brand: "Nike", price: 229000, oldPrice: 289000, tag: "Sale", sizes: ["S","M"], cover: "celana-pendek-krem-01.jpg", gallery: ["celana-pendek-krem-01.jpg","celana-pendek-krem-02.jpg"], desc: "Celana pendek katun warna krem, potongan santai untuk dipakai harian.", kondisi: "Baik", bahan: "100% Cotton", ukuran: "Lingkar pinggang 76cm" },
  { id: 6, slug: "long-sleeve-mock-neck-biru", name: "Long Sleeve Mock Neck Biru", category: "kaos", brand: "Adidas", price: 289000, sizes: ["M","L"], cover: "long-sleeve-mock-01.jpg", gallery: ["long-sleeve-mock-01.jpg","long-sleeve-mock-02.jpg","long-sleeve-mock-03.jpg"], desc: "Long sleeve mock neck warna biru, bahan lembut dan ringan untuk daily wear.", kondisi: "Sangat baik", bahan: "Cotton blend", ukuran: "Lebar dada 52cm, panjang 68cm" },
  { id: 7, slug: "sweatshirt-navy-klasik", name: "Sweatshirt Navy Klasik", category: "sweatshirt", brand: "Champion", price: 249000, sizes: ["M","L","XL"], cover: "sweatshirt-navy-01.jpg", gallery: ["sweatshirt-navy-01.jpg","sweatshirt-navy-02.jpg","sweatshirt-navy-03.jpg"], desc: "Crewneck sweatshirt warna navy polos, potongan boxy khas era 90-an.", kondisi: "Baik", bahan: "Cotton Fleece", ukuran: "Lebar dada 57cm, panjang 68cm" },
  { id: 8, slug: "celana-track-hitam", name: "Celana Track Hitam", category: "celana-track", brand: "Adidas", price: 399000, sizes: ["M","L"], cover: "celana-track-hitam-01.jpg", gallery: ["celana-track-hitam-01.jpg","celana-track-hitam-02.jpg","celana-track-hitam-03.jpg"], desc: "Celana track tiga garis khas Adidas, elastis di pinggang dan pergelangan kaki.", kondisi: "Sangat baik", bahan: "Polyester Tricot", ukuran: "Lingkar pinggang 80cm, panjang 102cm" },
  { id: 9, slug: "long-sleeve-kampus-putih", name: "Long Sleeve Kampus Putih", category: "kaos", brand: "Champion", price: 309000, sizes: ["S","M","L"], cover: "long-sleeve-kampus-01.jpg", gallery: ["long-sleeve-kampus-01.jpg","long-sleeve-kampus-02.jpg"], desc: "Long sleeve dengan grafis kampus, warna putih bersih, sablon rubber masih rapi.", kondisi: "Baik", bahan: "100% Cotton", ukuran: "Lebar dada 53cm, panjang 70cm" },
  { id: 10, slug: "jaket-racing-vintage", name: "Jaket Racing Vintage", category: "jaket", brand: "Nike", price: 359000, sizes: ["M","L","XL"], cover: "jaket-racing-01.jpg", gallery: ["jaket-racing-01.jpg","jaket-racing-02.jpg","jaket-racing-03.jpg","jaket-racing-04.jpg"], desc: "Jaket racing dengan patch dan warna kontras khas gaya balap, ringan dan windproof.", kondisi: "Sangat baik", bahan: "Nylon shell", ukuran: "Lebar dada 56cm, panjang 71cm" },
  { id: 11, slug: "jersey-basket-merah", name: "Jersey Basket Merah", category: "jersey", brand: "Nike", price: 269000, sizes: ["M","L"], cover: "jersey-basket-merah-01.jpg", gallery: ["jersey-basket-merah-01.jpg","jersey-basket-merah-02.jpg"], desc: "Jersey basket mesh warna merah, sirkulasi udara baik, nomor punggung timbul.", kondisi: "Baik", bahan: "Polyester Mesh", ukuran: "Lebar dada 55cm, panjang 74cm" },
  { id: 12, slug: "tank-top-garis-putih", name: "Tank Top Garis Putih", category: "tank-top", brand: "Champion", price: 149000, sizes: ["S","M","L"], cover: "tank-top-garis-01.jpg", gallery: ["tank-top-garis-01.jpg","tank-top-garis-02.jpg"], desc: "Tank top ringan bergaris, cocok untuk layering musim panas.", kondisi: "Sangat baik", bahan: "100% Cotton", ukuran: "Lebar dada 50cm, panjang 66cm" },
  { id: 13, slug: "topi-trucker-hijau", name: "Topi Trucker Hijau", category: "aksesoris", brand: "Carhartt", price: 129000, sizes: ["One Size"], cover: "topi-trucker-hijau-01.jpg", gallery: ["topi-trucker-hijau-01.jpg","topi-trucker-hijau-02.jpg"], desc: "Topi trucker mesh warna hijau dengan logo bordir, snapback adjustable.", kondisi: "Sangat baik", bahan: "Cotton twill + mesh", ukuran: "Adjustable" },
  { id: 14, slug: "celana-panjang-corduroy-cokelat", name: "Celana Panjang Corduroy Cokelat", category: "celana-panjang", brand: "Levi's", price: 329000, sizes: ["30","32","34"], cover: "celana-corduroy-cokelat-01.jpg", gallery: ["celana-corduroy-cokelat-01.jpg","celana-corduroy-cokelat-02.jpg","celana-corduroy-cokelat-03.jpg"], desc: "Celana corduroy warna cokelat hangat, potongan straight fit klasik.", kondisi: "Baik", bahan: "100% Cotton Corduroy", ukuran: "Waist 32in, inseam 30in" },
  { id: 15, slug: "kaos-youth-graphic-tee", name: "Kaos Youth Graphic Tee", category: "youth", brand: "Nike", price: 179000, tag: "Baru", sizes: ["XS","S"], cover: "kaos-youth-01.jpg", gallery: ["kaos-youth-01.jpg","kaos-youth-02.jpg"], desc: "Kaos ukuran anak/remaja dengan grafis playful, bahan lembut dan ringan.", kondisi: "Sangat baik", bahan: "100% Cotton", ukuran: "Lebar dada 42cm, panjang 56cm" },
  { id: 16, slug: "jaket-denim-biru-pudar", name: "Jaket Denim Biru Pudar", category: "jaket", brand: "Levi's", price: 459000, tag: "Sale", oldPrice: 549000, sizes: ["M","L"], cover: "jaket-denim-pudar-01.jpg", gallery: ["jaket-denim-pudar-01.jpg","jaket-denim-pudar-02.jpg","jaket-denim-pudar-03.jpg"], desc: "Jaket denim trucker warna biru pudar alami, washing khas pemakaian bertahun-tahun.", kondisi: "Baik — fading alami", bahan: "100% Cotton Denim", ukuran: "Lebar dada 56cm, panjang 64cm" },
  { id: 17, slug: "kemeja-flanel-merah-hitam", name: "Kemeja Flanel Merah-Hitam", category: "kemeja", brand: "Carhartt", price: 269000, sizes: ["L","XL"], cover: "kemeja-flanel-merah-01.jpg", gallery: ["kemeja-flanel-merah-01.jpg","kemeja-flanel-merah-02.jpg"], desc: "Kemeja flanel motif buffalo check merah-hitam, tebal dan hangat.", kondisi: "Sangat baik", bahan: "100% Cotton Flannel", ukuran: "Lebar dada 59cm, panjang 76cm" },
  { id: 18, slug: "celana-track-biru-dongker", name: "Celana Track Biru Dongker", category: "celana-track", brand: "Nike", price: 379000, sizes: ["S","M"], cover: "celana-track-biru-01.jpg", gallery: ["celana-track-biru-01.jpg","celana-track-biru-02.jpg"], desc: "Celana track warna biru dongker dengan aksen putih di samping.", kondisi: "Baik", bahan: "Polyester Tricot", ukuran: "Lingkar pinggang 78cm, panjang 100cm" },
  { id: 19, slug: "sweatshirt-kancing-hitam", name: "Sweatshirt Kancing Hitam", category: "sweatshirt", brand: "Adidas", price: 259000, sizes: ["M","L"], cover: "sweatshirt-kancing-hitam-01.jpg", gallery: ["sweatshirt-kancing-hitam-01.jpg","sweatshirt-kancing-hitam-02.jpg"], desc: "Sweatshirt dengan detail kancing di leher, warna hitam solid.", kondisi: "Sangat baik", bahan: "Cotton Fleece", ukuran: "Lebar dada 56cm, panjang 67cm" },
  { id: 20, slug: "tas-selempang-kanvas", name: "Tas Selempang Kanvas", category: "aksesoris", brand: "Carhartt", price: 199000, sizes: ["One Size"], cover: "tas-selempang-01.jpg", gallery: ["tas-selempang-01.jpg","tas-selempang-02.jpg"], desc: "Tas selempang kanvas dengan tali kulit, cukup untuk dompet, HP, dan botol minum kecil.", kondisi: "Sangat baik", bahan: "Canvas + kulit sintetis", ukuran: "28 x 22 x 8 cm" },
];

function getProductBySlug(slug) {
  return PRODUCTS.find((p) => p.slug === slug);
}

function getRelatedProducts(product, count = 4) {
  return PRODUCTS.filter((p) => p.category === product.category && p.id !== product.id).slice(0, count);
}
