# ☕ KopiKu. — Aplikasi Pemesanan Kedai Kopi & Pastri
> **Tugas Ujian Tengah Semester (UTS) — React Fundamental 2026**  
> **Nama Pengembang:** Ines Karlina  
> **Repository GitHub:** [https://github.com/ineskarlina15/uts-inesKarlina](https://github.com/ineskarlina15/uts-inesKarlina)

---

## 📌 Deskripsi Proyek
**KopiKu** adalah aplikasi web pemesanan kedai kopi modern bernuansa *artisan cafe* yang dibangun menggunakan **React 19**, **Tailwind CSS v4**, dan **Lucide Icons**. Aplikasi ini dirancang untuk memberikan pengalaman memesan kopi dan kudapan hangat secara cepat, interaktif, dan responsif baik di desktop maupun perangkat mobile.

Aplikasi ini memenuhi 100% kriteria UTS React Fundamental dengan fitur manajemen state modern, *custom hooks*, persistensi data ke `localStorage`, dan sistem feedback pengguna tanpa pop-up bawaan browser (*zero alert/confirm/prompt*).

---

## ✨ Fitur-Fitur Utama

### 1. 🔍 Pencarian & Filter Kategori Cepat
- **Pencarian Real-Time:** Mencari menu berdasarkan nama, kategori, atau deskripsi secara instan.
- **Filter Kategori Dinamis:** Filter menu berdasarkan *Semua*, *Kopi*, *Non-Kopi*, *Makanan*, *Snack*, dan tab khusus *Favorit*.
- **Multi-Sorting:** Pengurutan berdasarkan Harga (Termurah/Termahal), Rating Bintang, Abjad A-Z / Z-A, serta Favorit Terbaru/Terlama.

### 2. 🛒 Keranjang Pesanan & Kalkulasi Otomatis
- Tambah, kurangi kuantitas, atau hapus pesanan dari keranjang (*Cart Drawer*).
- Validasi stok otomatis (kuantitas tidak dapat melebihi ketersediaan stok).
- **Voucher Promo Diskon:** Mendukung kode kupon `UTS25` (Diskon 25%), `KOPI15` (Diskon 15%), dan `HEMAT10` (Diskon 10%).
- Kalkulasi akurat: **Subtotal**, **Diskon Promo**, **Pajak Restoran 10%**, dan **Grand Total**.

### 3. 🍽️ Layanan Dine-In / Takeaway & Catatan Pesanan
- Opsi layanan fleksibel: **Dine In** (dengan input nomor meja) atau **Takeaway** (kemasan khusus bawa pulang).
- Kolom catatan khusus barista/dapur (misal: *less sugar, es dipisah*).

### 4. 🖨️ Struk Pembayaran & Fitur Cetak Struk (Print Receipt)
- Penerbitan struk transaksi resmi otomatis setelah checkout sukses.
- **Tombol Cetak Struk:** Mendukung pencetakan fisik langsung (`window.print()`) dengan format struk kasir thermal kasir profesional melalui `@media print`.

### 5. ❤️ Menu Favorit & Ulasan Pelanggan
- **Suka / Favorit:** Tandai menu favorit dengan ikon hati (*Heart*), tersimpan permanen di `localStorage`.
- **Detail Menu Pop-up:** Melihat resolusi foto besar, deskripsi racikan, rating, dan sisa stok porsi.
- **Ulasan & Rating Bintang:** Form kirim komentar dengan validasi minimal 5 karakter dan rating bintang 1–5.

### 6. 📦 Manajemen Stok & Riwayat Transaksi
- Stok menu otomatis berkurang secara *real-time* setelah pembayaran selesai.
- Tombol otomatis *disabled* ketika stok menu habis.
- **Pusat Riwayat (*History Modal*):** Melihat daftar seluruh riwayat transaksi terdahulu beserta rincian struknya.
- **Reset Stok Aman:** Fitur reset data stok awal dan riwayat dengan dialog konfirmasi kustom.

### 7. 🎨 Palet Warna Tema Estetik
Menggunakan palet warna modern yang hangat dan elegan:
- **Baby Blue Denim (`#C0D6ED`)** — Bar caption menu slideshow & aksen ikon
- **Expresso Plum (`#40222E`)** — Teks utama & latar footer mewah
- **Cherry Corduroy (`#8C2F4F`)** — Tombol CTA, badge aktif, dan aksen harga
- **Warm Butter (`#FEFAE0`)** — Latar kartu sambutan, bar pencarian, & badge

---

## 🛠️ Teknologi yang Digunakan
- **Framework:** React 19 (Functional Components & Hooks)
- **Bundler:** Vite 8
- **Styling:** Tailwind CSS v4
- **Animation:** Motion (`motion/react`)
- **Icons:** Lucide React
- **Storage:** LocalStorage API (Data Menu, Komentar, Favorit, Riwayat Transaksi)
- **Typography:** Playfair Display & Plus Jakarta Sans

---

## 🚀 Panduan Menjalankan Proyek Secara Lokal

1. **Clone Repository:**
   ```bash
   git clone https://github.com/ineskarlina15/uts-inesKarlina.git
   cd uts-inesKarlina
   ```

2. **Install Dependencies:**
   ```bash
   pnpm install
   # atau jika menggunakan npm: npm install
   ```

3. **Jalankan Server Development:**
   ```bash
   pnpm run dev
   # atau: npm run dev
   ```

4. Buka di browser Anda pada alamat: `http://localhost:5173`

---

## 👤 Identitas Pengembang
- **Nama:** Ines Karlina
- **Mata Kuliah:** Pelatihan React Fundamental 2026
- **Tugas:** Ujian Tengah Semester (UTS)
- **Status:** Selesai & Terverifikasi 100%

© 2026 KopiKu Cafe — Ines Karlina. All rights reserved.
