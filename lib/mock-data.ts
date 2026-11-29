export type ProductCategory = "Pakan" | "Nutrisi" | "Kandang" | "Kolam";

export type Product = {
  id: string;
  name: string;
  category: ProductCategory;
  format: string;
  size: string;
  description: string;
  tone: "clay" | "sage" | "paper" | "ink";
};

export const site = {
  name: "Bangun PS",
  address: [
    "Jl. Diponegoro No.292F, Kisaran Kota",
    "Kec. Kota Kisaran Barat, Kabupaten Asahan",
    "Sumatera Utara 21211",
  ],
  phone: "0812 0000 1122",
  hours: "Senin — Sabtu · 08.00 — 17.00",
  mapsUrl: "https://maps.app.goo.gl/3N3zJyv6E4WTUdkE6",
};

export const productCategories: ProductCategory[] = ["Pakan", "Nutrisi", "Kandang", "Kolam"];

export const products: Product[] = [
  { id: "pakan-mula", name: "Pakan Mula", category: "Pakan", format: "Pelet halus", size: "20 kg", description: "Untuk fase awal ternak.", tone: "clay" },
  { id: "pakan-tumbuh", name: "Pakan Tumbuh", category: "Pakan", format: "Pelet", size: "25 kg", description: "Untuk kebutuhan harian.", tone: "sage" },
  { id: "vitamin-hijau", name: "Vitamin Hijau", category: "Nutrisi", format: "Cair", size: "500 ml", description: "Pelengkap konsumsi rutin.", tone: "ink" },
  { id: "mineral-plus", name: "Mineral Plus", category: "Nutrisi", format: "Serbuk", size: "1 kg", description: "Campuran pendukung kandang.", tone: "paper" },
  { id: "sekam-kering", name: "Sekam Kering", category: "Kandang", format: "Kemasan", size: "15 kg", description: "Lapisan dasar kandang.", tone: "clay" },
  { id: "alas-serat", name: "Alas Serat", category: "Kandang", format: "Lembaran", size: "1 m", description: "Pilihan alas praktis.", tone: "ink" },
  { id: "pellet-apung", name: "Pelet Apung", category: "Kolam", format: "Pelet", size: "20 kg", description: "Untuk ikan air tawar.", tone: "sage" },
  { id: "pellet-tenggelam", name: "Pelet Tenggelam", category: "Kolam", format: "Pelet", size: "20 kg", description: "Untuk kebutuhan kolam.", tone: "paper" },
];

export const faqs = [
  { id: "stock", question: "Bagaimana cara cek stok?", answer: "Pilih produk yang Anda butuhkan lalu hubungi toko untuk konfirmasi ketersediaan." },
  { id: "pickup", question: "Bisa ambil langsung?", answer: "Ya, pesanan dapat diambil langsung di lokasi toko pada jam operasional." },
  { id: "delivery", question: "Apakah tersedia pengiriman?", answer: "Pilihan pengiriman dapat dikonfirmasi sesuai area dan kebutuhan pesanan." },
  { id: "payment", question: "Metode pembayaran apa yang tersedia?", answer: "Silakan hubungi toko untuk informasi metode pembayaran yang sedang tersedia." },
];
