const promoData = [
  {
    id: 1,
    title: 'NGEKOS MAKIN LAMA & BETAH MAKIN HEMAT TANPA RESAH',
    discount: 'DISKON s.d. 2.5 JUTA',
    validity: '*Berlaku untuk sewa kos langsung 3, 6, dan 12 bulan',
    brand: 'singgahsini | apik',
    bgColor: 'from-purple-700 via-indigo-800 to-purple-900',
    image: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=800&q=80',
    badge: 'PROMO SPESIAL'
  },
  {
    id: 2,
    title: 'PROMO NGEBUT EXTRA KOS NYAMAN DEKAT KAMPUS',
    discount: 'DISKON s.d. 729.000',
    validity: 'Berlaku 29 - 31 Juli 2026',
    brand: 'singgahsini | apik',
    bgColor: 'from-fuchsia-700 via-purple-800 to-indigo-900',
    image: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=800&q=80',
    badge: 'FLASH SALE'
  },
  {
    id: 3,
    title: 'GARANSI DEPOSIT & BEBAS BIAYA LAYANAN',
    discount: 'CASHBACK HINGGA 50%',
    validity: 'Khusus transaksi pengguna baru bulan ini',
    brand: 'mamikos promo',
    bgColor: 'from-emerald-600 via-teal-700 to-cyan-800',
    image: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=800&q=80',
    badge: 'PENGGUNA BARU'
  },
  {
    id: 4,
    title: 'KOS ANGGUN & EKSKLUSIF FASILITAS LENGKAP',
    discount: 'POTONGAN SEWA RP 500RB',
    validity: 'Siap huni, WiFi kencang, AC & Kamar Mandi Dalam',
    brand: 'mamikos pilihan',
    bgColor: 'from-blue-700 via-indigo-800 to-violet-900',
    image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80',
    badge: 'REKOMENDASI'
  }
]

const dummyKosList = [
  {
    id: 1,
    image: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=600&q=80',
    imageAlt: 'Kost Habibie Ploso Tipe A',
    specialTag: 'RARE KOST',
    showBadgeLogo: true,
    type: 'Campur',
    rating: 3.5,
    remainingRooms: 1,
    title: 'Kost Habibie Ploso Tipe A',
    location: 'Tambaksari, Surabaya',
    city: 'Surabaya',
    facilities: 'K. Mandi Dalam · WiFi · AC · Kloset Duduk · Kasur',
    discountText: 'Diskon 78rb',
    originalPrice: 1550000,
    price: 1472500,
    pricePeriod: '(Bulan pertama)'
  },
  {
    id: 2,
    image: 'https://images.unsplash.com/photo-1598928506311-c55ded91a20c?auto=format&fit=crop&w=600&q=80',
    imageAlt: 'Kost Gamelan House Tipe B',
    specialTag: 'BEBAS DEPOSIT',
    showBadgeLogo: true,
    type: 'Campur',
    rating: 4.0,
    remainingRooms: 2,
    title: 'Kost Gamelan House Tipe B',
    location: 'Kraton, Yogyakarta',
    city: 'Yogyakarta',
    facilities: 'WiFi · Kloset Duduk · Kasur',
    discountText: 'Diskon 91rb',
    originalPrice: 1300000,
    price: 1209000,
    pricePeriod: '(Bulan pertama)'
  },
  {
    id: 3,
    image: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=600&q=80',
    imageAlt: 'Kost Gamelan House Tipe A',
    specialTag: 'BEBAS DEPOSIT',
    showBadgeLogo: true,
    type: 'Campur',
    rating: 4.9,
    remainingRooms: 3,
    title: 'Kost Gamelan House Tipe A',
    location: 'Kraton, Yogyakarta',
    city: 'Yogyakarta',
    facilities: 'K. Mandi Dalam · WiFi · AC · Kloset Duduk',
    discountText: 'Diskon 140rb',
    originalPrice: 2000000,
    price: 1860000,
    pricePeriod: '(Bulan pertama)'
  },
  {
    id: 4,
    image: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=600&q=80',
    imageAlt: 'Kost Griya Aspen Dago Pakar Tipe B',
    specialTag: null,
    showBadgeLogo: true,
    type: 'Putra',
    rating: 4.2,
    remainingRooms: 3,
    title: 'Kost Griya Aspen Dago Pakar Tipe B',
    location: 'Cimenyan, Bandung',
    city: 'Bandung',
    facilities: 'WiFi · Kloset Duduk · Kasur',
    discountText: 'Diskon 171rb',
    originalPrice: 1925000,
    price: 1754000,
    pricePeriod: '(Bulan pertama)'
  },
  {
    id: 5,
    image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=600&q=80',
    imageAlt: 'Kost Mahoni Eksekutif Tipe C',
    specialTag: 'SUPERDAPAT',
    showBadgeLogo: true,
    type: 'Putri',
    rating: 4.7,
    remainingRooms: 2,
    title: 'Kost Mahoni Eksekutif Tipe C',
    location: 'Kuningan, Jakarta',
    city: 'Jakarta',
    facilities: 'K. Mandi Dalam · WiFi · AC · TV · Water Heater',
    discountText: 'Diskon 200rb',
    originalPrice: 2700000,
    price: 2500000,
    pricePeriod: '(Bulan pertama)'
  },
  {
    id: 6,
    image: 'https://images.unsplash.com/photo-1540518614846-7eded433c457?auto=format&fit=crop&w=600&q=80',
    imageAlt: 'Kost Pondok Indah Asri Tipe Deluxe',
    specialTag: 'RARE KOST',
    showBadgeLogo: true,
    type: 'Campur',
    rating: 4.6,
    remainingRooms: 1,
    title: 'Kost Pondok Indah Asri Tipe Deluxe',
    location: 'Kebayoran Baru, Jakarta',
    city: 'Jakarta',
    facilities: 'K. Mandi Dalam · WiFi · AC · Kloset Duduk · Dapur',
    discountText: 'Diskon 150rb',
    originalPrice: 3200000,
    price: 3050000,
    pricePeriod: '(Bulan pertama)'
  },
  {
    id: 7,
    image: 'https://images.unsplash.com/photo-1554995207-c18c203602cb?auto=format&fit=crop&w=600&q=80',
    imageAlt: 'Kost Melati Parkview Tipe A',
    specialTag: 'BEBAS DEPOSIT',
    showBadgeLogo: true,
    type: 'Putri',
    rating: 4.5,
    remainingRooms: 4,
    title: 'Kost Melati Parkview Tipe A',
    location: 'Gubeng, Surabaya',
    city: 'Surabaya',
    facilities: 'WiFi · AC · Lemari · Kasur Queen Size',
    discountText: 'Diskon 120rb',
    originalPrice: 1800000,
    price: 1680000,
    pricePeriod: '(Bulan pertama)'
  },
  {
    id: 8,
    image: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=600&q=80',
    imageAlt: 'Kost Royal Residence Tipe VIP',
    specialTag: 'SUPERDAPAT',
    showBadgeLogo: true,
    type: 'Campur',
    rating: 4.9,
    remainingRooms: 2,
    title: 'Kost Royal Residence Tipe VIP',
    location: 'Denpasar, Bali',
    city: 'Bali',
    facilities: 'K. Mandi Dalam · WiFi · Kolam Renang · Balon AC',
    discountText: 'Diskon 250rb',
    originalPrice: 3500000,
    price: 3250000,
    pricePeriod: '(Bulan pertama)'
  }
]

const cities = [
  'Semua Kota',
  'Jakarta',
  'Bandung',
  'Surabaya',
  'Yogyakarta',
  'Semarang',
  'Malang',
  'Bali',
  'Medan',
  'Makassar'
]

const rekomendasiCities = [
  'Denpasar Bali',
  'Surabaya',
  'Bandung',
  'Yogyakarta',
  'Jakarta',
  'Semarang'
]

const promoLagiCities = [
  'Semua Kota',
  'Cikarang',
  'Jakarta',
  'Tangerang',
  'Bekasi',
  'Depok'
]

const rekomendasiKosList = [
  {
    id: 101,
    image: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=600&q=80',
    imageAlt: 'Kost Amrita Residence',
    specialTag: null,
    showBadgeLogo: false,
    showThumbsUpBadge: true,
    type: 'Campur',
    rating: null,
    remainingRooms: 3,
    title: 'Kost Amrita Residence',
    location: 'Denpasar Timur',
    city: 'Denpasar Bali',
    facilities: 'K. Mandi Dalam · WiFi · AC · Kloset Duduk · Kasur',
    discountText: null,
    originalPrice: null,
    price: 2850000,
    pricePeriod: '/bulan'
  },
  {
    id: 102,
    image: 'https://images.unsplash.com/photo-1598928506311-c55ded91a20c?auto=format&fit=crop&w=600&q=80',
    imageAlt: 'Kost Sukha Living',
    specialTag: null,
    showBadgeLogo: false,
    showThumbsUpBadge: true,
    type: 'Campur',
    rating: null,
    remainingRooms: 2,
    title: 'Kost Sukha Living',
    location: 'Kuta',
    city: 'Denpasar Bali',
    facilities: 'K. Mandi Dalam · WiFi · AC · Kloset Duduk · Kasur',
    discountText: null,
    originalPrice: null,
    price: 4100000,
    pricePeriod: '/bulan'
  },
  {
    id: 103,
    image: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=600&q=80',
    imageAlt: 'Kost Surf Doggie Inn Tipe Ac',
    specialTag: null,
    showBadgeLogo: false,
    showThumbsUpBadge: true,
    type: 'Campur',
    rating: 5.0,
    remainingRooms: 2,
    title: 'Kost Surf Doggie Inn Tipe Ac',
    location: 'Kecamatan Kuta',
    city: 'Denpasar Bali',
    facilities: 'K. Mandi Dalam · WiFi · AC · Kloset Duduk · Kasur',
    discountText: null,
    originalPrice: null,
    price: 5000000,
    pricePeriod: '/bulan'
  },
  {
    id: 104,
    image: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=600&q=80',
    imageAlt: 'Kost Soka Residence Super Deluxe',
    specialTag: null,
    showBadgeLogo: false,
    showThumbsUpBadge: true,
    type: 'Campur',
    rating: null,
    remainingRooms: 2,
    title: 'Kost Soka Residence Super Deluxe',
    location: 'Denpasar Timur',
    city: 'Denpasar Bali',
    facilities: 'K. Mandi Dalam · WiFi · AC · Kloset Duduk · Kasur',
    discountText: null,
    originalPrice: null,
    price: 4500000,
    pricePeriod: '/bulan'
  }
]

const promoLagiKosList = [
  {
    id: 201,
    image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=600&q=80',
    imageAlt: 'Kost Brown Residence Tipe Executive',
    specialTag: null,
    showBadgeLogo: false,
    type: 'Campur',
    rating: null,
    remainingRooms: null,
    title: 'Kost Brown Residence Tipe Executive',
    location: 'Sawah Besar',
    city: 'Jakarta',
    facilities: 'K. Mandi Dalam · WiFi · AC · Kloset Duduk · Kasur',
    promoTag: 'Promo Soft Opening',
    price: 3300000,
    pricePeriod: '/bulan'
  },
  {
    id: 202,
    image: 'https://images.unsplash.com/photo-1540518614846-7eded433c457?auto=format&fit=crop&w=600&q=80',
    imageAlt: 'Kost Meadowgreen Aegis Deltamas Vvip',
    specialTag: null,
    showBadgeLogo: false,
    type: 'Putri',
    rating: null,
    remainingRooms: 1,
    title: 'Kost Meadowgreen Aegis Deltamas Vvip...',
    location: 'Cikarang Selatan',
    city: 'Cikarang',
    facilities: 'K. Mandi Dalam · WiFi · AC · Kloset Duduk · Kasur',
    promoTag: 'Promo',
    price: 1700000,
    pricePeriod: '/bulan'
  },
  {
    id: 203,
    image: 'https://images.unsplash.com/photo-1554995207-c18c203602cb?auto=format&fit=crop&w=600&q=80',
    imageAlt: 'Kost Aeon Zonero Deltamas Tipe A',
    specialTag: null,
    showBadgeLogo: false,
    type: 'Putri',
    rating: null,
    remainingRooms: 1,
    title: 'Kost Aeon Zonero Deltamas Tipe A',
    location: 'Kecamatan Cikarang Pusat',
    city: 'Cikarang',
    facilities: 'K. Mandi Dalam · WiFi · AC · Kloset Duduk · Kasur',
    promoTag: 'Promo Sekolah',
    price: 1600000,
    pricePeriod: '/bulan'
  },
  {
    id: 204,
    image: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=600&q=80',
    imageAlt: 'Kost Giic Sukamahi Tipe A',
    specialTag: null,
    showBadgeLogo: false,
    type: 'Putri',
    rating: null,
    remainingRooms: 1,
    title: 'Kost Giic Sukamahi Tipe A',
    location: 'Cikarang Pusat',
    city: 'Cikarang',
    facilities: 'K. Mandi Dalam · WiFi · AC · Kloset Duduk · Kasur',
    promoTag: 'Kos Megah Harga Murah',
    price: 1900000,
    pricePeriod: '/bulan'
  }
]

const popularRegions = [
  {
    id: 1,
    title: 'Kos Yogyakarta',
    image: 'https://images.unsplash.com/photo-1596402184320-417e7178b2cd?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 2,
    title: 'Kos Jakarta',
    image: 'https://images.unsplash.com/photo-1555899434-94d1368aa7af?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 3,
    title: 'Kos Bandung',
    image: 'https://images.unsplash.com/photo-1588668214407-6ea9a6d8c272?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 4,
    title: 'Kos Surabaya',
    image: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 5,
    title: 'Kos Malang',
    image: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 6,
    title: 'Kos Semarang',
    image: 'https://images.unsplash.com/photo-1598928506311-c55ded91a20c?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 7,
    title: 'Kos Medan',
    image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=600&q=80'
  }
]

const popularCampuses = [
  {
    id: 1,
    name: 'UGM',
    city: 'Jogja',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/9/9c/Logo_UGM.svg'
  },
  {
    id: 2,
    name: 'UNDIP',
    city: 'Semarang',
    logo: 'https://upload.wikimedia.org/wikipedia/id/e/eb/Logo_Universitas_Diponegoro.png'
  },
  {
    id: 3,
    name: 'UI',
    city: 'Depok',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/0/07/Makara_UI.png'
  },
  {
    id: 4,
    name: 'UNPAD',
    city: 'Jatinangor',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/e/e0/Logo_Unpad.svg'
  },
  {
    id: 5,
    name: 'STAN',
    city: 'Jakarta',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/8/87/Logo_PKN_STAN.png'
  },
  {
    id: 6,
    name: 'UB',
    city: 'Malang',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/7/75/Logo_Universitas_Brawijaya.svg'
  },
  {
    id: 7,
    name: 'UNAIR',
    city: 'Surabaya',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/b/b7/Universitas_Airlangga_logo.png'
  }
]

const featuresList = [
  {
    letter: 'a',
    title: 'Fitur Pencarian',
    description:
      'Di kolom pencarian, kamu bisa cari kos di sekitarmu atau kos di seluruh daerah di Indonesia dengan memasukkan keyword, seperti kos dekat Kampus/Universitas di masing-masing kota, cari kos di Jogja, Depok, Jakarta, Surabaya, Bandung, dan kota besar lainnya atau cari kos di sekitar lokasi saya saat ini.'
  },
  {
    letter: 'b',
    title: 'Filter Pencarian',
    description:
      'Cari kos berdasarkan fasilitas kos yang kamu mau, lebih mudah dengan filter berdasarkan Kos AC, Kos Kamar mandi dalam, Kos Wifi. Bisa juga pilih kos dengan tipe kos, mulai dari Kos Harian, Kos Bulanan hingga Kos Tahunan. Mau cari Kos Bebas, Kos Pasutri, Kos Putra, Kos Putri, Kos Campur juga bisa.'
  },
  {
    letter: 'c',
    title: 'Chat dengan Penyewa',
    description:
      'Terhubung langsung dengan pemilik kos dan bisa bertanya lebih lanjut mengenai info kos melalui fitur chat di Mamikos.'
  },
  {
    letter: 'd',
    title: 'Sewa Langsung via Mamikos',
    description:
      'Bisa langsung mengajukan sewa kos di aplikasi atau website Mamikos. Bahkan, kamu bisa mulai sewa kos dari 3 bulan sebelum masuk kosan. Transaksi lebih aman, tanpa takut kamarnya penuh keduluan orang lain.'
  },
  {
    letter: 'e',
    title: 'Virtual Tour',
    description:
      'Virtual Tour Mamikos adalah media foto lingkungan kos dalam 360° yang diperuntukkan untuk kamu, para pencari kos, agar dapat mengetahui kondisi lingkungan kos secara detail tanpa harus survei langsung. Fitur ini cocok jadi andalanmu yang butuh kosan tapi tidak punya waktu untuk survei langsung, karena fitur ini menampilkan keadaan kos secara lengkap dari berbagai sudut.'
  },
  {
    letter: 'f',
    title: 'Pembayaran via Mamikos',
    description:
      'Bayar kosan anti ribet, cashless, dan jaminan aman, dengan beragam pilihan metode pembayaran. Nikmati promo-promo menarik yang diselenggarakan secara berkala untuk membantu kamu ngekos lebih hemat.'
  },
  {
    letter: 'g',
    title: 'MamiPoin',
    description:
      'Sebagai wujud terima kasih, Mamikos menghadirkan program loyalty melalui MamiPoin. Anak kos bisa mendapatkan poin sebagai cashback setiap melakukan pembayaran kos dan dapat dikumpulkan untuk digunakan sebagai tambahan diskon di pembayaran kos selanjutnya. Pemilik kos juga akan mendapatkan MamiPoin setiap melakukan aktivitas di Mamikos dan dapat dikumpulkan untuk ditukar menjadi beragam hadiah menarik atau tambahan diskon di pembayaran paket Mamikos GoldPlus.'
  },
  {
    letter: 'h',
    title: 'Kos Review',
    description:
      'Lihat review dari para penghuni kos agar kamu semakin yakin untuk sewa kos. Kamu juga bisa tulis pengalaman kamu selama ngekos untuk menambah info kos tersebut.'
  },
  {
    letter: 'i',
    title: 'Favorit',
    description:
      'Ketemu dengan kos idaman, bisa disimpan dulu melalui fitur favorit kos. Kos yang sudah kamu simpan, dapat kamu sewa di kemudian hari.'
  }
]

export {
  promoData,
  dummyKosList,
  cities,
  rekomendasiCities,
  promoLagiCities,
  rekomendasiKosList,
  promoLagiKosList,
  popularRegions,
  popularCampuses,
  featuresList,
}