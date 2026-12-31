// ISI SITUS: ubah kelas, buku, grup, dan nomor WhatsApp di file ini saja.
// Selama daftar masih kosong, situs menampilkan "sedang disiapkan".
//
// Contoh satu kelas, buku, atau grup. Hanya "judul" yang wajib, baris lain boleh dihapus:
//   {
//     judul: "Nama kelas",
//     kategori: "Tajwid",                (kelas saja; tombol saring muncul bila ada 2 kategori atau lebih)
//     keterangan: "Penjelasan singkat",
//     cocok: "Untuk siapa",
//     jadwal: "Senin, 20.00",
//     pengajar: "Nama pengajar",
//     harga: "Rp...",
//     gambar: "nama-file.jpg",           (taruh filenya di folder situs; kelas tanpa gambar memakai gambar kategorinya)
//     tautan: "https://..."              (bila dihapus, tombol membuka WhatsApp atau Instagram)
//   },

const ISI = {
  // Awali dengan 62, tanpa tanda + dan spasi. Biarkan kosong bila tidak dipakai.
  whatsapp: "",
  instagram: "galerihusluq",

  kelas: [],
  buku: [],
  grup: [],
};
