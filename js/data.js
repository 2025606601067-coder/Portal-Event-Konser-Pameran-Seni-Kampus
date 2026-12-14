window.PORTAL_EVENTS = [
  {
    id: "gema-akustik-kampus",
    title: "Gema Akustik Malam Minggu: Edisi Indie dan Folk",
    category: "Konser Musik",
    dateText: "Sabtu, 16 Januari 2027",
    sortDate: "2027-01-16",
    timeText: "18.30 - 22.00 WIB",
    venue: "Auditorium Utama Gedung C",
    organizer: "UKM Musik dan Paduan Suara Mahasiswa",
    image: "./assets/images/event-gema-akustik.jpg",
    imageCaption: "Dokumentasi panggung akustik Auditorium Utama Gedung C (Rasio 16:9)",
    featured: false,
    summary: "Pertunjukan musik akustik dan folk dari empat unit band mahasiswa dengan tata suara intim di auditorium utama.",
    description: [
      "Gema Akustik Malam Minggu mempertemukan penulis lagu mahasiswa dan ansambel akustik lintas fakultas dalam satu panggung berkapasitas terbatas.",
      "Pengaturan tata lampu hangat dan sistem audio ruang tertutup dirancang agar penonton dapat menyimak aransemen vokal dan instrumen petik secara jernih."
    ],
    performers: [
      "Senandung Sore (Set Akustik 45 menit)",
      "Loka Nada (Folk Kontemporer)",
      "Kwartet Gesek Fakultas Seni",
      "Kolektif Audio Kampus (Sesi Penutup)"
    ],
    rundown: [
      { time: "18.00 WIB", agenda: "Pembukaan pintu auditorium dan penukaran kode tiket" },
      { time: "18.30 WIB", agenda: "Penampilan pembuka oleh Kwartet Gesek Fakultas Seni" },
      { time: "19.20 WIB", agenda: "Set utama Loka Nada dan Senandung Sore" },
      { time: "21.15 WIB", agenda: "Kolaborasi lintas penampil dan penutupan acara" }
    ],
    tiers: [
      { code: "reguler", name: "Reguler Tribun", price: 35000, quota: 120, note: "Kursi bernomor zona atas dengan pandangan penuh ke panggung" },
      { code: "depan", name: "Area Depan Panggung", price: 60000, quota: 28, note: "Baris 1 sampai 4 dekat panggung serta lembar lirik cetak" }
    ]
  },
  {
    id: "pameran-rupa-batas-kota",
    title: "Pameran Seni Rupa: Batas Kota dan Ingatan Ruang",
    category: "Pameran Seni",
    dateText: "22 - 25 Januari 2027",
    sortDate: "2027-01-22",
    timeText: "10.00 - 20.00 WIB",
    venue: "Galeri Lantai 2 Gedung Perpustakaan",
    organizer: "Himpunan Mahasiswa Desain dan Seni Rupa",
    image: "./assets/images/event-pameran-rupa.jpg",
    imageCaption: "Ruang pamer lukisan, seni grafis, dan instalasi ruang di Galeri Lantai 2 (Rasio 16:9)",
    featured: false,
    summary: "Pameran 28 karya lukis, cetak saring, dan instalasi arsip visual yang merekam perubahan lanskap permukiman sekitar kampus.",
    description: [
      "Batas Kota dan Ingatan Ruang menghimpun karya tugas studio dan riset lapangan 28 perupa muda selama dua semester terakhir.",
      "Setiap pengunjung memperoleh panduan rute kuratorial untuk menelusuri medium cat minyak, cukil kayu, hingga instalasi suara lingkungan."
    ],
    performers: [
      "28 Perupa Mahasiswa Lintas Angkatan",
      "Ardiansyah Putra (Kurator Tamu)",
      "Forum Diskusi Terbuka pada Sabtu pukul 15.00 WIB"
    ],
    rundown: [
      { time: "10.00 WIB", agenda: "Galeri dibuka untuk sesi kunjungan pagi" },
      { time: "14.00 WIB", agenda: "Tur kuratorial bersama tim perupa" },
      { time: "16.30 WIB", agenda: "Lokakarya singkat cetak grafis cukil kayu" },
      { time: "20.00 WIB", agenda: "Penutupan ruang pamer harian" }
    ],
    tiers: [
      { code: "harian", name: "Tiket Harian Pameran", price: 15000, quota: 200, note: "Akses satu hari penuh ke seluruh ruang galeri" },
      { code: "terusan", name: "Terusan 4 Hari dan Katalog", price: 40000, quota: 42, note: "Bebas masuk selama 4 hari ditambah buku katalog pameran" }
    ]
  },
  {
    id: "pentas-teater-ruang-tunggu",
    title: "Pentas Teater: Ruang Tunggu Stasiun Terakhir",
    category: "Pertunjukan & Teater",
    dateText: "Sabtu, 30 Januari 2027",
    sortDate: "2027-01-30",
    timeText: "19.30 - 21.30 WIB",
    venue: "Teater Tertutup Pusat Kegiatan Mahasiswa",
    organizer: "Teater Garis Lurus Kampus",
    image: "./assets/images/event-teater-stasiun.jpg",
    imageCaption: "Latihan tata panggung dan pencahayaan naskah Ruang Tunggu Stasiun Terakhir (Rasio 16:9)",
    featured: false,
    summary: "Naskah drama realis satu babak tentang lima penumpang kereta malam yang tertahan hujan badai di peron perbatasan.",
    description: [
      "Dipentaskan tanpa jeda selama 105 menit, naskah asli karya anggota Teater Garis Lurus ini menyoroti percakapan antarpenumpang dengan latar bunyi hujan dan pengumuman peron secara langsung.",
      "Kapasitas penonton dibatasi hanya 115 kursi untuk menjaga kedekatan ekspresi aktor dengan barisan penonton."
    ],
    performers: [
      "Nabila Putri (Sutradara)",
      "14 Pemeran Utama dan Figur Panggung",
      "Ansambel Perkusi Teater (Ilustrasi Musik Langsung)"
    ],
    rundown: [
      { time: "19.00 WIB", agenda: "Registrasi penonton dan pengambilan nomor kursi" },
      { time: "19.30 WIB", agenda: "Pintu ditutup dan pementasan babak dimulai" },
      { time: "21.15 WIB", agenda: "Sesi tanya jawab bersama sutradara dan penulis naskah" }
    ],
    tiers: [
      { code: "balkon", name: "Kursi Balkon", price: 25000, quota: 80, note: "Area balkon tingkat dua dengan sudut pandang menyeluruh" },
      { code: "utama", name: "Kursi Utama Tengah", price: 45000, quota: 22, note: "Area lantai dasar sejajar panggung" }
    ]
  },
  {
    id: "konser-orkestra-simfoni-muda",
    title: "Konser Kamar: Simfoni Muda dan Lagu Daerah Nusantara",
    category: "Konser Musik",
    dateText: "Sabtu, 6 Februari 2027",
    sortDate: "2027-02-06",
    timeText: "19.00 - 21.30 WIB",
    venue: "Aula Besar Rektorat",
    organizer: "Orkestra Mahasiswa dan Komunitas Karawitan",
    image: "./assets/images/event-orkestra-nusantara.jpg",
    featuredImage: "./assets/images/sorotan-utama.jpg",
    imageCaption: "Formasi ansambel gesek dan tiup Orkestra Mahasiswa di Aula Besar Rektorat (Rasio 16:9)",
    featured: true,
    summary: "Kolaborasi 42 pemusik orkestra kamar dengan instrumen gamelan dan vokal paduan suara membawakan aransemen lagu daerah.",
    description: [
      "Konser ini menyajikan delapan repertoar baru yang memadukan tangga nada pelog dan slendro ke dalam format kuartet gesek, alat tiup kayu, dan perkusi simfonik.",
      "Seluruh partitur ditulis dan diaransemen oleh mahasiswa jurusan musik serta anggota unit kegiatan kesenian."
    ],
    performers: [
      "42 Pemusik Orkestra Kamar Kampus",
      "Raka Pratama (Solis Biola)",
      "Paduan Suara Gema Nusantara"
    ],
    rundown: [
      { time: "18.30 WIB", agenda: "Penonton memasuki Aula Besar Rektorat" },
      { time: "19.00 WIB", agenda: "Bagian I: Repertoar Klasik dan Overture Nusantara" },
      { time: "20.00 WIB", agenda: "Jeda istirahat 15 menit" },
      { time: "20.15 WIB", agenda: "Bagian II: Kolaborasi Karawitan dan Paduan Suara" }
    ],
    tiers: [
      { code: "sayap", name: "Reguler Sayap Kiri atau Kanan", price: 40000, quota: 90, note: "Kursi sisi kiri dan kanan aula utama" },
      { code: "vip", name: "VIP Tengah dan Buku Program", price: 75000, quota: 24, note: "Baris tengah akustik optimal beserta buku catatan partitur" }
    ]
  },
  {
    id: "eksibisi-fotografi-analog",
    title: "Eksibisi Fotografi Analog dan Cetak Kamar Gelap",
    category: "Pameran Seni",
    dateText: "12 - 14 Februari 2027",
    sortDate: "2027-02-12",
    timeText: "09.00 - 18.00 WIB",
    venue: "Selasar Timur Gedung Komunikasi",
    organizer: "Klub Fotografi Lensa Kampus",
    image: "./assets/images/event-fotografi-analog.jpg",
    imageCaption: "Deretan cetakan foto hitam putih proses kamar gelap di Selasar Timur (Rasio 16:9)",
    featured: false,
    summary: "Pameran 65 karya cetak perak gelatin dari negatif film 35mm dan medium format beserta demonstrasi cuci film manual.",
    description: [
      "Seluruh foto yang dipajang diproses secara manual di ruang gelap laboratorium fotografi kampus tanpa penyuntingan digital.",
      "Pengunjung yang mengambil paket lokakarya dapat mencoba langsung proses pencelupan kertas foto di bawah lampu merah kamar gelap."
    ],
    performers: [
      "19 Fotografer Mahasiswa Klub Lensa Kampus",
      "Dimas Prakoso (Instruktur Kamar Gelap)"
    ],
    rundown: [
      { time: "09.00 WIB", agenda: "Pembukaan pameran cetak perak gelatin" },
      { time: "13.30 WIB", agenda: "Demonstrasi cuci negatif film hitam putih 35mm" },
      { time: "15.30 WIB", agenda: "Sesi cetak kontak bersama peserta lokakarya" }
    ],
    tiers: [
      { code: "umum", name: "Masuk Pameran Umum", price: 10000, quota: 150, note: "Akses melihat seluruh 65 karya cetak dan sesi demo terbuka" },
      { code: "lokakarya", name: "Pameran dan Lokakarya Kamar Gelap", price: 55000, quota: 18, note: "Termasuk bahan kimia, kertas foto, dan 2 hasil cetak dibawa pulang" }
    ]
  },
  {
    id: "malam-puisi-dan-musik-eksperimental",
    title: "Malam Pembacaan Puisi dan Bunyi Eksperimental",
    category: "Pertunjukan & Teater",
    dateText: "Jumat, 19 Februari 2027",
    sortDate: "2027-02-19",
    timeText: "19.00 - 22.00 WIB",
    venue: "Amphitheater Terbuka Taman Kampus",
    organizer: "Komunitas Sastra dan Kolektif Synth Kampus",
    image: "./assets/images/event-puisi-bunyi.jpg",
    imageCaption: "Panggung terbuka Amphitheater Taman Kampus saat sesi pembacaan puisi malam (Rasio 16:9)",
    featured: false,
    summary: "Pertemuan pembacaan puisi kontemporer dengan komposisi synthesizer modular dan proyeksi teks langsung di ruang terbuka.",
    description: [
      "Delapan penyair mahasiswa membacakan antologi bertema kehidupan urban dan ingatan masa kuliah dengan iringan tekstur bunyi elektronik secara langsung.",
      "Acara berlangsung di ruang terbuka taman kampus; pengunjung disarankan membawa jaket tipis untuk sesi malam."
    ],
    performers: [
      "8 Penyair Terpilih Antologi Kampus",
      "Duo Arus Balik (Synthesizer Modular)",
      "Studio Proyeksi Teks Langsung"
    ],
    rundown: [
      { time: "19.00 WIB", agenda: "Pembukaan amphitheater dan pembagian zine" },
      { time: "19.30 WIB", agenda: "Babak pembacaan puisi bagian pertama" },
      { time: "20.45 WIB", agenda: "Improvisasi bunyi modular dan pembacaan penutup" }
    ],
    tiers: [
      { code: "bebas", name: "Tiket Masuk Bebas Duduk", price: 20000, quota: 110, note: "Area duduk undakan batu amphitheater" },
      { code: "zine", name: "Paket Zine Puisi dan Kursi Depan", price: 35000, quota: 30, note: "Termasuk buku antologi cetak terbatas dan bantalan duduk" }
    ]
  }
];

(function () {
  const STORAGE_KEY = "panggung_kampus_bookings_v1";

  window.PORTAL_EVENTS.forEach(function (ev) {
    ev.tiers.forEach(function (tier) {
      if (typeof tier.baseQuota !== "number") {
        tier.baseQuota = tier.quota;
      }
    });
  });

  function syncEventQuotas() {
    let bookings = [];
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      bookings = raw ? JSON.parse(raw) : [];
    } catch (err) {
      bookings = [];
    }

    window.PORTAL_EVENTS.forEach(function (ev) {
      ev.tiers.forEach(function (tier) {
        const used = bookings
          .filter(function (b) {
            return b.eventId === ev.id && (b.tierCode === tier.code || b.tierName === tier.name);
          })
          .reduce(function (sum, b) {
            return sum + (Number(b.qty) || 0);
          }, 0);
        tier.quota = Math.max(0, tier.baseQuota - used);
      });
    });
  }

  function formatRupiah(angka) {
    return "Rp " + Number(angka).toLocaleString("id-ID");
  }

  function getMinPrice(ev) {
    if (!ev.tiers || ev.tiers.length === 0) return 0;
    return Math.min.apply(null, ev.tiers.map(function (t) { return t.price; }));
  }

  function getMaxPrice(ev) {
    if (!ev.tiers || ev.tiers.length === 0) return 0;
    return Math.max.apply(null, ev.tiers.map(function (t) { return t.price; }));
  }

  function getTotalQuota(ev) {
    if (!ev.tiers || ev.tiers.length === 0) return 0;
    return ev.tiers.reduce(function (sum, t) { return sum + t.quota; }, 0);
  }

  window.PORTAL_HELPERS = {
    STORAGE_KEY: STORAGE_KEY,
    syncEventQuotas: syncEventQuotas,
    formatRupiah: formatRupiah,
    getMinPrice: getMinPrice,
    getMaxPrice: getMaxPrice,
    getTotalQuota: getTotalQuota
  };

  syncEventQuotas();
})();
