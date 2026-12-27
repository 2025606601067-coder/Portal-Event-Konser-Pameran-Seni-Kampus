# Portal Event Konser & Pameran Seni Kampus

Situs informasi konser musik, pameran seni rupa, dan pementasan teater mahasiswa menggunakan HTML, satu file CSS gabungan (`css/style.css`), serta JavaScript murni tanpa komentar kode dan tanpa inline CSS.

## Struktur Proyek

- `index.html` + `js/index.js` — Beranda, hero berlatar foto, ringkasan angka aktif, dan 3 kartu acara pilihan & sorotan utama.
- `event.html` + `js/event.js` — Banner **Sorotan Utama**, filter pencarian/kategori/kuota, dan grid 3 kolom lengkap dengan foto/banner, ringkasan, penyelenggara, harga mulai, dan status kuota.
- `detail.html` + `js/detail.js` — Detail dinamis per acara (`?id=...`) dengan pemilih cepat 6 acara, foto/banner, metadata lengkap, deskripsi penuh, susunan rundown interaktif, daftar penampil, kategori tiket, dan 3 acara lainnya.
- `tiket.html` + `js/tiket.js` — Simulasi pemesanan tiket terhubung ke acara & paket (`?id=...&tier=...`), hitung harga otomatis, e-ticket simulasi, riwayat `localStorage`, dan pengurangan kuota otomatis.
- `tentang.html` + `js/tentang.js` — Profil tim dan pembagian tugas kelompok.
- `js/data.js` — Sumber data terpusat untuk 6 acara beserta helper format Rupiah, kuota, dan media.
- `css/style.css` — CSS gabungan responsif termasuk menu hamburger mobile (`<= 768px`).

## Perubahan pada v9

- Menghubungkan `index.html`, `event.html`, `detail.html`, dan `tiket.html` langsung ke `js/data.js` agar seluruh data, harga, rundown, penampil, dan sisa kuota sinkron.
- Menambahkan **Banner Sorotan Utama**, thumbnail/banner kategori, ringkasan, penyelenggara, dan harga mulai pada `event.html`.
- Memperbaiki warna lencana kuota terbatas (`status-sisa` oranye vs `status-aman` hijau).
- Mengembangkan `detail.html` menjadi halaman detail penuh per acara lengkap dengan navigasi antar-acara, metadata, deskripsi, rundown, penampil, paket tiket, dan rekomendasi acara lainnya.
- Menempatkan foto `event-gema-akustik.jpg` di `assets/images/event-gema-akustik.jpg` (memperbaiki nama file sebelumnya `event gema akustik..jpg` dan menghapus duplikat di folder `js/`).
- Membersihkan seluruh komentar HTML (`<!-- -->`) dan inline style (`li.style.cursor`) yang masih tersisa.
- Tidak ada gambar baru yang dibuat; 4 acara yang belum memiliki foto `.jpg` menampilkan banner warna hangat kategori tanpa error 404.
