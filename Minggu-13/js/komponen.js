// js/komponen.js — komponen UI kartu produk Batik-Ku (pengayaan Bagian 10)
import { formatRupiah, el } from "./utils.js";

/** Membangun elemen kartu produk lengkap dengan interaksi klik dan hover. */
export function kartuProduk(produk, onPilih) {
  const { nama, kategori, harga, gambar: srcGambar } = produk;
  const kartu = el("article", "kartu");

  const gambar = el("img", "kartu__gambar");
  gambar.src = srcGambar;
  gambar.alt = `Foto produk ${nama}`;
  gambar.width = 320;
  gambar.height = 200;

  gambar.addEventListener("click", () => {
    document
      .querySelectorAll(".kartu--aktif")
      .forEach((lain) => lain.classList.remove("kartu--aktif"));
    kartu.classList.add("kartu--aktif");
    if (typeof onPilih === "function") onPilih(produk);
  });

  kartu.addEventListener("mouseenter", () => kartu.classList.add("kartu--sorot"));
  kartu.addEventListener("mouseleave", () => kartu.classList.remove("kartu--sorot"));

  kartu.append(
    gambar,
    el("h3", "kartu__judul", nama),
    el("p", "kartu__kategori", kategori),
    el("p", "kartu__harga", formatRupiah(harga))
  );

  return kartu;
}
