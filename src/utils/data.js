/**
 * @typedef {Object} Service
 * @property {string} id
 * @property {string} name
 * @property {string} description
 * @property {string} price
 * @property {string[]} features
 * @property {string} icon
 */

/**
 * @typedef {Object} TeamMember
 * @property {string} id
 * @property {string} name
 * @property {string} role
 * @property {string} bio
 * @property {string} image
 */

/**
 * @typedef {Object} Testimonial
 * @property {string} id
 * @property {string} quote
 * @property {string} author
 * @property {string} role
 */

/**
 * @typedef {Object} GalleryItem
 * @property {string} id
 * @property {string} src
 * @property {string} alt
 * @property {string} category
 */

export const companyInfo = {
  name: "Toko Cicadas",
  address: "Jl. Cicadas Raya No. 123, Bandung, Jawa Barat",
  phone: "+62 812-3456-7890",
  email: "info@tokocicadas.com",
  tagline: "Solusi Kebutuhan Anda, Dekat di Hati",
  description: "Toko Cicadas adalah toko serba ada yang berdedikasi untuk menyediakan produk berkualitas tinggi dan layanan terbaik bagi komunitas kami. Berdiri sejak 2005, kami terus berinovasi untuk memenuhi kebutuhan sehari-hari Anda dengan harga terjangkau dan pengalaman berbelanja yang menyenangkan.",
  mission: "Misi kami adalah menjadi pusat perbelanjaan pilihan utama bagi masyarakat Cicadas dan sekitarnya, dengan menawarkan beragam produk, layanan yang ramah, dan kontribusi positif bagi lingkungan.",
  values: [
    { name: "Pelayanan Prima", description: "Mengutamakan kepuasan pelanggan dengan layanan yang cepat, ramah, dan responsif.", icon: "Users" },
    { name: "Kualitas Terjamin", description: "Menyediakan produk-produk pilihan dengan standar kualitas terbaik.", icon: "Check" },
    { name: "Inovasi Berkelanjutan", description: "Terus beradaptasi dan berinovasi untuk memenuhi perubahan kebutuhan pasar.", icon: "Zap" },
    { name: "Komunitas", description: "Berpartisipasi aktif dalam membangun dan mendukung komunitas lokal.", icon: "Building" },
  ]
};

/** @type {Service[]} */
export const services = [
  {
    id: "s1",
    name: "Produk Kebutuhan Rumah Tangga",
    description: "Lengkap dengan segala kebutuhan rumah tangga Anda, dari peralatan dapur hingga kebersihan.",
    price: "Mulai Rp 10.000",
    features: ["Peralatan Dapur", "Produk Kebersihan", "Perlengkapan Tidur", "Dekorasi Rumah"],
    icon: "Home"
  },
  {
    id: "s2",
    name: "Sembako & Bahan Pokok",
    description: "Menyediakan beras, minyak, gula, telur, dan bahan pokok lainnya dengan harga bersaing.",
    price: "Harga Grosir Tersedia",
    features: ["Beras Premium", "Minyak Goreng", "Gula Pasir", "Telur Segar"],
    icon: "Package"
  },
  {
    id: "s3",
    name: "Elektronik & Gadget",
    description: "Pilihan gadget terbaru dan elektronik rumah tangga dari berbagai merek terkemuka.",
    price: "Garansi Resmi",
    features: ["Smartphone", "Laptop", "TV LED", "Aksesoris Gadget"],
    icon: "Monitor"
  },
  {
    id: "s4",
    name: "Fashion & Aksesoris",
    description: "Koleksi pakaian, sepatu, dan aksesoris terkini untuk pria, wanita, dan anak-anak.",
    price: "Diskon Spesial",
    features: ["Pakaian Pria/Wanita", "Sepatu Casual", "Tas & Dompet", "Perhiasan Imitasi"],
    icon: "ShoppingCart"
  },
  {
    id: "s5",
    name: "Layanan Pembayaran & PPOB",
    description: "Bayar tagihan listrik, air, BPJS, pulsa, dan top-up e-wallet dengan mudah di sini.",
    price: "Biaya Admin Rendah",
    features: ["Listrik PLN", "PDAM", "BPJS Kesehatan", "Pulsa & Paket Data"],
    icon: "CreditCard"
  },
  {
    id: "s6",
    name: "Jasa Fotokopi & Percetakan",
    description: "Layanan fotokopi, print, laminating, dan jilid untuk kebutuhan personal maupun bisnis.",
    price: "Mulai Rp 500/lembar",
    features: ["Fotokopi Warna/Hitam", "Print Dokumen", "Laminating", "Jilid Buku"],
    icon: "Camera"
  }
];

/** @type {TeamMember[]} */
export const teamMembers = [
  {
    id: "t1",
    name: "Budi Santoso",
    role: "Pendiri & CEO",
    bio: "Dengan pengalaman lebih dari 20 tahun di industri ritel, Budi memimpin Toko Cicadas dengan visi untuk memberikan yang terbaik bagi pelanggan.",
    image: "/images/placeholder-1.svg" // Placeholder image
  },
  {
    id: "t2",
    name: "Siti Aminah",
    role: "Manajer Operasional",
    bio: "Siti bertanggung jawab atas kelancaran operasional harian toko, memastikan setiap proses berjalan efisien dan efektif.",
    image: "/images/placeholder-2.svg" // Placeholder image
  },
  {
    id: "t3",
    name: "Rudi Hartono",
    role: "Kepala Pemasaran",
    bio: "Rudi adalah otak di balik strategi pemasaran kami, selalu mencari cara inovatif untuk menjangkau dan melayani pelanggan.",
    image: "/images/placeholder-3.svg" // Placeholder image
  }
];

/** @type {Testimonial[]} */
export const testimonials = [
  {
    id: "test1",
    quote: "Toko Cicadas selalu jadi pilihan utama saya. Produknya lengkap, harganya bersaing, dan pelayanannya ramah banget!",
    author: "Ibu Ani",
    role: "Pelanggan Setia"
  },
  {
    id: "test2",
    quote: "Saya sering beli kebutuhan kantor di sini. Sangat terbantu dengan layanan fotokopi dan print yang cepat dan berkualitas.",
    author: "Pak Doni",
    role: "Pengusaha Lokal"
  },
  {
    id: "test3",
    quote: "Belanja di Toko Cicadas itu nyaman. Suasananya bersih, barang tertata rapi, dan stafnya selalu siap membantu.",
    author: "Mbak Lia",
    role: "Mahasiswa"
  }
];

/** @type {GalleryItem[]} */
export const galleryItems = [
  { id: "g1", src: "/images/placeholder-1.svg", alt: "Produk Sembako", category: "Produk" },
  { id: "g2", src: "/images/placeholder-2.svg", alt: "Display Elektronik", category: "Produk" },
  { id: "g3", src: "/images/placeholder-3.svg", alt: "Area Kebutuhan Rumah Tangga", category: "Toko" },
  { id: "g4", src: "/images/placeholder-4.svg", alt: "Kasir dan Pelayanan", category: "Toko" },
  { id: "g5", src: "/images/placeholder-5.svg", alt: "Produk Fashion Terbaru", category: "Produk" },
  { id: "g6", src: "/images/placeholder-6.svg", alt: "Layanan Fotokopi", category: "Layanan" },
  { id: "g7", src: "/images/placeholder-7.svg", alt: "Rak Makanan Ringan", category: "Produk" },
  { id: "g8", src: "/images/placeholder-8.svg", alt: "Suasana Depan Toko", category: "Toko" },
  { id: "g9", src: "/images/placeholder-9.svg", alt: "Staf Melayani Pelanggan", category: "Layanan" },
];