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

  const namaTombol = { kelas: "Tanya kelas ini", promo: "Pesan sekarang", buku: "Pesan buku ini", rekaman: "Tanya rekaman ini", grup: "Tanya grup ini" };
  const namaTautan = { kelas: "Daftar kelas", promo: "Lihat promo", buku: "Lihat buku", rekaman: "Buka rekaman", grup: "Gabung grup" };

  const tombolTanya = (teks, item, jenis) => {
    const tombol = buat("a", teks, "tombol");
    const aman = /^https:\/\//.test(item.tautan || "");
    pasangTautan(tombol, aman ? item.tautan : kontak(`Assalamu'alaikum, saya tertarik dengan ${jenis} "${item.judul}".`));
    return tombol;
  };

  // Kotak kelas dan grup: keterangan muncul saat kursor di atas kotak, atau saat diketuk
  const buatKotak = (jenis, item) => {
    const kotak = buat("article", "", "kotak");
    const img = buat("img");
    img.src = item.gambar || "kelas-umum.jpg";
    img.alt = "";
    const isi = buat("div");
    const h3 = buat("h3");
    const buka = buat("button", item.judul);
    buka.type = "button";
    buka.setAttribute("aria-expanded", "false");
    h3.append(buka);
    const ket = buat("div", "", "ket");
    if (item.keterangan) ket.append(buat("p", item.keterangan, item.segera ? "segera" : ""));
    if (!item.segera) ket.append(tombolTanya((item.tautan ? namaTautan : namaTombol)[jenis], item, jenis));
    isi.append(h3, ket);
    kotak.append(img, isi);
    buka.addEventListener("click", () => {
      const terbuka = !kotak.classList.contains("buka");
      for (const lain of kotak.parentElement.children) {
        const ini = lain === kotak && terbuka;
        lain.classList.toggle("buka", ini);
        lain.querySelector("button").setAttribute("aria-expanded", ini);
      }
    });
    return kotak;
  };

  const rupiah = angka => "Rp" + Number(angka).toLocaleString("id-ID");
  // Promo berlaku sampai akhir hari di tanggal "sampai"
  const berlaku = item => !item.sampai || new Date(`${item.sampai}T23:59:59+07:00`) >= new Date();

  const buatKartu = (jenis, item) => {
    const gambar = item.gambar;
    const kartu = buat("article", "", "kartu");
    if (gambar) {
      const img = buat("img");
      img.src = gambar;
      img.alt = jenis === "buku" ? `Sampul buku ${item.judul}` : jenis === "promo" ? item.judul : "";
      img.loading = "lazy";
      kartu.append(img);
    }
    const isi = buat("div");
    isi.append(buat("h3", item.judul));
    if (item.keterangan) isi.append(buat("p", item.keterangan));
    if (item.hargaPromo) {
      const harga = buat("p", "", "harga");
      harga.append(buat("b", rupiah(item.hargaPromo)));
      if (item.hargaNormal) harga.append(" ", buat("s", rupiah(item.hargaNormal)));
      isi.append(harga);
    } else if (item.harga) isi.append(buat("p", item.harga, "harga"));
    if (item.sampai) {
      const tanggal = new Date(`${item.sampai}T12:00:00+07:00`).toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" });
      isi.append(buat("p", `Sampai ${tanggal}`));
    }
    isi.append(tombolTanya((item.tautan ? namaTautan : namaTombol)[jenis], item, jenis));
    kartu.append(isi);
    return kartu;
  };

  for (const wadah of document.querySelectorAll("[data-daftar]")) {
    const jenis = wadah.dataset.daftar;
    const daftar = (ISI[jenis] || []).filter(berlaku);
    if (daftar.length) wadah.replaceChildren(...daftar.map(item => ["kelas", "grup"].includes(jenis) ? buatKotak(jenis, item) : buatKartu(jenis, item)));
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
