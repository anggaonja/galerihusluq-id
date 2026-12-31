// ISI SITUS: ubah kelas, grup, promo, buku, rekaman, dan nomor WhatsApp di file ini saja.
// Selama daftar promo, buku, atau rekaman kosong, situs menampilkan "sedang disiapkan".
//
// Contoh satu promo. Hanya "judul" yang wajib, baris lain boleh dihapus:
//   {
//     judul: "Nama barang",
//     keterangan: "Penjelasan singkat",
//     hargaNormal: 100000,               (angka saja, tanpa Rp dan titik; tampil dicoret)
//     hargaPromo: 80000,
//     sampai: "2027-01-31",              (tahun-bulan-tanggal; lewat tanggal ini promonya hilang sendiri)
//     gambar: "nama-file.jpg",           (taruh filenya di folder situs)
//     tautan: "https://..."              (bila dihapus, tombol membuka WhatsApp)
//   },
//
// Buku dan rekaman: judul, keterangan, harga, gambar, tautan.
// Kelas dan grup: judul, keterangan (muncul saat kotak disentuh), gambar, tautan, dan segera: true bila belum dibuka.

const ISI = {
  // Awali dengan 62, tanpa tanda + dan spasi.
  whatsapp: "6285322770835",
  instagram: "galerihusluq",

  kelas: [
    { judul: "Tadabbur", keterangan: "Tadabbur Bareng Muslimah (Tadabbur Husluq)", gambar: "kelas-akhlak.jpg" },
    { judul: "Terjemah", keterangan: "AKAN DATANG", gambar: "kelas-tajwid.jpg", segera: true },
    { judul: "Tahfiz", keterangan: "AKAN DATANG", gambar: "kelas-quran.jpg", segera: true },
  ],

  grup: [
    { judul: "Kajian Umum Muslimah", keterangan: "Kajian bersama yang terbuka untuk semua muslimah.", gambar: "grup-kajian.jpg" },
    { judul: "30 Hari Baca Terjemah Bersama", keterangan: "Membaca terjemah Al-Quran bareng, selama 30 hari.", gambar: "grup-terjemah.jpg" },
    { judul: "30 Hari Belajar Mengamalkan Al-Quran", keterangan: "Belajar membawa isi Al-Quran ke keseharian, selama 30 hari.", gambar: "grup-amal.jpg" },
  ],

  promo: [],
  buku: [],
  rekaman: [],
};
