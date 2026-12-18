import type { BrandId } from "../components/brand-logos";

export type ProductCategory =
  | "Pakan Unggas"
  | "Obat & Vitamin"
  | "Bahan Pakan"
  | "Kucing"
  | "Pakan Lainnya";

export type UsageGuide = {
  indication: string;
  dosage: string[];
  notes?: string;
};

export type Product = {
  id: string;
  name: string;
  code?: string;
  brand?: string;
  brandId?: BrandId;
  category: ProductCategory;
  format: string;
  size: string;
  description: string;
  highlights?: string[];
  badge?: string;
  image: string;
  imageFit?: "cover" | "contain";
  tone: "clay" | "sage" | "paper" | "ink";
  usageGuide?: UsageGuide;
};

export type BrandPartner = {
  id: BrandId;
  name: string;
  role: string;
  note: string;
  category: ProductCategory;
};

export type VaccinationRow = {
  age: string;
  vaccine: string;
  method: string;
  purpose: string;
};

export const site = {
  name: "Bangun PS",
  address: [
    "Jl. Diponegoro No.292F, Kisaran Kota",
    "Kec. Kota Kisaran Barat, Kabupaten Asahan",
    "Sumatera Utara 21211",
  ],
  phone: "+6285261530480",
  whatsappUrl:
    "https://wa.me/6285261530480?text=Halo%20Bangun%20PS%2C%20saya%20ingin%20tanya%20stok%20dan%20harga%20produk.",
  hours: "Senin - Sabtu · 08.00 - 17.00 WIB",
  mapsUrl: "https://maps.app.goo.gl/3N3zJyv6E4WTUdkE6",
};

export const brandPartners: BrandPartner[] = [
  {
    id: "new-hope",
    name: "New Hope",
    role: "Pakan Unggas",
    note: "Tersedia seri BPS, B11K, B12K, L83-S, D93, dan P100.",
    category: "Pakan Unggas",
  },
  {
    id: "gold-coin",
    name: "Gold Coin",
    role: "Pakan Unggas",
    note: "Tersedia seri 201M, 201BC, 202BC, 415P, dan 214C.",
    category: "Pakan Unggas",
  },
  {
    id: "leong-hup",
    name: "Leong Hup",
    role: "Pakan Ternak",
    note: "Tersedia seri 8202 Royal, 8203 Royal, 9304, 9905, 8214, dan 7706.",
    category: "Pakan Unggas",
  },
  {
    id: "medion",
    name: "Medion",
    role: "Obat & Vitamin",
    note: "Vitamin harian, pemacu telur, dan antibiotik unggas.",
    category: "Obat & Vitamin",
  },
];

export const productCategories: ProductCategory[] = [
  "Pakan Unggas",
  "Obat & Vitamin",
  "Bahan Pakan",
  "Kucing",
  "Pakan Lainnya",
];

export const products: Product[] = [
  // Pakan Unggas - New Hope
  {
    id: "new-hope-bps",
    name: "Pakan Broiler Pre-Starter",
    code: "BPS",
    brand: "New Hope",
    brandId: "new-hope",
    category: "Pakan Unggas",
    format: "Crumble halus · Pre-Starter",
    size: "Karung 50 kg / eceran",
    badge: "Pre-Starter",
    image: "/products/new-hope-bps.jpg?v=8",
    imageFit: "cover",
    description:
      "Pakan komplit fase pre-starter (usia 1-10 hari) untuk anak ayam broiler guna mendukung perkembangan organ vital, pencernaan, dan daya tahan tubuh sejak hari pertama.",
    highlights: [
      "Diformulasikan khusus untuk anak ayam pedaging usia 1-10 hari.",
      "Butiran crumble halus yang mudah dicerna sistem pencernaan DOC.",
      "Membantu keseragaman pertumbuhan dan daya hidup (livability) di awal pemeliharaan.",
    ],
    tone: "clay",
  },
  {
    id: "new-hope-b11k",
    name: "Pakan Ayam Potong & Buras",
    code: "B11K",
    brand: "New Hope",
    brandId: "new-hope",
    category: "Pakan Unggas",
    format: "Crumble · Starter",
    size: "Karung 50 kg / eceran",
    badge: "Starter",
    image: "/products/new-hope-b11k.jpg?v=8",
    imageFit: "cover",
    description:
      "Pakan fase awal (starter) untuk ayam potong (broiler) dan ayam buras guna mendukung pertumbuhan cepat di minggu-minggu pertama.",
    highlights: [
      "Direkomendasikan untuk ayam usia awal 8-21 hari.",
      "Bentuk crumble halus yang mudah dimakan anak ayam.",
      "Tersedia karung utuh 50 kg maupun pembelian eceran di toko.",
    ],
    tone: "sage",
  },
  {
    id: "new-hope-b12k",
    name: "Pakan Ayam Potong & Buras",
    code: "B12K",
    brand: "New Hope",
    brandId: "new-hope",
    category: "Pakan Unggas",
    format: "Pelet · Grower",
    size: "Karung 50 kg / eceran",
    badge: "Pembesaran",
    image: "/products/new-hope-b12k.jpg?v=8",
    imageFit: "cover",
    description:
      "Pakan fase lanjutan (grower/pembesaran) untuk ayam potong dan ayam buras agar bobot badan terbentuk optimal dan seragam.",
    highlights: [
      "Diberikan setelah fase starter untuk masa pembesaran.",
      "Mendukung pembentukan bobot daging dan efisiensi pakan.",
      "Tersedia karung utuh 50 kg maupun pembelian eceran.",
    ],
    tone: "clay",
  },
  {
    id: "new-hope-l83s",
    name: "Pakan Ayam Petelur",
    code: "L83-S",
    brand: "New Hope",
    brandId: "new-hope",
    category: "Pakan Unggas",
    format: "Komplit · Layer",
    size: "Karung 50 kg / eceran",
    badge: "Petelur",
    image: "/products/new-hope-l83s.jpg?v=8",
    imageFit: "cover",
    description:
      "Pakan komplit ayam petelur masa produksi dengan nutrisi seimbang untuk menjaga kestabilan produksi telur dan kualitas cangkang.",
    highlights: [
      "Untuk ayam petelur usia produksi (mulai sekitar 19 minggu ke atas).",
      "Pakan komplit jadi untuk menjaga kuantitas dan kekuatan kerabang telur.",
      "Tersedia karung utuh 50 kg maupun pembelian eceran.",
    ],
    tone: "paper",
  },
  {
    id: "new-hope-d93",
    name: "Pakan Bebek Petelur",
    code: "D93",
    brand: "New Hope",
    brandId: "new-hope",
    category: "Pakan Unggas",
    format: "Pelet · Duck Layer",
    size: "Karung 50 kg / eceran",
    badge: "Bebek",
    image: "/products/new-hope-d93.jpg?v=8",
    imageFit: "cover",
    description:
      "Pakan komplit khusus bebek/itik petelur usia produksi (>18 minggu) untuk mendukung kuantitas dan kualitas telur harian.",
    highlights: [
      "Diformulasikan khusus untuk itik/bebek petelur masa bertelur.",
      "Bentuk pelet praktis sehingga meminimalkan pakan tercecer.",
      "Tersedia karung utuh 50 kg maupun eceran.",
    ],
    tone: "ink",
  },
  {
    id: "new-hope-p100",
    name: "Pakan Puyuh Petelur",
    code: "P100",
    brand: "New Hope",
    brandId: "new-hope",
    category: "Pakan Unggas",
    format: "Butiran halus · Quail",
    size: "Karung 50 kg / eceran",
    badge: "Puyuh",
    image: "/products/new-hope-p100.jpg?v=8",
    imageFit: "cover",
    description:
      "Pakan khusus burung puyuh petelur dengan protein tinggi dan kalsium terukur untuk mengoptimalkan produktivitas telur.",
    highlights: [
      "Cocok untuk puyuh masa pertumbuhan akhir hingga masa produksi.",
      "Tekstur butiran halus sesuai paruh burung puyuh.",
      "Tersedia karung utuh 50 kg maupun eceran.",
    ],
    tone: "sage",
  },

  // Pakan Unggas - Gold Coin
  {
    id: "gold-coin-201m",
    name: "Pakan Ayam Broiler Starter",
    code: "201M",
    brand: "Gold Coin",
    brandId: "gold-coin",
    category: "Pakan Unggas",
    format: "Mash / Halus · Starter",
    size: "Karung 50 kg / eceran",
    badge: "Starter",
    image: "/products/gold-coin-201m.jpg?v=8",
    imageFit: "cover",
    description:
      "Pakan pemula berbentuk halus (mash) dari Gold Coin untuk anak ayam pedaging pada minggu-minggu awal guna memacu pertumbuhan otot dan keaktifan gerak.",
    highlights: [
      "Cocok untuk fase awal anak ayam broiler (maupun anak puyuh).",
      "Tekstur halus mudah dikonsumsi dan dicerna anak unggas.",
      "Tersedia karung 50 kg maupun pembelian eceran di toko.",
    ],
    tone: "clay",
  },
  {
    id: "gold-coin-201bc",
    name: "Pakan Ayam Broiler Starter",
    code: "201BC",
    brand: "Gold Coin",
    brandId: "gold-coin",
    category: "Pakan Unggas",
    format: "Crumble · Starter",
    size: "Karung 50 kg / eceran",
    badge: "Starter",
    image: "/products/gold-coin-201bc.jpg?v=8",
    imageFit: "cover",
    description:
      "Pakan komplit ayam pedaging fase starter bentuk crumble dengan protein dan asam amino seimbang untuk mengoptimalkan pertumbuhan bobot harian dan kerangka.",
    highlights: [
      "Direkomendasikan untuk ayam broiler fase starter (usia 1-21 hari).",
      "Kandungan protein dan mineral mendukung pembentukan kerangka kokoh.",
      "Tersedia karung 50 kg maupun eceran.",
    ],
    tone: "sage",
  },
  {
    id: "gold-coin-202bc",
    name: "Pakan Ayam Broiler Grower",
    code: "202BC",
    brand: "Gold Coin",
    brandId: "gold-coin",
    category: "Pakan Unggas",
    format: "Crumble · Grower",
    size: "Karung 50 kg / eceran",
    badge: "Pembesaran",
    image: "/products/gold-coin-202bc.jpg?v=8",
    imageFit: "cover",
    description:
      "Pakan komplit lanjutan fase grower/pembesaran untuk ayam broiler guna menjaga efisiensi konversi pakan dan memaksimalkan pembentukan daging menjelang panen.",
    highlights: [
      "Diberikan sebagai pakan lanjutan setelah fase starter (201BC).",
      "Mendukung pertambahan bobot badan optimal dan merata.",
      "Tersedia karung 50 kg maupun eceran.",
    ],
    tone: "paper",
  },
  {
    id: "gold-coin-415p",
    name: "Pakan Bebek Petelur",
    code: "415P",
    brand: "Gold Coin",
    brandId: "gold-coin",
    category: "Pakan Unggas",
    format: "Pelet · Duck Layer",
    size: "Karung 50 kg / eceran",
    badge: "Bebek",
    image: "/products/gold-coin-415p.jpg?v=8",
    imageFit: "cover",
    description:
      "Pakan komplit khusus itik/bebek petelur pada masa bertelur dengan kandungan kalsium, fosfor, dan energi seimbang untuk mendongkrak produksi dan kualitas cangkang.",
    highlights: [
      "Diformulasikan khusus untuk bebek/itik petelur usia produksi.",
      "Bentuk pelet membantu mengurangi pakan terbuang.",
      "Tersedia karung 50 kg maupun eceran.",
    ],
    tone: "ink",
  },
  {
    id: "gold-coin-214c",
    name: "Pakan Unggas Grower",
    code: "214C",
    brand: "Gold Coin",
    brandId: "gold-coin",
    category: "Pakan Unggas",
    format: "Crumble · Grower",
    size: "Karung 50 kg / eceran",
    badge: "Pembesaran",
    image: "/products/gold-coin-214c.jpg?v=8",
    imageFit: "cover",
    description:
      "Pakan komplit fase pembesaran dari Gold Coin untuk ayam pedaging maupun ayam buras agar struktur daging dan bobot ternak berkembang maksimal.",
    highlights: [
      "Mendukung masa pertumbuhan dan penggemukan unggas.",
      "Nutrisi seimbang untuk pemeliharaan harian.",
      "Tersedia karung 50 kg maupun eceran.",
    ],
    tone: "sage",
  },

  // Pakan Unggas - Leong Hup
  {
    id: "leong-hup-8202-royal",
    name: "Pakan Ayam Broiler Starter",
    code: "8202 Royal",
    brand: "Leong Hup",
    brandId: "leong-hup",
    category: "Pakan Unggas",
    format: "Crumble · Starter",
    size: "Karung 50 kg / eceran",
    badge: "Starter",
    image: "/products/leong-hup-8202-royal.jpg?v=8",
    imageFit: "cover",
    description:
      "Pakan fase starter seri Royal dari Leong Hup (Malindo) untuk anak ayam broiler usia 0-21 hari dengan protein tinggi guna mendukung pertumbuhan awal optimal.",
    highlights: [
      "Cocok untuk anak ayam broiler fase awal (0-21 hari).",
      "Tekstur crumble seragam dan mudah dicerna.",
      "Tersedia karung 50 kg maupun eceran.",
    ],
    tone: "clay",
  },
  {
    id: "leong-hup-8203-royal",
    name: "Pakan Ayam Broiler Grower",
    code: "8203 Royal",
    brand: "Leong Hup",
    brandId: "leong-hup",
    category: "Pakan Unggas",
    format: "Pelet · Grower",
    size: "Karung 50 kg / eceran",
    badge: "Pembesaran",
    image: "/products/leong-hup-8203-royal.jpg?v=8",
    imageFit: "cover",
    description:
      "Pakan fase grower/pembesaran seri Royal dari Leong Hup untuk ayam pedaging setelah fase starter hingga menjelang masa panen.",
    highlights: [
      "Lanjutan dari 8202 Royal untuk fase pembesaran broiler.",
      "Membantu efisiensi pakan dan bobot panen optimal.",
      "Tersedia karung 50 kg maupun eceran.",
    ],
    tone: "sage",
  },
  {
    id: "leong-hup-9905",
    name: "Pakan Bebek Petelur",
    code: "9905",
    brand: "Leong Hup",
    brandId: "leong-hup",
    category: "Pakan Unggas",
    format: "Pelet · Duck Layer",
    size: "Karung 50 kg / eceran",
    badge: "Bebek",
    image: "/products/leong-hup-9905.jpg?v=8",
    imageFit: "cover",
    description:
      "Pakan komplit khusus bebek/itik petelur pada masa produksi dari Leong Hup untuk menjaga kestabilan jumlah dan mutu telur harian.",
    highlights: [
      "Diformulasikan untuk itik petelur masa bertelur.",
      "Mendukung kualitas isi dan kekuatan kerabang telur.",
      "Tersedia karung 50 kg maupun eceran.",
    ],
    tone: "ink",
  },
  {
    id: "leong-hup-8214",
    name: "Pakan Ayam Buras",
    code: "8214",
    brand: "Leong Hup",
    brandId: "leong-hup",
    category: "Pakan Unggas",
    format: "Crumble · Buras",
    size: "Karung 50 kg / eceran",
    badge: "Buras",
    image: "/products/leong-hup-8214.jpg?v=8",
    imageFit: "cover",
    description:
      "Pakan komplit bentuk crumble untuk ayam buras/kampung (KUB, kampung asli) guna mendukung pertumbuhan dan produktivitas harian.",
    highlights: [
      "Dirancang khusus untuk kebutuhan nutrisi ayam kampung/buras.",
      "Bentuk crumble praktis untuk pemberian harian.",
      "Tersedia karung 50 kg maupun eceran.",
    ],
    tone: "paper",
  },
  {
    id: "leong-hup-7706",
    name: "Pakan Komplit Unggas",
    code: "7706",
    brand: "Leong Hup",
    brandId: "leong-hup",
    category: "Pakan Unggas",
    format: "Komplit · Harian",
    size: "Karung 50 kg / eceran",
    badge: "Komplit",
    image: "/products/leong-hup-7706.jpg?v=8",
    imageFit: "cover",
    description:
      "Pakan komplit harian dari Leong Hup untuk menunjang kebutuhan nutrisi dan pertumbuhan ternak unggas secara konsisten.",
    highlights: [
      "Pakan komplit pabrikan resmi dari Leong Hup.",
      "Praktis diberikan langsung tanpa perlu banyak campuran tambahan.",
      "Tersedia karung 50 kg maupun eceran.",
    ],
    tone: "clay",
  },

  // Obat & Vitamin - Medion
  {
    id: "medion-vita-chick",
    name: "Vita Chick",
    brand: "Medion",
    brandId: "medion",
    category: "Obat & Vitamin",
    format: "Serbuk larut air",
    size: "Sachet / kemasan toko",
    badge: "Pemakaian Rutin",
    image: "/products/medion-vita-chick.webp",
    imageFit: "contain",
    description:
      "Vitamin untuk meningkatkan daya tahan tubuh anak ayam, mencegah stres (cuaca, vaksinasi, pindah kandang), dan mendukung pertumbuhan.",
    tone: "clay",
    usageGuide: {
      indication:
        "Meningkatkan daya tahan tubuh, mengatasi stres, mencegah kekurangan vitamin, dan membantu pertumbuhan anak ayam.",
      dosage: [
        "Umur 0–2 minggu: 5 gram per 7 liter air minum, diberikan setiap hari.",
        "Umur 3–4 minggu: 5 gram per 12 liter air minum, diberikan setiap hari.",
        "Umur 5 minggu – dewasa: 5 gram per 7 liter air minum, diberikan saat stres atau perubahan cuaca.",
      ],
      notes:
        "Larutkan dalam sedikit air terlebih dahulu sebelum dicampur ke seluruh air minum. Sebaiknya habis dikonsumsi maksimal 6 jam.",
    },
  },
  {
    id: "medion-neobro",
    name: "Neobro",
    brand: "Medion",
    brandId: "medion",
    category: "Obat & Vitamin",
    format: "Serbuk larut air / pakan",
    size: "Sachet / kemasan toko",
    badge: "Pemakaian Rutin",
    image: "/products/medion-neobro.webp",
    imageFit: "contain",
    description:
      "Multivitamin dan asam amino untuk meningkatkan nafsu makan, mempercepat pertumbuhan bobot, dan mengefisienkan penggunaan pakan.",
    tone: "sage",
    usageGuide: {
      indication:
        "Meningkatkan nafsu makan, mempercepat pertumbuhan daging/bobot, dan membantu efisiensi pakan pada ayam pedaging maupun unggas muda.",
      dosage: [
        "Umur 0–6 minggu: 1 gram per 2 liter air minum, atau 1 gram per 1 kg pakan.",
        "Umur 6–9 minggu: 1 gram per 3 liter air minum, atau 1 gram per 1,5 kg pakan.",
      ],
      notes:
        "Hindari mencampur Neobro bersamaan di satu wadah air minum dengan antibiotik tertentu agar penyerapan obat tetap optimal.",
    },
  },
  {
    id: "medion-therapy",
    name: "Therapy",
    brand: "Medion",
    brandId: "medion",
    category: "Obat & Vitamin",
    format: "Serbuk larut air",
    size: "Sachet / kemasan toko",
    badge: "Antibiotik",
    image: "/products/medion-therapy.webp",
    imageFit: "contain",
    description:
      "Antibiotik spektrum luas untuk membantu mengatasi infeksi pernapasan dan pencernaan pada unggas seperti CRD (ngorok), korisa, kolera, pullorum, dan koksidiosis.",
    tone: "ink",
    usageGuide: {
      indication:
        "Antibiotik spektrum luas untuk pencegahan dan pengobatan CRD (ngorok), korisa (snot), kolera (berak hijau), pullorum (berak kapur), dan koksidiosis.",
      dosage: [
        "Pencegahan (saat stres / rawan wabah): 1 gram per 2 liter air minum (0,1 g/kg BB) selama 3–5 hari berturut-turut.",
        "Pengobatan (saat sakit): 1 gram per 1 liter air minum (0,2 g/kg BB) selama 5–7 hari berturut-turut.",
      ],
      notes:
        "Berikan terpisah dari suplemen tinggi mineral/kalsium (misal: obat pagi hari, vitamin di sore/malam hari).",
    },
  },
  {
    id: "medion-egg-stimulant",
    name: "Egg Stimulant",
    brand: "Medion",
    brandId: "medion",
    category: "Obat & Vitamin",
    format: "Serbuk larut air",
    size: "Sachet / kemasan toko",
    badge: "Pemacu Telur",
    image: "/products/medion-egg-stimulant.webp",
    imageFit: "contain",
    description:
      "Perangsang produksi telur pada ayam petelur untuk mempercepat pencapaian puncak produksi dan menjaga kestabilan masa bertelur.",
    tone: "paper",
    usageGuide: {
      indication:
        "Merangsang dan mempertahankan produksi telur pada ayam, memperpanjang masa bertelur, serta memulihkan produksi pasca stres.",
      dosage: [
        "Permulaan bertelur / ayam tua / pemulihan stres: 1 gram per 2 liter air minum, diberikan tiap hari (selama 4 minggu pertama atau sampai pulih).",
        "Mempertahankan produksi optimal: 1 gram per 10 liter air minum.",
      ],
      notes:
        "Ganti larutan air minum setiap hari agar kandungan vitamin tetap segar.",
    },
  },
  {
    id: "medion-turbo",
    name: "Turbo",
    brand: "Medion",
    brandId: "medion",
    category: "Obat & Vitamin",
    format: "Serbuk campur pakan/air",
    size: "Sachet / kemasan toko",
    badge: "Pemacu Telur",
    image: "/products/medion-turbo.png",
    imageFit: "contain",
    description:
      "Perangsang produksi telur khusus bebek petelur untuk meningkatkan jumlah telur, memperpanjang masa produksi, dan menjaga stamina itik.",
    tone: "clay",
    usageGuide: {
      indication:
        "Meningkatkan dan memperpanjang masa produksi telur serta menjaga fertilitas pada bebek/itik petelur.",
      dosage: [
        "Larutkan 5 gram Turbo ke dalam 1 liter air minum, kemudian campurkan merata ke dalam 2 kg pakan (setara 2,5 gram per 1 kg pakan).",
      ],
      notes:
        "Pakan atau air yang telah dicampur Turbo sebaiknya diganti dan dibersihkan setiap 24 jam.",
    },
  },
  {
    id: "medion-puyuh-medi-egg",
    name: "Puyuh Medi Egg",
    brand: "Medion",
    brandId: "medion",
    category: "Obat & Vitamin",
    format: "Serbuk larut air",
    size: "Sachet / kemasan toko",
    badge: "Pemacu Telur",
    image: "/products/medion-puyuh-medi-egg.webp",
    imageFit: "contain",
    description:
      "Multivitamin perangsang produksi telur khusus puyuh untuk mendongkrak produksi harian, daya tetas, dan daya tahan saat stres.",
    tone: "sage",
    usageGuide: {
      indication:
        "Merangsang produksi telur puyuh, memperbaiki konversi pakan, meningkatkan daya tetas, dan membantu mengatasi stres.",
      dosage: [
        "Mencegah stres & mempercepat produksi tinggi: 1 gram per 1 liter air minum.",
        "Memperbaiki konversi pakan & menjaga produksi telur: 1 gram per 2 liter air minum.",
      ],
      notes:
        "Simpan kemasan di tempat sejuk dan kering serta tutup rapat setelah digunakan.",
    },
  },
  {
    id: "medion-trimezyn",
    name: "Trimezyn",
    brand: "Medion",
    brandId: "medion",
    category: "Obat & Vitamin",
    format: "Serbuk / Kaplet",
    size: "Sachet / botol",
    badge: "Antibiotik",
    image: "/products/medion-trimezyn.webp",
    imageFit: "contain",
    description:
      "Antibiotik kombinasi untuk mengatasi penyakit korisa (snot/pilek muka bengkak) dan kolera pada unggas.",
    tone: "ink",
    usageGuide: {
      indication:
        "Mengobati penyakit korisa (snot/pilek), kolera (berak hijau), CRD (ngorok), dan pullorum (berak kapur).",
      dosage: [
        "Trimezyn-S (serbuk): 1 gram per 1–2 liter air minum (atau 0,1–0,2 g/kg BB) selama 3–5 hari berturut-turut.",
        "Trimezyn Kaplet: 1 kaplet/ekor/hari untuk unggas dewasa, atau ½ kaplet/ekor/hari untuk anak ayam selama 3–5 hari.",
      ],
      notes:
        "Berikan vitamin pemulihan setelah masa pengobatan antibiotik selesai.",
    },
  },
  {
    id: "medion-koleridin",
    name: "Koleridin",
    brand: "Medion",
    brandId: "medion",
    category: "Obat & Vitamin",
    format: "Serbuk larut air",
    size: "Sachet / kemasan toko",
    badge: "Antibiotik",
    image: "/products/medion-koleridin.webp",
    imageFit: "contain",
    description:
      "Obat khusus kolera pada unggas akibat infeksi bakteri, termasuk infeksi E. Coli, serta membantu mengatasi CRD dan pullorum.",
    tone: "paper",
    usageGuide: {
      indication:
        "Mengobati kolera unggas, infeksi bakteri E. Coli, CRD (ngorok), dan pullorum (berak kapur).",
      dosage: [
        "Larutkan 1 gram Koleridin per 1 liter air minum, atau berikan 0,2 gram per kg berat badan.",
        "Diberikan selama 4–5 hari berturut-turut.",
      ],
      notes:
        "Pastikan tempat minum bersih dari sisa desinfektan sebelum melarutkan obat.",
    },
  },
  // Bahan Pakan (Jagung & Dedak)
  {
    id: "jagung-bulat",
    name: "Jagung Bulat",
    category: "Bahan Pakan",
    format: "Pipil utuh",
    size: "Eceran / karung",
    image: "/products/jagung-bulat.jpg?v=8",
    imageFit: "cover",
    description:
      "Jagung pipil utuh pilihan untuk pakan langsung unggas dewasa maupun bahan baku campuran ransum sendiri.",
    highlights: [
      "Kering dan bersih, cocok untuk ayam dewasa, bebek, maupun burung.",
      "Dapat diberikan langsung atau dicampur dengan pakan konsentrat.",
      "Tersedia pembelian kiloan (eceran) maupun per karung.",
    ],
    tone: "clay",
  },
  {
    id: "jagung-giling",
    name: "Jagung Giling",
    category: "Bahan Pakan",
    format: "Giling halus / sedang",
    size: "Eceran / karung",
    image: "/products/jagung-giling.jpg?v=8",
    imageFit: "cover",
    description:
      "Jagung giling siap campur sebagai sumber energi utama untuk ransum ayam, bebek, dan ternak lainnya.",
    highlights: [
      "Tekstur giling merata, mudah dicampur dengan dedak dan konsentrat.",
      "Membantu memenuhi kebutuhan karbohidrat harian unggas.",
      "Tersedia pembelian eceran maupun per karung.",
    ],
    tone: "paper",
  },
  {
    id: "jagung-menir",
    name: "Jagung Menir",
    category: "Bahan Pakan",
    format: "Pecahan halus",
    size: "Eceran / karung",
    image: "/products/jagung-menir.jpg?v=8",
    imageFit: "cover",
    description:
      "Pecahan jagung berukuran kecil (menir) yang mudah dicerna oleh anak ayam, puyuh, dan burung.",
    highlights: [
      "Ukuran butiran lebih kecil dibanding jagung giling biasa.",
      "Cocok untuk anak ayam kampung, puyuh, dan burung peliharaan.",
      "Tersedia pembelian eceran maupun per karung.",
    ],
    tone: "sage",
  },
  {
    id: "dedak-jagung",
    name: "Dedak Jagung",
    category: "Bahan Pakan",
    format: "Dedak jagung halus",
    size: "Eceran / karung",
    image: "/products/dedak-jagung.jpg?v=8",
    imageFit: "cover",
    description:
      "Dedak jagung halus berwarna kuning cerah sebagai bahan campuran pakan kaya energi untuk ayam, bebek, dan ternak lainnya.",
    highlights: [
      "Berasal dari hasil penggilingan jagung, bertekstur halus dan segar.",
      "Mudah dicampur dengan jagung giling maupun pakan konsentrat pabrikan.",
      "Tersedia pembelian eceran maupun per karung.",
    ],
    tone: "ink",
  },

  // Kucing (Pakan Kering, Pakan Basah & Pasir Kucing)
  {
    id: "cat-bolt",
    name: "Bolt Cat Food",
    brand: "Bolt",
    category: "Kucing",
    format: "Dry food (Tuna / Salmon)",
    size: "Kemasan 800 g / eceran",
    badge: "Dry Food",
    image: "/products/cat-bolt.jpg?v=8",
    imageFit: "cover",
    description:
      "Pakan kucing kering populer dengan rasa ikan tuna dan salmon, diperkaya taurin, vitamin, dan mineral untuk kesehatan bulu, penglihatan, serta saluran kemih (FLUTD).",
    highlights: [
      "Tersedia varian adult dan kitten (rasa tuna & salmon).",
      "Membantu menjaga kesehatan kulit, kilau bulu, dan saluran kemih.",
      "Tersedia kemasan pabrik maupun eceran di toko.",
    ],
    tone: "clay",
  },
  {
    id: "cat-choize",
    name: "Cat Choize",
    brand: "Cat Choize",
    category: "Kucing",
    format: "Dry food (Adult & Kitten)",
    size: "Kemasan 800 g / 1 kg",
    badge: "Dry Food",
    image: "/products/cat-choize.webp",
    imageFit: "contain",
    description:
      "Makanan kucing nutrisi lengkap untuk kucing dewasa dan kitten guna mendukung kesehatan gigi, fungsi pencernaan, kulit, bulu, serta penglihatan.",
    highlights: [
      "Tersedia berbagai varian rasa (Tuna, Salmon, Kitten) sesuai usia kucing.",
      "Kibble renyah membantu mengurangi penumpukan plak gigi.",
      "Nutrisi seimbang untuk konsumsi harian.",
    ],
    tone: "sage",
  },
  {
    id: "cat-excel",
    name: "Excel Cat Food",
    brand: "Excel",
    category: "Kucing",
    format: "Dry food (Tuna / Ayam)",
    size: "Kemasan 500 g",
    badge: "Dry Food",
    image: "/products/cat-excel.jpg?v=8",
    imageFit: "cover",
    description:
      "Pakan kucing kaya protein dari ikan dan ayam dengan omega, taurin, kalsium, dan fosfor untuk memperkuat tulang, gigi, imunitas, serta melebatkan bulu.",
    highlights: [
      "Tersedia pilihan rasa tuna, ayam, dan varian mother & kitten.",
      "Diperkaya omega dan taurin untuk kesehatan kulit dan mata.",
      "Kemasan praktis 500 g dengan berbagai varian warna kemasan.",
    ],
    tone: "paper",
  },
  {
    id: "cat-crunchz",
    name: "Crunchz Cat Food",
    brand: "Crunchz",
    category: "Kucing",
    format: "Dry food (Crunchy Kibble)",
    size: "Kemasan 500 g",
    badge: "Dry Food",
    image: "/products/cat-crunchz.png",
    imageFit: "contain",
    description:
      "Pakan kucing berkibble renyah dengan aroma ikan tuna yang menggugah selera makan, diformulasikan dengan nutrisi seimbang untuk energi harian.",
    highlights: [
      "Tekstur kibble renyah (crunchy) yang disukai kucing dewasa.",
      "Aroma ikan kuat untuk membantu meningkatkan nafsu makan.",
      "Pilihan ekonomis dengan nutrisi harian lengkap.",
    ],
    tone: "ink",
  },
  {
    id: "cat-malco",
    name: "Malco Cat Food",
    brand: "Malco",
    category: "Kucing",
    format: "Dry food (Tuna)",
    size: "Kemasan 500 g",
    badge: "Dry Food",
    image: "/products/cat-malco.jpg?v=8",
    imageFit: "cover",
    description:
      "Pakan kucing kering rasa tuna dengan protein dan vitamin seimbang untuk membantu menjaga pencernaan, tulang kuat, dan kesehatan bulu harian.",
    highlights: [
      "Kibble renyah rasa ikan tuna favorit kucing.",
      "Membantu menjaga kotoran tetap padat dan tidak mudah bau.",
      "Tersedia kemasan harian di toko.",
    ],
    tone: "sage",
  },
  {
    id: "cat-wolly",
    name: "Wolly+ Cat Food",
    brand: "Wolly",
    category: "Kucing",
    format: "Dry food (Tuna)",
    size: "Kemasan 800 g",
    badge: "Dry Food",
    image: "/products/cat-wolly.jpg?v=8",
    imageFit: "contain",
    description:
      "Pakan kucing kering Wolly+ untuk kucing dewasa dengan rasa ikan tuna, diformulasikan untuk mendukung kesehatan saluran kemih, gigi, penglihatan, dan bulu.",
    highlights: [
      "Untuk kucing dewasa (1+ tahun) dengan rasa ikan tuna.",
      "Membantu kesehatan saluran kemih, tulang, gigi, dan kulit.",
      "Tersedia kemasan 800 g di toko.",
    ],
    tone: "clay",
  },
  {
    id: "cat-furlove",
    name: "Furlove Cat Food",
    brand: "Furlove",
    category: "Kucing",
    format: "Dry food (Tuna / Salmon)",
    size: "Kemasan 800 g",
    badge: "Dry Food",
    image: "/products/cat-furlove.jpg?v=8",
    imageFit: "cover",
    description:
      "Pakan kucing Furlove dengan beragam pilihan rasa favorit untuk menunjang nafsu makan, energi harian, dan kelembutan bulu kucing peliharaan.",
    highlights: [
      "Tersedia berbagai varian rasa (Tuna, Salmon, dan varian harian).",
      "Nutrisi seimbang untuk menjaga kesehatan bulu dan pencernaan.",
      "Tersedia kemasan siap pakai di toko.",
    ],
    tone: "paper",
  },
  {
    id: "cat-lumina-wet",
    name: "Lumina Pakan Basah",
    brand: "Lumina",
    category: "Kucing",
    format: "Wet food (Kaleng 400 g & Pouch)",
    size: "Kaleng / pouch",
    badge: "Wet Food",
    image: "/products/cat-lumina-wet.jpg?v=8",
    imageFit: "cover",
    description:
      "Makanan basah kucing Lumina dengan tekstur lembut dan aroma ikan segar untuk membantu asupan cairan harian serta meningkatkan nafsu makan kucing.",
    highlights: [
      "Tersedia kemasan kaleng 400 g dan pouch praktis.",
      "Kadar air tinggi membantu menjaga kesehatan ginjal dan saluran kemih.",
      "Cocok diberikan langsung atau dicampur dengan dry food.",
    ],
    tone: "ink",
  },
  {
    id: "cat-pasir-lumina",
    name: "Pasir Kucing (Lumina & SunFeed)",
    brand: "Lumina / SunFeed",
    category: "Kucing",
    format: "Pasir Gumpal Bentonite Wangi",
    size: "Karung 25 L / kemasan 5 L",
    badge: "Pasir Kucing",
    image: "/products/cat-pasir-lumina.jpg?v=8",
    imageFit: "cover",
    description:
      "Pasir kucing gumpal berbahan bentonite alami (Lumina Pet 25L dan SunFeed) yang cepat menyerap cairan, minim debu, dan mengunci bau tidak sedap.",
    highlights: [
      "Pilihan aroma wangi: Coffee, Apple, Lemon, dan Lavender.",
      "Cepat menggumpal sehingga mudah disekop dan dibersihkan.",
      "Tersedia ukuran besar 25 L (Lumina) maupun kemasan praktis (SunFeed).",
    ],
    tone: "sage",
  },

  // Pakan Lainnya
  {
    id: "leong-hup-9304",
    name: "Pakan Babi Finisher",
    code: "9304",
    brand: "Leong Hup",
    brandId: "leong-hup",
    category: "Pakan Lainnya",
    format: "Pelet · Finisher",
    size: "Karung 50 kg / eceran",
    badge: "Finisher",
    image: "/products/leong-hup-9304.jpg?v=8",
    imageFit: "cover",
    description:
      "Pakan komplit ternak babi fase finisher (penggemukan akhir) dari Leong Hup untuk mendukung pertambahan bobot badan optimal menjelang panen.",
    highlights: [
      "Diformulasikan untuk fase pembesaran akhir / penggemukan.",
      "Nutrisi energi dan protein terukur untuk efisiensi pakan.",
      "Tersedia karung 50 kg maupun eceran.",
    ],
    tone: "clay",
  },
  {
    id: "pakan-ikan",
    name: "Pakan Ikan",
    category: "Pakan Lainnya",
    format: "Pelet apung & tenggelam",
    size: "Eceran / sak",
    image: "/products/pakan-ikan.jpg?v=8",
    imageFit: "cover",
    description:
      "Pilihan pelet nutrisi seimbang untuk budidaya ikan air tawar seperti lele, nila, gurame, dan ikan mas.",
    highlights: [
      "Tersedia pilihan pelet apung maupun tenggelam sesuai jenis kolam.",
      "Mendukung pertumbuhan ikan air tawar harian.",
      "Tersedia pembelian eceran maupun per sak.",
    ],
    tone: "sage",
  },
  {
    id: "pakan-burung",
    name: "Pakan Burung",
    category: "Pakan Lainnya",
    format: "Voer & biji-bijian",
    size: "Kemasan harian",
    image: "/products/pakan-burung.jpg?v=8",
    imageFit: "cover",
    description:
      "Aneka pakan voer dan campuran biji-bijian untuk kebutuhan harian burung kicau maupun burung peliharaan.",
    highlights: [
      "Tersedia voer halus/kasar serta campuran biji-bijian pilihan.",
      "Cocok untuk perawatan harian burung kicau dan burung hias.",
      "Kemasan praktis siap pakai.",
    ],
    tone: "paper",
  },
  {
    id: "pakan-lembu",
    name: "Pakan Lembu",
    category: "Pakan Lainnya",
    format: "Konsentrat ternak",
    size: "Sak / pesanan",
    image: "/products/pakan-lembu.jpg?v=8",
    imageFit: "cover",
    description:
      "Pakan konsentrat pendamping hijauan untuk mendukung penggemukan dan kesehatan lembu/sapi.",
    highlights: [
      "Pelengkap pakan hijauan untuk meningkatkan bobot badan sapi/lembu.",
      "Diformulasikan sebagai pakan tambahan harian ternak ruminansia.",
      "Hubungi toko untuk ketersediaan sak dan pemesanan jumlah besar.",
    ],
    tone: "ink",
  },
];

export const vaccinationScheduleBroiler: VaccinationRow[] = [
  {
    age: "4 Hari",
    vaccine: "ND-IB / ND Aktif (opsional + AI Inaktif)",
    method: "Tetes mata / hidung (AI via suntik)",
    purpose: "Perlindungan awal terhadap Newcastle Disease (Tetelo) dan Infectious Bronchitis.",
  },
  {
    age: "10–14 Hari",
    vaccine: "Gumboro A / Gumboro B",
    method: "Air minum atau tetes mulut",
    purpose: "Mencegah penyakit Gumboro yang menyerang kekebalan tubuh ayam muda.",
  },
  {
    age: "18–21 Hari",
    vaccine: "ND Revaksinasi (opsional/kondisional)",
    method: "Air minum",
    purpose: "Memperkuat kekebalan ND hingga masa panen apabila wilayah rawan kasus.",
  },
];

export const vaccinationScheduleLayer: VaccinationRow[] = [
  {
    age: "4 Hari",
    vaccine: "ND-IB Aktif (+ AI Inaktif)",
    method: "Tetes mata / hidung & suntik",
    purpose: "Membentuk kekebalan dasar terhadap ND, IB, dan Flu Burung (AI).",
  },
  {
    age: "7 & 14 Hari",
    vaccine: "Gumboro A / Gumboro B",
    method: "Tetes mulut atau air minum",
    purpose: "Melindungi organ kekebalan tubuh pada masa brooding.",
  },
  {
    age: "3–4 Minggu",
    vaccine: "Fowl Pox (Cacar)",
    method: "Tusuk sayap (wing web)",
    purpose: "Mencegah infeksi virus cacar unggas.",
  },
  {
    age: "5–6 Minggu",
    vaccine: "Coryza (Snot) Inaktif",
    method: "Suntik intramuskular / subkutan",
    purpose: "Mencegah penyakit snot/pilek yang dapat menghambat pertumbuhan pullet.",
  },
  {
    age: "7–8 Minggu",
    vaccine: "Avian Influenza (AI) Inaktif",
    method: "Suntik intramuskular / subkutan",
    purpose: "Booster perlindungan terhadap virus Flu Burung.",
  },
  {
    age: "10–12 Minggu",
    vaccine: "ND-IB Lanjutan",
    method: "Air minum",
    purpose: "Menjaga kestabilan titer antibodi selama fase grower.",
  },
  {
    age: "16–18 Minggu",
    vaccine: "Kombinasi ND + IB + AI Inaktif",
    method: "Suntik (menjelang bertelur)",
    purpose: "Booster utama sebelum masuk masa produksi untuk melindungi organ reproduksi.",
  },
  {
    age: "> 18 Minggu (Produksi)",
    vaccine: "ND-IB Aktif (tiap 1–3 bln) & AI berkala",
    method: "Air minum / suntik sesuai evaluasi",
    purpose: "Mempertahankan kekebalan tubuh dan mencegah penurunan produksi telur.",
  },
];

export const vaccinationPrinciples = [
  {
    title: "Jaga rantai dingin (2°C – 8°C)",
    detail: "Simpan vaksin pada suhu dingin sejak pembelian hingga pelaksanaan. Hindari paparan panas dan sinar matahari langsung.",
  },
  {
    title: "Hanya vaksin ayam sehat",
    detail: "Tunda vaksinasi jika ayam sedang sakit atau stres berat agar pembentukan antibodi berjalan optimal.",
  },
  {
    title: "Manajemen air minum",
    detail: "Untuk vaksin via air minum, puasakan air 1–2 jam sebelumnya, pastikan wadah bebas desinfektan, dan habiskan dalam 1–2 jam.",
  },
  {
    title: "Berikan vitamin anti-stres",
    detail: "Berikan vitamin seperti Vita Chick 1–2 hari sebelum dan sesudah vaksinasi untuk membantu meminimalkan stres pasca-vaksin.",
  },
];

export const faqs = [
  {
    id: "retail-wholesale",
    question: "Apakah bisa beli eceran atau harus per karung?",
    answer:
      "Bisa keduanya. Pakan pabrikan (New Hope, Gold Coin, Leong Hup), jagung, dan dedak tersedia dalam karung utuh maupun eceran sesuai kebutuhan kandang. Obat dan vitamin Medion juga tersedia per sachet maupun kemasan botol.",
  },
  {
    id: "doc-order",
    question: "Bagaimana cara memesan Ayam DOC?",
    answer:
      "Pengadaan DOC mengikuti jadwal masuk bibit. Hubungi kami lewat WhatsApp terlebih dahulu untuk cek jadwal terdekat dan konfirmasi jumlah boks yang dibutuhkan.",
  },
  {
    id: "consultation",
    question: "Belum yakin pakan atau obat mana yang cocok?",
    answer:
      "Silakan datang langsung ke toko atau kirim pertanyaan lewat WhatsApp. Kami siap membantu mencocokkan kode pakan berdasarkan usia ternak serta aturan pakai obat Medion.",
  },
  {
    id: "pickup-delivery",
    question: "Bisa ambil di toko atau diantar?",
    answer:
      "Pesanan dapat langsung diambil di Jl. Diponegoro No. 292F, Kisaran Kota pada jam buka (Senin–Sabtu, 08.00–17.00 WIB). Untuk pengantaran area sekitar, silakan konfirmasi saat pemesanan.",
  },
];
