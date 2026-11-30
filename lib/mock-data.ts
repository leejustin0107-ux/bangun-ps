import type { BrandId } from "../components/brand-logos";

export type ProductCategory =
  | "DOC"
  | "Pakan Unggas"
  | "Obat & Vitamin"
  | "Bahan Pakan"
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
    note: "Tersedia seri B11K, B12K, L83-S, D93, dan P100.",
    category: "Pakan Unggas",
  },
  {
    id: "gold-coin",
    name: "Gold Coin",
    role: "Pakan Unggas",
    note: "Pilihan pakan ayam pedaging & petelur berkualitas.",
    category: "Pakan Unggas",
  },
  {
    id: "leong-hup",
    name: "Leong Hup",
    role: "Pakan Unggas",
    note: "Rangkaian pakan unggas untuk kebutuhan harian peternak.",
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
  "DOC",
  "Pakan Unggas",
  "Obat & Vitamin",
  "Bahan Pakan",
  "Pakan Lainnya",
];

export const products: Product[] = [
  // DOC
  {
    id: "ayam-doc",
    name: "Ayam DOC",
    category: "DOC",
    format: "Bibit Day Old Chick",
    size: "Per boks / pesanan",
    badge: "Bibit Unggas",
    image: "/products/ayam-doc.jpg",
    imageFit: "cover",
    description:
      "Bibit anak ayam umur sehari (DOC) pilihan untuk kebutuhan budidaya ayam potong, petelur, maupun ayam kampung.",
    highlights: [
      "Tersedia untuk ayam broiler, petelur, dan kampung/buras.",
      "Pengadaan mengikuti jadwal masuk bibit (hatchery).",
      "Hubungi toko lewat WhatsApp terlebih dahulu untuk konfirmasi jadwal dan jumlah boks.",
    ],
    tone: "clay",
  },

  // Pakan Unggas - New Hope (plus Gold Coin & Leong Hup availability)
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
    image: "/products/new-hope-b11k.jpg",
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
    image: "/products/new-hope-b12k.jpg",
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
    image: "/products/new-hope-l83s.jpg",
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
    image: "/products/new-hope-d93.jpg",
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
    image: "/products/new-hope-p100.jpg",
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
    image: "/products/jagung-bulat.jpg",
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
    image: "/products/jagung-giling.jpg",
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
    image: "/products/jagung-menir.jpg",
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
    id: "dedak-padi",
    name: "Dedak",
    category: "Bahan Pakan",
    format: "Dedak halus",
    size: "Eceran / karung",
    image: "/products/dedak-padi.jpg",
    imageFit: "cover",
    description:
      "Dedak padi halus sebagai bahan campuran pakan ekonomis untuk ayam kampung, bebek, dan ternak rumahan.",
    highlights: [
      "Tekstur halus dan segar untuk campuran ransum harian.",
      "Sering dipadukan dengan jagung giling atau pakan pabrikan.",
      "Tersedia pembelian eceran maupun per karung.",
    ],
    tone: "ink",
  },

  // Pakan Lainnya
  {
    id: "pakan-ikan",
    name: "Pakan Ikan",
    category: "Pakan Lainnya",
    format: "Pelet apung & tenggelam",
    size: "Eceran / sak",
    image: "/products/pakan-ikan.jpg",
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
    id: "pakan-kucing",
    name: "Pakan Kucing",
    category: "Pakan Lainnya",
    format: "Dry food (Kibble)",
    size: "Kemasan display / eceran",
    badge: "Display",
    image: "/products/pakan-kucing.jpg",
    imageFit: "cover",
    description:
      "Contoh display pakan kucing kering harian dengan nutrisi seimbang untuk menjaga kesehatan bulu dan pencernaan kucing.",
    highlights: [
      "Tersedia pilihan kibble kering untuk konsumsi harian kucing.",
      "Cocok untuk kucing rumahan dewasa maupun anak kucing.",
      "Tanyakan varian dan kemasan yang tersedia langsung ke toko.",
    ],
    tone: "clay",
  },
  {
    id: "pakan-burung",
    name: "Pakan Burung",
    category: "Pakan Lainnya",
    format: "Voer & biji-bijian",
    size: "Kemasan harian",
    image: "/products/pakan-burung.jpg",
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
    image: "/products/pakan-lembu.jpg",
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
