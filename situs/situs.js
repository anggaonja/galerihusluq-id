// Menampilkan isi dari isi-situs.js ke halaman.
{
  const instagram = `https://www.instagram.com/${encodeURIComponent(ISI.instagram)}/`;
  const kontak = pesan => ISI.whatsapp
    ? `https://wa.me/${ISI.whatsapp.replace(/\D/g, "")}?text=${encodeURIComponent(pesan)}`
    : instagram;

  const pasangTautan = (a, url) => {
    a.href = url;
    a.target = "_blank";
    a.rel = "noopener";
  };

  const buat = (tag, teks, kelas) => {
    const el = document.createElement(tag);
    if (teks) el.textContent = teks;
    if (kelas) el.className = kelas;
    return el;
  };

  const namaTombol = { kelas: "Daftar kelas ini", buku: "Pesan buku ini", grup: "Gabung grup" };
  const rincian = [["cocok", "Cocok untuk"], ["jadwal", "Jadwal"], ["pengajar", "Pengajar"], ["harga", "Harga"]];

  // Kelas tanpa gambar memakai gambar sesuai kategorinya
  const gambarKelas = kategori =>
    /tajwid|tahsin/i.test(kategori) ? "kelas-tajwid.jpg"
    : /qur|tahfi|tafsir/i.test(kategori) ? "kelas-quran.jpg"
    : /akhlak|adab/i.test(kategori) ? "kelas-akhlak.jpg"
    : "kelas-umum.jpg";

  const buatKartu = (jenis, item) => {
    const gambar = item.gambar || (jenis === "kelas" ? gambarKelas(item.kategori || "") : "");
    const kartu = buat("article", "", "kartu");
    if (gambar) {
      const img = buat("img");
      img.src = gambar;
      img.alt = jenis === "buku" ? `Sampul buku ${item.judul}` : "";
      img.loading = "lazy";
      kartu.append(img);
    }
    const isi = buat("div");
    isi.append(buat("h3", item.judul));
    if (item.keterangan) isi.append(buat("p", item.keterangan));
    const dl = buat("dl");
    for (const [kunci, label] of rincian) {
      if (!item[kunci]) continue;
      const baris = buat("div");
      baris.append(buat("dt", label), buat("dd", item[kunci]));
      dl.append(baris);
    }
    if (dl.children.length) isi.append(dl);
    const tombol = buat("a", namaTombol[jenis], "tombol");
    const aman = /^https:\/\//.test(item.tautan || "");
    pasangTautan(tombol, aman ? item.tautan : kontak(`Assalamu'alaikum, saya tertarik dengan ${jenis} "${item.judul}".`));
    isi.append(tombol);
    kartu.append(isi);
    return kartu;
  };

  for (const wadah of document.querySelectorAll("[data-daftar]")) {
    const jenis = wadah.dataset.daftar;
    const daftar = ISI[jenis] || [];
    if (daftar.length) wadah.replaceChildren(...daftar.map(item => buatKartu(jenis, item)));
  }

  const kategori = [...new Set(ISI.kelas.map(k => k.kategori).filter(Boolean))];
  if (kategori.length > 1) {
    const saring = document.getElementById("saring");
    const wadah = document.querySelector("[data-daftar=kelas]");
    const pilih = nama => {
      wadah.replaceChildren(...ISI.kelas.filter(k => nama === "Semua" || k.kategori === nama).map(k => buatKartu("kelas", k)));
      for (const b of saring.children) b.setAttribute("aria-pressed", b.textContent === nama);
    };
    saring.replaceChildren(...["Semua", ...kategori].map(nama => {
      const b = buat("button", nama);
      b.type = "button";
      b.addEventListener("click", () => pilih(nama));
      return b;
    }));
    saring.hidden = false;
    pilih("Semua");
  }

  for (const a of document.querySelectorAll("[data-tanya]")) pasangTautan(a, kontak(a.dataset.tanya));

  if (ISI.whatsapp) {
    for (const a of document.querySelectorAll("[data-kanal]")) a.textContent = "Tanya lewat WhatsApp";
    const wa = buat("a", "WhatsApp");
    pasangTautan(wa, kontak("Assalamu'alaikum, saya ingin bertanya."));
    document.querySelector("#kontak h3").after(wa);
  }

  // Tutup menu HP setelah memilih atau menekan di luar menu
  const menu = document.querySelector(".menu");
  document.addEventListener("click", e => {
    if (menu.open && (!menu.contains(e.target) || e.target.closest(".menu a"))) menu.open = false;
  });
}
