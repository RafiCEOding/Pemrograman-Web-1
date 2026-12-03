// js/galeri.js — render galeri + filter kategori + empat state antarmuka
import { ambilJSON } from "./api.js";
import { el } from "./utils.js";
import { kartuProduk } from "./komponen.js";

const grid = document.querySelector("#grid-produk");
const statusBox = document.querySelector("#status-galeri");
const namaTerpilih = document.querySelector("#nama-terpilih");

const KELAS_STATUS = {
  loading: "status status--loading",
  empty: "status status--empty",
  success: "status status--success",
  error: "status status--error",
};

let daftarProduk = [];
let kategoriAktif = "semua";

function aturStatus(pesan, state, onCobaLagi) {
  statusBox.className = KELAS_STATUS[state] ?? "status";
  statusBox.textContent = pesan;
  statusBox.dataset.state = state;

  if (state === "error" && typeof onCobaLagi === "function") {
    const tombolCobaLagi = el("button", "btn-retry", "Coba lagi");
    tombolCobaLagi.type = "button";
    tombolCobaLagi.id = "btn-coba-lagi";
    tombolCobaLagi.addEventListener("click", onCobaLagi);
    statusBox.append(" ", tombolCobaLagi);
  }
}

function tampilkanProdukTerpilih({ nama }) {
  namaTerpilih.textContent = `Produk dipilih: ${nama}`;
}

function renderGaleri() {
  if (daftarProduk.length === 0) {
    grid.replaceChildren();
    aturStatus("Belum ada produk untuk ditampilkan.", "empty");
    return;
  }

  const hasil =
    kategoriAktif === "semua"
      ? daftarProduk
      : daftarProduk.filter(({ kategori }) => kategori === kategoriAktif);

  if (hasil.length === 0) {
    grid.replaceChildren();
    aturStatus(`Belum ada produk untuk kategori ${kategoriAktif}.`, "empty");
    return;
  }

  const daftarKartu = hasil.map((item) => kartuProduk(item, tampilkanProdukTerpilih));
  grid.replaceChildren(...daftarKartu);

  const infoKategori = kategoriAktif === "semua" ? "" : ` (${kategoriAktif})`;
  aturStatus(`${hasil.length} produk berhasil dimuat${infoKategori}.`, "success");
}

/** Mengubah filter kategori aktif dan merender ulang kartu yang cocok. */
export function aturFilterKategori(kategori = "semua") {
  kategoriAktif = kategori;
  if (statusBox.dataset.state === "success" || statusBox.dataset.state === "empty") {
    renderGaleri();
  }
}

/** Memuat data JSON produk dan memperbarui keempat state antarmuka galeri. */
export async function muatGaleri(url = "data/produk.json") {
  aturStatus("Memuat produk…", "loading");
  statusBox.setAttribute("aria-busy", "true");
  grid.replaceChildren();

  try {
    const data = await ambilJSON(url);
    daftarProduk = Array.isArray(data) ? data : [];
    renderGaleri();
  } catch (galat) {
    daftarProduk = [];
    aturStatus(
      `Gagal memuat data: ${galat.message}. Periksa koneksi lalu coba lagi.`,
      "error",
      () => muatGaleri()
    );
  } finally {
    statusBox.setAttribute("aria-busy", "false");
  }
}
