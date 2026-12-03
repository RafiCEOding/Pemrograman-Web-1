# Praktikum Minggu 13 — Batik-Ku (ES6, Modular JavaScript & Fetch API)

Implementasi tugas **Pemrograman Web I (INF2511 · Sub-CPMK06.1.2)** menggunakan tema, profil usaha, banner, dan 6 produk UMKM **Batik-Ku** dari `Week-1` yang dipadukan dengan ES6, ES Modules (`type="module"`), Fetch API, empat state antarmuka aksesibel (`loading`, `empty`, `success`, `error`), serta pengayaan (`komponen.js` dan tombol **Coba lagi** pada state `error`).

---

## Cara Menjalankan

ES Modules (`type="module"`) dan `fetch()` **tidak berjalan** pada protokol `file://` karena pembatasan CORS/MIME browser. Jalankan server HTTP lokal dari dalam folder `Minggu-13`:

```powershell
cd Minggu-13
python -m http.server 8013
```

Lalu buka `http://localhost:8013` di browser dan pantau tab **Console** serta **Network** pada DevTools.

---

## Struktur Proyek

```text
Minggu-13/
├── index.html
├── README.md
├── css/
│   └── style.css
├── js/
│   ├── utils.js        # Utilitas formatRupiah(), formatPesan(), el()
│   ├── api.js          # Pembungkus fetch ambilJSON() + cek respons.ok & content-type
│   ├── komponen.js     # Pengayaan: komponen kartuProduk() + hover classList & klik
│   ├── galeri.js       # Pengelola 4 state (loading, empty, success, error) & tombol Coba lagi
│   ├── form.js         # Validasi & submit form kontak Batik-Ku
│   ├── newsletter.js   # Interaksi checkbox buletin
│   └── app.js          # Entry point: pasang event tombol & panggil muatGaleri()
├── data/
│   ├── produk.json     # 6 produk unggulan Batik-Ku dari Week-1
│   └── produk-kosong.json
└── img/
    ├── banner_batik.jpg
    ├── kemeja-blus.svg
    ├── outerwear-kardigan.svg
    ├── vest-rok.svg
    ├── tas-batik.svg
    ├── pouch-dompet.svg
    └── selendang-pashmina.svg
```

---

## Fitur ES6 yang Diterapkan

| No | Fitur ES6 | Lokasi Berkas & Baris | Kegunaan |
|----|-----------|----------------------|----------|
| 1 | `let` / `const` | `js/utils.js` (baris 15), `js/galeri.js` (baris 6–18) | Deklarasi referensi DOM, konstanta status, serta state `let daftarProduk` & `kategoriAktif` |
| 2 | *Arrow function* | `js/form.js` (baris 8–11, 20, 31–32), `js/komponen.js` (baris 15–24), `js/galeri.js` (baris 48, 56) | Callback ringkas untuk aturan validasi, filter kategori, event listener, dan iterasi array |
| 3 | *Template literal* | `js/utils.js` (baris 10), `js/api.js` (baris 9), `js/galeri.js` (baris 35, 52, 60, 84) | Menyusun pesan dinamis, pesan error HTTP, dan teks status jumlah produk |
| 4 | *Destructuring* | `js/utils.js` (baris 9), `js/komponen.js` (baris 6), `js/galeri.js` (baris 34, 48), `js/form.js` (baris 31) | Mengekstrak properti objek `{ nama, kategori, harga, gambar: srcGambar }` dan pasangan `[kunci, cek]` |
| 5 | *Spread* & *Default parameter* | `js/api.js` (baris 4–5), `js/galeri.js` (baris 57, 64, 72), `js/utils.js` (baris 14) | Menggabungkan opsi `fetch`, menyebar node kartu ke `replaceChildren()`, dan nilai bawaan parameter |
| 6 | ES Modules (`export`/`import`) | Seluruh `js/*.js` & `index.html` (`type="module"`) | Memecah aplikasi per tanggung jawab tunggal tanpa variabel global |
| 7 | `async` / `await` | `js/api.js` (baris 4–18), `js/galeri.js` (baris 72–91) | Alur asinkron Fetch API yang rapi dengan `try / catch / finally` |

---

## Ringkasan Refleksi (Bagian 10 Modul)

1. **Kapan `const` tetap dapat diubah isinya?**
   Pada tipe data objek atau array (misalnya `const data = []`), `const` hanya mengunci *binding* referensi variabel agar tidak bisa di-reassign ke objek lain, tetapi properti atau elemen di dalamnya tetap dapat dimutasi.
2. **Data inline di JS vs `fetch` JSON:**
   - *Inline di JS:* Kelebihan = langsung tersedia tanpa request jaringan tambahan; Risiko = data terikat erat dengan kode.
   - *`fetch` JSON:* Kelebihan = pemisahan data dan logika, mudah diganti ke API backend nyata; Risiko = bergantung pada jaringan/server dan memerlukan penanganan state asinkron (`loading`, `error`).
3. **Mengapa `fetch` tidak melempar error untuk status 404?**
   `fetch()` hanya me-reject *Promise* jika terjadi kegagalan jaringan. Respons HTTP `404` atau `500` tetap dianggap berhasil mendapat respons server, sehingga harus diperiksa manual lewat `if (!respons.ok) throw new Error(...)` di `js/api.js` (baris 8–10).

---

## Lembar Observasi Praktikum (Hasil Uji Headless Chrome)

| No | Langkah / State | Input atau Aksi | Output Aktual | Sesuai? | Catatan |
|----|-----------------|-----------------|---------------|---------|---------|
| 1 | 1.6 Refaktor | Kirim form kosong | `Nama minimal 3 karakter. Pilih salah satu kategori. Pesan minimal 10 karakter. Centang persetujuan sebelum mengirim.` (`data-state="error"`) | Ya | Validasi 4 aturan berjalan |
| 2 | 1.6 Refaktor | Kirim form valid (`Sari`, `Fashion & Pakaian`) | `Halo, saya Sari ingin menyampaikan pesan mengenai Fashion & Pakaian: Apakah kemeja batik ukuran M tersedia?` (`data-state="success"`) | Ya | Form ter-reset otomatis |
| 3 | 1.6 Refaktor | Centang lalu batal buletin | `Terima kasih telah berlangganan buletin.` (`success`) → `Langganan buletin dibatalkan.` (`empty`) | Ya | Kedua kondisi diuji |
| 4 | 2.5 `success` | Muat awal & klik **Muat ulang** | `6 produk berhasil dimuat.` dengan 6 kartu produk Batik-Ku (`data-state="success"`) | Ya | Juga diuji filter: masing-masing 3 kartu |
| 5 | 2.5 `empty` | Klik **Uji data kosong** | `Belum ada produk untuk ditampilkan.` dengan 0 kartu (`data-state="empty"`) | Ya | Mengambil `produk-kosong.json` |
| 6 | 2.5 `error` | Klik **Uji error 404** → klik **Coba lagi** | `Gagal memuat data: HTTP 404 Not Found. Periksa koneksi lalu coba lagi.` + `#btn-coba-lagi`; setelah klik **Coba lagi** kembali `6 produk berhasil dimuat.` | Ya | Recovery error state berfungsi |
| 7 | 2.6 a11y | `Tab` + `Enter` pada tombol & atribut `aria` | Fokus pindah ke `#btn-kosong`, `Enter` memicu `Belum ada produk untuk ditampilkan.`; `role="status"`, `aria-live="polite"`, `aria-busy="false"` | Ya | Interaksi klik gambar (`Produk dipilih: Tas Batik`) & hover `.kartu--sorot` juga lolos |
| 8 | Console | Seluruh pengujian | 0 error runtime / uncaught exception di Console; satu-satunya HTTP 404 adalah request uji `data/tidak-ada.json` | Ya | Tanpa `alert()` |
