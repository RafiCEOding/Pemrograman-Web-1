// js/app.js — titik masuk (entry point) aplikasi
import { muatGaleri, aturFilterKategori } from "./galeri.js";

const tombolMuat = document.querySelector("#btn-muat");
const tombolKosong = document.querySelector("#btn-kosong");
const tombolError = document.querySelector("#btn-error");
const tombolFilter = document.querySelectorAll(".filter-btn");

function perbaruiTombolFilter(kategoriAktif) {
  tombolFilter.forEach((btn) => {
    btn.setAttribute("aria-pressed", String(btn.dataset.kategori === kategoriAktif));
  });
}

tombolMuat.addEventListener("click", () => {
  perbaruiTombolFilter("semua");
  aturFilterKategori("semua");
  muatGaleri();
});

tombolKosong.addEventListener("click", () => muatGaleri("data/produk-kosong.json"));
tombolError.addEventListener("click", () => muatGaleri("data/tidak-ada.json"));

tombolFilter.forEach((btn) => {
  btn.addEventListener("click", () => {
    const kategori = btn.dataset.kategori ?? "semua";
    perbaruiTombolFilter(kategori);
    aturFilterKategori(kategori);
  });
});

// Muat data saat halaman pertama kali dibuka
muatGaleri();
