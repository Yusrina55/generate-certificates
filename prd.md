# PRD: Certify, Generator Sertifikat Massal

| | |
|---|---|
| Status | v1.0 (diselaraskan setelah grill-me arsitektur & desain) |
| Tanggal | 18 November 2026 |
| Owner | Rina |
| Nama produk | Certify |
| Dokumen pendamping | `design.md` (panduan visual, layout, dan komponen) |

---

## 1. Ringkasan

**Masalah.** Panitia acara, guru, dan admin HR yang perlu membuat puluhan sampai ratusan sertifikat biasanya mengetik nama satu per satu di Canva, PowerPoint, atau Photoshop. Alternatif massalnya punya hambatan: fitur Bulk Create Canva berbayar, Certifier dan add-on Google butuh akun, dan jalur Google Slides + Autocrat butuh belajar dulu.

**Solusi.** Satu halaman web: unggah desain sertifikat, masukkan daftar nama (ketik atau Excel), atur posisi dan gaya teks dengan preview langsung, lalu unduh satu ZIP berisi satu file per nama.

**Tujuan produk (90 hari setelah rilis)**

| Tujuan | Ukuran |
|---|---|
| Orang benar-benar memakainya | 200 ZIP berhasil diunduh secara kumulatif |
| Mudah dipakai pengguna baru | Median waktu dari buka halaman sampai ZIP terunduh kurang dari 5 menit |
| Andal | Tingkat gagal ekspor kurang dari 3% |
| Dipercaya | Pengguna tahu datanya tidak diunggah (diukur lewat 5 sesi uji coba) |

**Tujuan personal.** Proyek portofolio software engineer: sudah online, punya pengguna nyata, dan punya keputusan teknis yang bisa dijelaskan di wawancara (rendering canvas dan PDF yang konsisten, pemrosesan massal di browser, penanganan data kotor).

**Bukan tujuan MVP.** Akun pengguna, penyimpanan cloud, pengiriman email, verifikasi QR, dan mode undangan multi-halaman. Sebagian masuk P1 dan P2 (bagian 4).

### 1.1 Jalur singkat dari nol sampai live

Detail ada di bagian 14. Urutannya:

```
Fase 0  Persiapan dan validasi         minggu 1        Rp0
Fase 1  Fondasi + deploy pertama       minggu 2        Rp0   <- situs sudah online sejak awal
Fase 2  Desain, preview, teks          minggu 3-4      Rp0
Fase 3  Penerima dan Excel             minggu 5-6      Rp0
Fase 4  Ekspor PDF/PNG/JPG + ZIP       minggu 7-8      Rp0
Fase 5  Penguatan, uji, aksesibilitas  minggu 9-10     Rp0
Fase 6  SEO, konten, analitik          minggu 10-11    Rp0   (mulai paralel sejak Fase 4)
Fase 7  Domain dan peluncuran          minggu 11-12    Rp25.000-55.000 per tahun (disarankan)
Fase 8  Operasi dan iterasi            setelah rilis   Rp0
```

Tiga prinsip jalur ini: **(1)** online sejak minggu 2, supaya proses deploy tidak menjadi kejutan di akhir; **(2)** bayar sesedikit mungkin: minimum Rp0, disarankan sekitar Rp25.000 per tahun untuk domain `.my.id` (bagian 15); **(3)** SEO dicicil sejak awal, bukan di akhir (bagian 16).

---

## 2. Prinsip produk

1. **Langsung pakai.** Tanpa login. Halaman pertama adalah alatnya, bukan halaman pemasaran.
2. **Privat sejak desain.** Semua pemrosesan terjadi di browser. File desain dan daftar nama tidak pernah diunggah ke server.
3. **Preview sama dengan hasil.** Yang terlihat di preview harus identik dengan file yang diunduh (posisi, ukuran, font, warna).
4. **Tahan data berantakan.** Excel dari dunia nyata penuh spasi ganda, sel kosong, dan nama kepanjangan. Produk menangani itu dan memberi tahu pengguna, bukan crash.
5. **Selesai dalam hitungan menit.** Setiap langkah punya nilai awal yang masuk akal (teks rata tengah, font serif, hitam) supaya hasil pertama sudah layak.

---

## 3. Pengguna dan skenario

**Persona A, panitia event kampus (Dimas, 21).** Webinar dengan 150 peserta. Desain sertifikat sudah jadi di Canva, daftar peserta dari Google Form diekspor ke Excel. Memakai laptop Windows. Ingin selesai sebelum rapat sore.

**Persona B, admin pelatihan (Bu Sari, 45).** 40 guru peserta pelatihan. Kurang mahir teknologi, takut salah klik, memakai HP dan laptop bergantian.

**Skenario utama**
1. Membuka situs, melihat alat langsung muncul.
2. Mengunggah desain sertifikat dengan area nama dikosongkan.
3. Mengunggah Excel, memilih kolom nama.
4. Menggeser posisi nama sampai pas di preview, memilih font dan warna.
5. Menambah teks nomor sertifikat.
6. Mengecek beberapa nama (termasuk yang terpanjang) di preview.
7. Memilih format, menekan unduh, mendapat ZIP berisi `sertifikat_nama`.

---

## 4. Ruang lingkup

### 4.1 MVP (P0)

| ID | Fitur |
|---|---|
| F1 | Halaman utama = alat, tanpa login, tombol "Coba dengan contoh" |
| F2 | Unggah desain sertifikat (PNG, JPG, WebP, PDF halaman 1) |
| F3 | Penerima: ketik manual atau unggah Excel/CSV dengan pilihan kolom nama |
| F4 | Pilih generate semua atau sebagian (centang, cari, rentang baris) |
| F5 | Teks nama: slider posisi X dan Y, ukuran, font (12 pilihan), warna, rata teks, kecilkan otomatis, sakelar Tebal (Bold), dan sakelar Title Case |
| F6 | Teks tambahan (maks 10) dengan kontrol serupa: teks tetap, kolom Excel, atau nomor urut (opsi urut hasil vs baris Excel) |
| F7 | Preview langsung yang ikut berubah saat ada pengaturan diubah |
| F8 | Ekspor PDF (bawaan), PNG, atau JPG dalam satu ZIP, nama file `sertifikat_nama` (format Title Case, toleran terhadap karakter tak didukung) |
| F9 | Panel "Periksa sebelum unduh" (nama terlalu panjang, karakter tidak didukung, duplikat, kosong) |
| F10 | Dasar kualitas: responsif, aksesibilitas, penanganan error, catatan privasi |

### 4.2 P1 (setelah MVP rilis dan ada masukan pengguna)

- Geser teks langsung di preview, geser dengan tombol panah, garis bantu dan snap ke tengah
- Simpan sesi otomatis di IndexedDB (pulihkan setelah refresh)
- Unggah font sendiri (TTF/OTF)
- Transformasi huruf tingkat lanjut (HURUF BESAR SEMUA, huruf kecil semua) dan teks beberapa baris
- Undo dan redo
- Pemrosesan di Web Worker, ZIP dipecah otomatis per bagian
- Mode gelap
- Simpan dan muat template pengaturan (file JSON)
- Pemilih halaman PDF (persiapan fitur undangan)

### 4.3 P2

- Satu PDF gabungan untuk cetak
- QR code verifikasi (butuh backend kecil)
- Link WhatsApp per nama
- Mode undangan multi-halaman
- PWA (offline penuh)

### 4.4 Di luar cakupan

Akun dan login, pengiriman email, aksara kanan-ke-kiri dan aksara kompleks (Arab, Devanagari), emoji di teks, penyuntingan elemen gambar (logo, tanda tangan; ini sudah ada di desain pengguna), format desain SVG/PPTX/DOCX.

---

## 5. Alur pengguna

```
Buka halaman
   |
   v
[Unggah desain] ---- gagal ----> pesan error + saran ekspor ulang
   |
   v
[Penerima] -- Manual: ketik nama
   |       -- Excel: unggah -> pilih sheet -> pilih kolom nama -> ringkasan data
   |
   v
[Semua / Sebagian] --- Sebagian: centang, cari, atau rentang "1-20, 25"
   |
   v
[Atur teks nama] <--> Preview langsung (pilih penerima, nama terpanjang)
   |
   v
[Tambah teks tambahan] (opsional, bisa lebih dari satu)
   |
   v
[Periksa sebelum unduh] -- peringatan tidak memblokir, kecuali tidak ada penerima
   |
   v
[Pilih format] -> [Unduh N sertifikat] -> dialog progres (bisa dibatalkan)
   |
   v
ZIP terunduh + ringkasan (berhasil, peringatan, gagal)
```

---

## 6. Kebutuhan fungsional

Kriteria "Diterima jika" dipakai sebagai daftar periksa saat pengujian.

### F1. Halaman utama = alat
- `/` langsung menampilkan judul satu baris, satu kalimat penjelasan, lalu alatnya. Tanpa modal, banner cookie, atau login.
- Tombol **Coba dengan contoh** memuat desain contoh dan lima nama contoh sehingga pengguna melihat hasil dalam hitungan detik.
- Konten pendukung SEO (cara pakai, tanya jawab, privasi) berada di bawah alat dan dirender di server.
- **Diterima jika:** alat terlihat dan bisa dipakai tanpa scroll di layar 1366x768; LCP kurang dari 2,5 detik di koneksi 4G.

### F2. Unggah desain
- Menerima PNG, JPG, WebP, dan PDF (halaman 1). Maksimal 20 MB. Drag and drop atau tombol pilih file.
- Setelah berhasil: preview tampil, ada nama file, dimensi, dan tombol **Ganti desain**.
- Validasi mengikuti kasus T1 sampai T12 di bagian 9.
- **Diterima jika:** semua format valid tampil di preview dalam kurang dari 2 detik untuk file di bawah 5 MB; format tidak valid menampilkan pesan yang menjelaskan langkah perbaikan.

### F3. Penerima
- Kontrol segmen: **Ketik manual** dan **Unggah Excel**.
- **Manual:** satu textarea, satu nama per baris, penghitung "N nama".
- **Excel:** menerima `.xlsx`, `.xls`, `.csv` (maks 5 MB). Pengguna memilih sheet (jika lebih dari satu), mencentang "Baris pertama adalah judul kolom", dan memilih **Kolom nama**. Kolom dipilih otomatis jika judulnya cocok dengan `nama`, `name`, atau `peserta`. Tabel pratinjau menampilkan 5 baris pertama.
- Ringkasan hasil baca: "142 nama terbaca, 3 baris kosong dilewati (baris 12, 40, 97)".
- **Diterima jika:** Excel dengan 1.000 baris terbaca dalam kurang dari 2 detik; baris kosong tidak pernah menjadi sertifikat kosong.

### F4. Semua atau sebagian
- Pilihan: **Semua (N)** atau **Pilih sebagian**.
- Mode sebagian menampilkan daftar bernomor sesuai urutan baris, kolom pencarian, input rentang (`1-20, 25, 30-35`), tombol **Pilih semua** dan **Kosongkan**, serta penghitung "12 dipilih".
- Daftar di-virtualisasi jika lebih dari 200 baris.
- Preview dan ekspor hanya memakai penerima terpilih.
- **Diterima jika:** nol terpilih menonaktifkan tombol unduh dengan penjelasan di dekatnya; rentang tidak valid ditandai dengan pesan jelas.

### F5. Teks nama
Kontrol: posisi X (0 sampai 100%), posisi Y (0 sampai 100%), ukuran, font (12 pilihan), warna, rata teks (kiri, tengah, kanan; bawaan tengah), lebar maksimum, sakelar **Kecilkan otomatis jika terlalu panjang** (bawaan aktif), sakelar **Tebal (Bold)** (memilih varian font Bold untuk Serif & Sans, dinonaktifkan untuk script), dan sakelar **Ubah ke Title Case** (berlaku untuk teks di sertifikat dan nama file).
- Setiap slider punya input angka di sampingnya untuk presisi dan dapat diubah dengan panah keyboard (langkah 0,1; Shift untuk langkah 1).
- Titik X mengikuti rata teks (rata tengah: X adalah titik tengah teks). Y adalah garis dasar (baseline) teks.
- **Diterima jika:** menggeser slider memperbarui preview dalam satu frame (di bawah 16 ms untuk gambar 3.000 px); posisi di preview sama dengan posisi di file hasil; sakelar tebal dan Title Case langsung terlihat di preview.

### F6. Teks tambahan
- Tombol **Tambah teks** (maks 10). Setiap teks tambahan memakai komponen yang sama dengan teks nama (posisi, ukuran, font, warna, rata teks, tebal).
- Sumber isi, dipilih per teks:
  - **Teks tetap**: sama untuk semua sertifikat (mis. nama acara, tanggal).
  - **Kolom Excel**: nilai dari kolom lain (hanya aktif jika penerima dari Excel).
  - **Nomor urut**: awalan, mulai dari, jumlah digit, akhiran. Ditambah opsi basis penomoran: **Ikuti urutan hasil terpilih** (agar nomor sertifikat urut tanpa bolong) atau **Ikuti nomor baris Excel**. Contoh: `001/PANITIA/XI/2026`. Contoh hasil ditampilkan langsung.
- Hapus teks tambahan memakai konfirmasi ringan (toast dengan **Urungkan**).
- **Diterima jika:** kolom yang hilang setelah mengganti file Excel ditandai merah dan tidak menyebabkan crash.

### F7. Preview langsung
- Satu kanvas yang menggambar desain dan semua teks. Berubah seketika saat ada pengaturan (posisi, font, warna, ukuran, isi) diubah.
- Navigasi penerima: tombol sebelumnya/berikutnya dan pilihan dari daftar. Tombol **Nama terpanjang** langsung menampilkan kasus terburuk.
- Teks yang sedang diedit diberi garis tepi oranye di preview.
- **Diterima jika:** preview tidak pernah menampilkan font cadangan tanpa pemberitahuan; perubahan ukuran jendela menggambar ulang kanvas dengan tajam.

### F8. Ekspor
- Format: **PDF** (bawaan aktif), **PNG**, **JPG** (kontrol segmen). PDF dipilih secara default demi ketajaman vektor teks, ukuran file hemat, dan keamanan memori browser. JPG punya kualitas (bawaan 90%). Jika desain berupa PDF dan format keluaran gambar, ada pilihan **Standar** (150 dpi) atau **Tinggi** (300 dpi).
- Toleransi karakter: jika ada emoji atau karakter yang tidak didukung font saat ekspor PDF, sistem tidak crash melainkan membuang/mengganti karakter tersebut secara aman dan melaporkannya di ringkasan akhir ("139 berhasil, 3 disesuaikan").
- Tombol utama: **Unduh 142 sertifikat**. Menampilkan perkiraan ukuran ZIP.
- Dialog progres: "Membuat 37 dari 142", batang progres, tombol **Batal**.
- Hasil: satu ZIP bernama `certify_2026-11-18.zip` (atau `sertifikat_2026-11-18.zip`); isi satu file per penerima bernama `sertifikat_nama.pdf` (atau `.png`, `.jpg`) dengan nama dalam format Title Case.
- Selesai: ringkasan (berhasil, disesuaikan/dengan peringatan, gagal) dan tombol **Unduh lagi**.
- Aturan nama file ada di bagian 8.5.
- **Diterima jika:** 100 sertifikat PDF selesai dalam kurang dari 20 detik pada laptop kelas menengah; membatalkan tidak menghasilkan unduhan parsial.

### F9. Periksa sebelum unduh
Panel yang selalu terlihat dekat tombol unduh dan berisi:
- Nama yang melebihi lebar maksimum dan sudah diperkecil sampai ukuran minimum
- Karakter yang tidak didukung font terpilih
- Nama ganda (akan diberi akhiran `_2`, `_3`)
- Baris kosong yang dilewati
- Setiap butir bisa diklik untuk melompat ke penerima terkait di preview
- **Diterima jika:** peringatan tidak memblokir unduh; satu-satunya pemblokir adalah tidak ada penerima atau tidak ada desain.

### F10. Dasar kualitas
- Responsif (mobile 360 px sampai desktop 1440 px), lihat `design.md`.
- Navigasi keyboard penuh, kontras WCAG AA, label untuk pembaca layar.
- Catatan privasi di dekat area unggah: "Filemu diproses di browser dan tidak pernah diunggah."
- Peringatan sebelum menutup tab jika ada pekerjaan yang belum diunduh.
- Batas error global: kegagalan tak terduga menampilkan pesan yang dapat ditindaklanjuti, tidak layar putih.

---

## 7. Model data

```ts
type TemplateAsset = {
  kind: 'image' | 'pdf';
  fileName: string;
  bytes: ArrayBuffer;      // file asli
  width: number;           // satuan template: px (gambar) atau pt (PDF)
  height: number;
  pageIndex: number;       // 0 untuk MVP; disiapkan untuk mode undangan
};

type Recipient = {
  id: string;
  rowIndex: number;                 // nomor baris di sumber (untuk laporan)
  values: Record<string, string>;   // kolom -> nilai; mode manual memakai kolom "Nama"
  selected: boolean;
};

type FieldContent =
  | { mode: 'column'; column: string }
  | { mode: 'static'; text: string }
  | {
      mode: 'sequence';
      prefix: string;
      start: number;
      pad: number;
      suffix: string;
      basedOn: 'export_order' | 'excel_row'; // urutan ekspor terpilih vs nomor baris Excel
    };

type TextField = {
  id: string;
  role: 'name' | 'extra';
  label: string;                    // "Nama", "Nomor sertifikat", ...
  content: FieldContent;
  x: number;                        // 0..1 dari lebar template
  y: number;                        // 0..1 dari tinggi template (garis dasar)
  fontId: string;                   // merujuk katalog font
  bold: boolean;                    // sakelar tebal (memilih TTF Bold untuk Serif/Sans)
  toTitleCase: boolean;             // ubah ke Title Case / Kapital Tiap Kata
  fontSize: number;                 // rasio x 1000 terhadap lebar template
  color: string;                    // "#RRGGBB"
  align: 'left' | 'center' | 'right';
  maxWidth: number;                 // 0..1 dari lebar template
  autoShrink: boolean;
  minFontSize: number;              // batas bawah saat auto-shrink
};

type ExportSettings = {
  format: 'pdf' | 'png' | 'jpg';    // bawaan: 'pdf'
  jpgQuality: number;               // 0.5..1
  imageDpi: 150 | 300;              // untuk desain PDF yang diekspor ke gambar
};
```

**Mengapa posisi disimpan sebagai pecahan (0 sampai 1), bukan piksel.** Desain PNG 3508 px, PDF 842 pt, dan preview 900 px semuanya mewakili halaman yang sama. Dengan pecahan, satu angka berlaku di semua resolusi dan mengganti desain tidak merusak posisi. Ukuran font memakai prinsip yang sama (rasio terhadap lebar).

---

## 8. Arsitektur dan teknologi

### 8.1 Tumpukan

| Kebutuhan | Pilihan | Catatan |
|---|---|---|
| Framework | Next.js (App Router) + TypeScript | Konten SEO dirender di server, alat berjalan di klien |
| Gaya | Tailwind CSS + CSS variables untuk token | Token ada di `design.md` |
| State | Zustand | Satu store, slice per area (template, penerima, field, ekspor) |
| Render preview | HTML Canvas 2D | Satu fungsi gambar dipakai preview dan ekspor gambar |
| Baca PDF desain | `pdfjs-dist` | Render halaman ke bitmap untuk preview |
| Tulis PDF | `pdf-lib` + `@pdf-lib/fontkit` | Teks vektor, font di-embed dengan subsetting |
| Baca Excel | SheetJS (`xlsx`) | Pasang dari `cdn.sheetjs.com` sesuai panduan resmi mereka, versi di npm sudah tidak diperbarui. Verifikasi di dokumentasi |
| Baca CSV | Papa Parse | Deteksi pemisah otomatis (Excel berlokal Indonesia memakai titik koma) |
| ZIP | JSZip | Kompresi `STORE` (isi sudah terkompresi) |
| Daftar panjang | TanStack Virtual atau react-virtuoso | Untuk daftar penerima di atas 200 baris |
| Uji unit | Vitest | Fungsi murni: koordinat, nama file, normalisasi, rentang |
| Uji E2E | Playwright | Alur utama, P1 |
| Hosting | Cloudflare Pages (static export) | Rp0, bandwidth statis tak terbatas di paket gratis; lihat bagian 15 |
| Analitik | Umami Cloud (paket Hobby gratis) | Tanpa cookie, tanpa data nama; peristiwa di bagian 11; lihat bagian 15.3 |

### 8.2 Struktur folder

```
src/
  app/
    layout.tsx            # font, metadata, JSON-LD
    page.tsx              # server component: judul + <CertificateTool/> + konten SEO
    globals.css           # token CSS dari design.md
  components/
    tool/                 # TemplateUploader, RecipientsPanel, ExcelImporter,
                          # SelectionPicker, FieldEditor, PreviewStage,
                          # ExportPanel, ProgressDialog, ChecksPanel
    ui/                   # Button, Slider, Segmented, ColorPicker, FontPicker,
                          # Accordion, Alert, Dialog, Toast
  lib/
    template/             # loadTemplate.ts (gambar dan PDF), optimizeTemplate.ts
    data/                 # parseSpreadsheet.ts, normalizeName.ts, parseRange.ts
    render/               # layout.ts, drawCanvas.ts, drawPdf.ts, coords.ts
    export/               # runExport.ts, filename.ts, zip.ts, estimateSize.ts
    fonts/                # catalog.ts, loadFont.ts, glyphCheck.ts
  store/
    useCertStore.ts
public/fonts/             # TTF statis berlisensi OFL + berkas lisensinya
tests/
```

### 8.3 Catatan khusus Next.js
- `CertificateTool` adalah client component (`"use client"`). Jangan menyentuh `canvas`, `window`, atau `document.fonts` di server.
- Pustaka berat dimuat malas dengan `import()` hanya saat dibutuhkan (`pdfjs-dist` saat PDF diunggah, `xlsx` saat Excel diunggah, `pdf-lib` dan `jszip` saat ekspor). Awal muat halaman tetap ringan.
- `pdfjs-dist` perlu pengaturan worker sendiri dan sering memunculkan galat `DOMMatrix is not defined` jika diimpor di sisi server. Impor hanya di dalam fungsi klien. Ikuti contoh di dokumentasi versi yang dipakai.
- Gunakan `next/font` (Plus Jakarta Sans, lihat `design.md`) agar font UI di-host sendiri dan tidak ada permintaan ke Google saat runtime.
- Karena MVP tidak punya backend, gunakan `output: 'export'` (situs statis). Konsekuensinya: `images: { unoptimized: true }`, tanpa middleware, route handler dinamis, atau server action; sitemap dan robots harus dibuat statis. Detail di bagian 15.4.
- Metadata SEO lewat Metadata API; tambahkan `sitemap`, `robots`, dan JSON-LD FAQ.

### 8.4 Pipeline render (inti teknis proyek)

Prinsipnya: **satu fungsi tata letak, dua penggambar.**

```ts
// layout.ts (murni, bisa diuji unit)
function layoutText(field, text, tpl: {W: number; H: number}, measure: (t: string, size: number) => number) {
  let size = field.fontSize * tpl.W / 1000;
  const maxW = field.maxWidth * tpl.W;
  let width = measure(text, size);
  if (field.autoShrink && width > maxW) {
    // lebar teks berbanding lurus dengan ukuran font, jadi tidak perlu loop
    size = Math.max(field.minFontSize * tpl.W / 1000, size * maxW / width);
    width = measure(text, size);
  }
  return { text, size, width, x: field.x * tpl.W, baselineY: field.y * tpl.H, overflow: width > maxW + 0.5 };
}
```

- **Preview dan ekspor PNG/JPG:** `drawCanvas(ctx, bitmap, laidOutTexts, scale)` memakai `ctx.font`, `ctx.textAlign`, `ctx.textBaseline = 'alphabetic'`, dan `fillText`.
- **Ekspor PDF:** `drawPdf(page, laidOutTexts)` memakai `page.drawText`. `pdf-lib` tidak punya rata teks, jadi:
  - kiri: `x = X`
  - tengah: `x = X - width / 2`
  - kanan: `x = X - width`
  - sumbu Y PDF dimulai dari **kiri bawah**: `pdfY = H - baselineY`
- Lebar teks untuk PDF diukur dengan `font.widthOfTextAtSize` dari berkas font yang sama dengan yang di-embed. Lebar teks untuk kanvas diukur dengan `ctx.measureText` setelah font selesai dimuat. Selisihnya harus di bawah 0,5% lebar teks (diuji, lihat bagian 12).
- Ekspor PDF dari desain gambar: buat halaman baru, embed gambar, gambar teks vektor di atasnya.
- Ekspor PDF dari desain PDF: muat PDF asli, ambil halaman 1, gambar teks di atasnya.
- **Ukuran halaman PDF dari gambar:** jika rasio gambar mendekati A4 (toleransi 1%), halaman diset A4 (842x595 pt atau 595x842 pt); selain itu piksel dikonversi dengan asumsi 150 dpi (`pt = px x 72 / 150`). Tanpa ini, gambar 3508 px menjadi halaman sepanjang 48 inci.

### 8.5 Aturan nama file

Format: `sertifikat_{nama}.{ext}`.

1. Normalisasi Unicode ke NFC.
2. Ubah format nama menjadi **Title Case / Kapital Tiap Kata** (misal: `BUDI SANTOSO` -> `Budi Santoso`, namun tetap menghormati tanda baca gelar seperti `S.Pd.` atau `M.Kom.`).
3. Ganti karakter terlarang `/ \ : * ? " < >` dan karakter kontrol dengan `-`.
4. Buang spasi di tepi, ganti deret spasi dengan `_`.
5. Buang titik di akhir bagian nama (menghindari `S.Kom..pdf`).
6. Batasi bagian nama sampai 80 karakter.
7. Nama kosong menjadi `baris-{rowIndex}`.
8. Nama kembar diberi akhiran `_2`, `_3` menurut urutan kemunculan. Keunikan dicek setelah sanitasi, bukan sebelumnya.

| Input | Hasil |
|---|---|
| `Budi Santoso` | `sertifikat_Budi_Santoso.pdf` |
| `BUDI SANTOSO` | `sertifikat_Budi_Santoso.pdf` |
| `A/B` | `sertifikat_A-B.pdf` |
| `Siti Nur'aini, S.Pd.` | `sertifikat_Siti_Nur'aini,_S.Pd.pdf` |
| (kosong, baris 12) | `sertifikat_baris-12.pdf` |
| `Budi` ditulis dua kali | `sertifikat_Budi.pdf`, `sertifikat_Budi_2.pdf` |

Awalan `sertifikat_` sekaligus mencegah nama terlarang di Windows (`CON`, `PRN`, dan sebagainya).

### 8.6 Pipeline ekspor

```ts
async function runExport(job, signal, onProgress) {
  const [{ default: JSZip }, pdfLib] = await Promise.all([import('jszip'), import('pdf-lib')]);
  const zip = new JSZip();
  const used = new Set<string>();
  const report = { ok: 0, warnings: [], failed: [] };

  for (let i = 0; i < job.recipients.length; i++) {
    if (signal.aborted) throw new DOMException('Dibatalkan', 'AbortError');
    try {
      const file = await renderOne(job, job.recipients[i]);       // bytes PDF atau Blob gambar
      zip.file(uniqueFileName(job.recipients[i], job.format, used), file, { compression: 'STORE' });
      report.ok++;
    } catch (err) {
      report.failed.push({ row: job.recipients[i].rowIndex, reason: String(err) });
    }
    onProgress(i + 1, job.recipients.length);
    if (i % 5 === 0) await yieldToMain();                        // jaga UI tetap responsif
  }
  const blob = await zip.generateAsync({ type: 'blob', streamFiles: true });
  return { blob, report };
}
```

Pengoptimalan memori yang wajib ada di MVP:
- Template gambar dioptimalkan **sekali** sebelum ekspor PDF: sisi terpanjang dibatasi 2480 px dan JPEG dikompres ulang (kualitas 0,85) bila lebih dari 1,5 MB. Tanpa ini, gambar 3 MB yang di-embed ke 300 PDF menghasilkan ZIP hampir 1 GB.
- Font di-embed dengan `subset: true` sehingga tiap PDF hanya membawa glyph yang dipakai.
- Kanvas dilepas (`width = 0`) setelah tiap gambar selesai di-encode.
- Perkiraan ukuran ZIP ditampilkan sebelum mulai; di atas 400 MB muncul peringatan dan saran memecah daftar.

### 8.7 Katalog font

12 font statis berlisensi OFL (Google Fonts), disimpan di `/public/fonts` sebagai **TTF statis**, bukan variable font (`pdf-lib` dan `fontkit` tidak andal dengan variable font):

| Gaya | Font |
|---|---|
| Serif klasik | Cinzel, Playfair Display, Cormorant Garamond, Libre Baskerville, Lora |
| Sans | Montserrat, Poppins, Inter |
| Tulisan tangan | Great Vibes, Dancing Script, Pinyon Script, Alex Brush |

Setiap font punya berkas Regular dan Bold. Preview memuat font lewat `FontFace` API dan menunggu `document.fonts.load()` sebelum menggambar. Sertakan berkas lisensi OFL di repo.

---

## 9. Edge case dan resolusinya

Kolom **Resolusi** berisi cara implementasinya.

### 9.1 Desain (template)

| Kode | Edge case | Resolusi |
|---|---|---|
| T1 | File lebih dari 20 MB | Tolak sebelum dibaca. Pesan: "Ukuran file melebihi 20 MB. Ekspor ulang dengan kualitas lebih rendah atau kompres dulu." |
| T2 | Format tidak didukung (HEIC, SVG, DOCX, PPTX) | Cek MIME dan ekstensi. Pesan: "Format belum didukung. Ekspor desainmu dari Canva atau PowerPoint sebagai PNG atau PDF." |
| T3 | Resolusi rendah (sisi terpanjang di bawah 1200 px) | Tetap diterima, tampilkan peringatan: "Desain beresolusi rendah, hasil cetak bisa buram." |
| T4 | Gambar sangat besar (di atas 50 megapiksel atau sisi di atas 8000 px) | Decode dengan `createImageBitmap`, buat bitmap preview maksimal 2000 px. Jika gagal decode, tampilkan error. Ekspor mengikuti batas piksel di E8. |
| T5 | PDF lebih dari satu halaman | Pakai halaman 1 dan beri tahu: "Hanya halaman pertama yang dipakai." Pemilih halaman masuk P1. |
| T6 | PDF terkunci password atau rusak | Tangkap error `pdfjs` (`PasswordException`, `InvalidPDFException`). Pesan: "PDF terkunci atau rusak. Buka kuncinya atau ekspor ulang." |
| T7 | PDF berotasi (`/Rotate`) atau `CropBox` berbeda dari `MediaBox` | Ukuran dan orientasi diambil dari viewport `pdfjs` (menghormati rotasi dan CropBox). Saat menggambar dengan `pdf-lib`, sesuaikan dengan `page.getRotation()` dan CropBox. Uji dengan PDF yang diputar. Jika tidak cocok, tampilkan peringatan dan sarankan ekspor ulang sebagai PNG. |
| T8 | PDF berat (vektor kompleks) membuat preview lambat | Render halaman sekali ke bitmap (lebar maks 1600 px) dan simpan; slider hanya menggambar ulang teks di atas bitmap. |
| T9 | PNG transparan | PNG hasil tetap transparan; untuk JPG, isi latar putih sebelum `toBlob`. |
| T10 | Desain diganti setelah posisi diatur (rasio berbeda) | Posisi berupa pecahan, jadi tetap berlaku. Tampilkan toast: "Desain diganti. Periksa lagi posisi teks." |
| T11 | Desain sudah memuat tulisan placeholder ("NAMA PESERTA") | Tidak bisa dideteksi otomatis. Beri petunjuk di area unggah: "Kosongkan area nama di desainmu." |
| T12 | Foto JPG dengan orientasi EXIF | Decode dengan `createImageBitmap(file, { imageOrientation: 'from-image' })`. |

### 9.2 Data penerima

| Kode | Edge case | Resolusi |
|---|---|---|
| D1 | Excel kosong atau tanpa baris data | Error: "Tidak ada data di sheet ini." Tombol pilih sheet lain. |
| D2 | Baris judul bukan baris pertama atau tidak ada judul | Sakelar "Baris pertama adalah judul kolom". Jika dimatikan, kolom bernama `Kolom A`, `Kolom B`, ... |
| D3 | Banyak sheet | Dropdown sheet; bawaan sheet pertama yang berisi data. |
| D4 | Kolom nama tidak jelas | Pilih otomatis jika judul cocok `/nama\|name\|peserta/i`; jika tidak, kolom belum dipilih dan tombol lanjut tertahan. |
| D5 | Sel nama kosong | Lewati baris, catat nomor barisnya di ringkasan ("3 baris kosong dilewati"). |
| D6 | Spasi berlebih, NBSP, karakter lebar nol (U+200B) | `normalizeName`: trim, ganti NBSP dengan spasi, hapus U+200B, rapatkan spasi ganda. |
| D7 | Nama kembar | Tetap dibuat semua; nama file diberi `_2`, `_3`; muncul di panel F9 sebagai peringatan. |
| D8 | Sel berisi angka atau tanggal (tampil `45231`) | Baca sebagai teks terformat (`raw: false` di SheetJS). |
| D9 | Sel berisi rumus tanpa nilai tersimpan | Nilai kosong diperlakukan seperti D5 dan diberi peringatan: "Simpan Excel-mu sekali lagi agar nilai rumus tersimpan." |
| D10 | CSV dengan pemisah titik koma atau encoding bukan UTF-8 | Papa Parse dengan deteksi pemisah; buang BOM; jika ada karakter pengganti `U+FFFD`, tampilkan peringatan encoding. |
| D11 | Jumlah baris sangat banyak | Peringatan lunak di atas 500 baris (waktu dan memori). Blokir di atas 2000 dengan saran memecah file. Daftar di-virtualisasi. |
| D12 | Sel digabung (merged) | Hanya sel kiri atas yang berisi nilai; baris lain terbaca kosong dan masuk D5. |
| D13 | Teks manual berisi baris kosong, atau hasil tempel dari Excel (ada tab) | Pisah per baris, buang baris kosong. Jika terdeteksi tab, tampilkan saran: "Terdeteksi beberapa kolom. Gunakan Unggah Excel agar kolomnya bisa dipilih." |
| D14 | Teks tambahan memakai kolom yang hilang setelah ganti file | Tandai field merah, nonaktifkan ekspor sampai dipetakan ulang atau diubah ke teks tetap. |
| D15 | Pindah dari mode Excel ke manual padahal ada teks tambahan berbasis kolom | Konfirmasi dulu; field kolom diubah menjadi "kolom tidak tersedia" dan masuk D14. |
| D16 | Rentang `10-5`, `0`, `9999`, atau teks acak | `parseRange` membalik rentang terbalik, memotong ke batas data, dan menandai token tidak valid dengan pesan "Rentang tidak dikenali: …". |
| D17 | Ganti file Excel setelah memilih sebagian | Konfirmasi: seleksi akan direset. |

### 9.3 Teks dan font

| Kode | Edge case | Resolusi |
|---|---|---|
| X1 | Nama terlalu panjang | Auto-shrink sampai `minFontSize`. Jika masih melebihi, teks **tidak dipotong**; ditandai di F9 dan dilaporkan. Teks beberapa baris masuk P1. |
| X2 | Karakter tidak ada di font (emoji, Arab, Mandarin, diakritik langka) | Pra-cek dengan `fontkit.hasGlyphForCodePoint` untuk peringatan di F9. Saat ekspor: tangani secara toleran dengan membuang/mengganti karakter asing tersebut agar proses ekspor tidak crash, lalu catat di ringkasan akhir ("139 berhasil, 3 disesuaikan"). |
| X3 | Font variable atau file font rusak (saat unggah font, P1) | Tolak jika ada tabel `fvar`; pesan: "Gunakan versi statis font ini." |
| X4 | Font belum selesai dimuat saat menggambar | `await document.fonts.load(...)` sebelum gambar pertama; tampilkan indikator singkat; gambar ulang saat `fonts.ready`. Jika gagal dimuat, kembali ke font cadangan dan beri tahu. |
| X5 | Kapitalisasi tidak seragam (HURUF BESAR semua atau kecil semua) | MVP: Sediakan sakelar "Ubah ke Title Case" di pengaturan teks yang langsung mengubah nama di sertifikat dan nama file ke format rapi (Kapital Tiap Kata). P1: opsi transformasi lanjutan (HURUF BESAR SEMUA, huruf kecil semua). |
| X6 | Nama dengan tanda baca (`O'Brien`, `S.Kom.`, `Nur'aini`) | Didukung. Ada di daftar kasus uji. |
| X7 | Aksara kanan-ke-kiri atau kompleks | Di luar cakupan. Deteksi lewat rentang Unicode dan beri peringatan: "Aksara ini belum didukung." |
| X8 | Teks tetap berisi baris baru | MVP: baris baru diganti spasi dengan catatan. P1: dukung beberapa baris. |
| X9 | Nomor urut melewati lebar digit (mulai 998, 3 digit, sampai 1000) | `padStart` hanya menambah, tidak memotong; hasil `1000`. |

### 9.4 Posisi dan preview

| Kode | Edge case | Resolusi |
|---|---|---|
| P1 | Slider terlalu kasar untuk penempatan presisi | Langkah 0,1; input angka di samping; panah keyboard; Shift untuk langkah 1. |
| P2 | Teks keluar dari halaman | Diizinkan, tetapi beri peringatan di F9 ("Teks keluar dari area desain pada N sertifikat"). |
| P3 | Preview tidak sama dengan hasil (selisih metrik font) | Satu fungsi `layoutText` untuk keduanya; font yang sama; uji paritas (bagian 12). |
| P4 | Preview patah-patah saat slider digerakkan | Gambar ulang dengan `requestAnimationFrame` (maks satu kali per frame), bitmap desain di-cache, kanvas dibatasi 1600 px lebar dan `devicePixelRatio` maks 2. |
| P5 | Ukuran jendela berubah | `ResizeObserver` menggambar ulang kanvas. |
| P6 | Layar kecil | Preview menempel di atas (tinggi maks 34vh) dan bisa dibuka layar penuh; slider dengan thumb besar dan input angka. |
| P7 | Dua teks saling menimpa | Tidak dicegah; teks aktif diberi garis tepi oranye agar pengguna tahu mana yang sedang diedit. |

### 9.5 Ekspor dan perangkat

| Kode | Edge case | Resolusi |
|---|---|---|
| E1 | UI membeku saat ekspor besar | Loop asinkron yang memberi giliran ke main thread tiap 5 item, progres determinate. Web Worker di P1. |
| E2 | Memori meledak (gambar di-embed per PDF) | Optimasi template sekali, font subset, ZIP `STORE`, peringatan perkiraan ukuran (bagian 8.6). |
| E3 | Pengguna membatalkan | `AbortController`; buang hasil parsial; tidak ada unduhan. |
| E4 | Tab dipindah ke latar belakang | Timer browser melambat. Tampilkan "Biarkan tab ini terbuka sampai selesai." Pindah ke Web Worker di P1. |
| E5 | Satu item gagal | Lanjutkan item lain; kumpulkan galat; tampilkan ringkasan "139 berhasil, 3 gagal (baris 12, 40, 97)". |
| E6 | Nama file mengandung karakter terlarang, panjang, atau emoji | Aturan sanitasi bagian 8.5. |
| E7 | Nama file bentrok setelah sanitasi (`A/B` dan `A-B`) | Pengecekan keunikan dilakukan pada nama yang sudah disanitasi dengan `Set`. |
| E8 | Batas ukuran kanvas (iOS Safari sekitar 16,7 megapiksel) | Batasi area ekspor gambar maksimal 16 megapiksel; turunkan skala dan beri tahu. A4 pada 300 dpi (sekitar 8,7 megapiksel) aman. |
| E9 | JPG dari desain transparan | Isi latar putih (lihat T9). |
| E10 | PNG terlalu besar | Tampilkan perkiraan ukuran dan sarankan JPG atau PDF. |
| E11 | Browser memblokir beberapa unduhan berurutan (jika ZIP dipecah, P1) | Tampilkan tombol unduh terpisah per bagian, bukan unduh otomatis berurutan. |
| E12 | Safari iOS membuka berkas di tab baru | Gunakan `a[download]` dengan Blob URL; sertakan petunjuk "Tekan lama atau gunakan Bagikan > Simpan ke Berkas" untuk iOS. |
| E13 | Tab crash karena kehabisan memori di HP | Batas lebih rendah untuk perangkat seluler (peringatan di atas 100 file); `beforeunload` saat ada pekerjaan. |
| E14 | Klik ganda pada tombol unduh | Tombol dinonaktifkan selama proses berjalan; operasi idempoten. |
| E15 | Blob URL bocor | `URL.revokeObjectURL` setelah 60 detik atau saat ekspor berikutnya. |

### 9.6 Sesi, privasi, dan keamanan

| Kode | Edge case | Resolusi |
|---|---|---|
| S1 | Refresh atau tab tertutup menghilangkan pekerjaan | MVP: `beforeunload` jika ada pengaturan belum diunduh. P1: simpan sesi di IndexedDB (nama peserta hanya disimpan atas persetujuan, dan dapat dihapus). |
| S2 | Koneksi putus | Aplikasi tetap berjalan setelah dimuat karena semua pemrosesan lokal; PWA di P2. |
| SEC1 | Berkas Excel berbahaya (zip bomb di dalam `.xlsx`) | Batas ukuran 5 MB, `try/catch` dengan batas waktu; parsing di worker pada P1. |
| SEC2 | XSS lewat isi sel | Teks hanya digambar ke kanvas atau PDF dan di-render React (otomatis di-escape). Jangan pernah memakai `dangerouslySetInnerHTML` untuk data pengguna. |
| SEC3 | Analitik membocorkan data peserta | Hanya kirim peristiwa dan hitungan (format, jumlah dalam rentang), tidak pernah nama atau isi file. Atur CSP `connect-src` ke domain analitik saja. |
| SEC4 | Lisensi font | Hanya font OFL; sertakan lisensi di repo dan halaman privasi/kredit. |

---

## 10. Kebutuhan non-fungsional

| Area | Target |
|---|---|
| Performa muat | LCP kurang dari 2,5 detik (4G), JS awal kurang dari 200 KB gzip; pustaka berat dimuat malas |
| Interaksi | Pembaruan preview kurang dari 16 ms per frame untuk desain sampai 3.000 px |
| Ekspor | 100 PDF kurang dari 20 detik; 300 PDF kurang dari 90 detik di laptop kelas menengah |
| Browser | Dua versi terakhir Chrome, Edge, Firefox; Safari 16.4+; Chrome dan Safari seluler |
| Aksesibilitas | WCAG 2.2 AA: keyboard penuh, kontras 4,5:1, target sentuh 44x44, `prefers-reduced-motion` dihormati |
| Privasi | Nol unggahan file atau data peserta; halaman Privasi menjelaskan ini dengan bahasa sederhana |
| SEO | Judul dan deskripsi bahasa Indonesia, FAQ terstruktur, kata kunci "generate sertifikat massal dari Excel" |
| Bahasa | Bahasa Indonesia saja di MVP; seluruh teks UI dikumpulkan di satu berkas agar mudah diterjemahkan nanti |

---

## 11. Metrik dan analitik

**Peristiwa yang dicatat (tanpa data pribadi):** `template_uploaded` (jenis), `recipients_loaded` (mode, rentang jumlah), `sample_used`, `export_started` (format, rentang jumlah), `export_completed`, `export_failed` (kode galat), `export_cancelled`.

**Corong utama:** buka halaman → unggah desain → penerima terisi → ekspor mulai → ekspor selesai.

| Metrik | Target 90 hari |
|---|---|
| ZIP berhasil diunduh (kumulatif) | 200 |
| Penyelesaian corong (desain terunggah → ZIP terunduh) | di atas 40% |
| Median waktu ke ekspor pertama | kurang dari 5 menit |
| Tingkat gagal ekspor | kurang dari 3% |
| Pengguna kembali dalam 30 hari | di atas 15% |
| Kepuasan (SUS dari uji 5 pengguna) | 80 atau lebih |

Angka ini perkiraan awal. Tetapkan ulang setelah dua minggu data nyata.

---

## 12. Rencana pengujian

**Uji unit (Vitest), fungsi murni:**
- `coords`: konversi pecahan ke piksel kanvas dan ke koordinat PDF (sumbu Y terbalik)
- `layoutText`: auto-shrink, overflow, tiga mode rata teks
- `normalizeName`: spasi ganda, NBSP, U+200B
- `filename`: seluruh contoh di bagian 8.5, termasuk nama kembar dan kosong
- `parseRange`: `1-20, 25`, `10-5`, `0`, `9999`, `abc`
- Format nomor urut: padding dan melewati batas digit

**Uji paritas preview dan PDF.** Render PDF hasil dengan `pdfjs`, bandingkan kotak pembatas teks dengan kotak di kanvas. Toleransi posisi 0,5% dari lebar. Ini uji paling penting karena mewujudkan prinsip "preview sama dengan hasil".

**Uji data (fixture).** Siapkan berkas Excel/CSV yang sengaja kotor: nama kosong, spasi ganda, nama 80 karakter, nama kembar, titik koma, encoding Windows-1252, sel digabung, angka sebagai nama.

**Uji E2E (Playwright, P1).** Alur utama dari "Coba dengan contoh" sampai ZIP terunduh dan isinya diperiksa.

**Uji manual.** Daftar periksa di akhir `design.md`; uji pada HP Android, iPhone, dan laptop Windows; uji coba dengan 5 panitia sungguhan (tugas: "buat sertifikat untuk 30 nama ini", amati tanpa membantu).

---

## 13. Risiko

| Risiko | Dampak | Mitigasi |
|---|---|---|
| Preview dan PDF berbeda sedikit | Pengguna kehilangan kepercayaan | Satu fungsi tata letak, font yang sama, uji paritas otomatis |
| Memori habis pada daftar besar | Tab crash, ekspor gagal | Optimasi template, subset font, ZIP `STORE`, batas dan peringatan, Web Worker di P1 |
| Pesaing sudah ada (Canva Bulk Create, Certifier, add-on Google, CertifyALot) | Sulit dipakai orang | Fokus pada celah: gratis, tanpa akun, privat, PDF multi-halaman (P2), penomoran dan WhatsApp untuk kebutuhan lokal; validasi dengan pengguna sungguhan sebelum menambah fitur |
| Cakupan membengkak | Proyek tidak selesai | Pegang daftar P0; fitur baru masuk P1 atau P2; tenggat 8 minggu |
| Perubahan pustaka (SheetJS di npm, worker `pdfjs`) | Build rusak | Kunci versi, baca dokumentasi resmi versi yang dipakai, tulis uji untuk jalur parsing |
| Lisensi font | Masalah hukum | Hanya OFL, sertakan lisensi |
| Batas atau ketentuan paket gratis berubah | Biaya tak terduga atau harus pindah hosting | Situs statis mudah dipindah (folder `out/`); pantau batas bulanan; baca ketentuan komersial sebelum ada donasi atau iklan (bagian 15.5) |
| SEO lambat memberi hasil | Pengguna awal sedikit | Jalankan distribusi langsung (16.6) bersamaan dengan SEO; jangan bergantung pada satu saluran |
| Pindah alamat setelah terindeks | Kehilangan sinyal SEO | Beli domain sebelum rilis publik (15.2) |
| Jadwal meleset karena waktu terbatas | Proyek tidak selesai | Gerbang tiap fase, pegang daftar P0, tambah 25% jeda, ukur kecepatan di dua minggu pertama |

---

## 14. Jalur eksekusi dari nol sampai live

Asumsi waktu: **10 sampai 15 jam per minggu** (proyek sampingan), sehingga total sekitar **12 minggu kalender** atau 120 sampai 180 jam. Jika JavaScript dan React masih benar-benar baru, tambahkan 2 sampai 4 minggu di Fase 0. Jadikan angka ini patokan, bukan janji: ukur kecepatanmu di dua minggu pertama, lalu sesuaikan.

Setiap fase punya **gerbang**: syarat yang harus terpenuhi sebelum lanjut. Jika gerbang belum terpenuhi, perbaiki dulu, jangan menumpuk fitur.

### Fase 0. Persiapan dan validasi (minggu 1)

**Tujuan:** memastikan masalahnya nyata dan lingkungan kerja siap, sebelum menulis kode produk.

Rencana minggu pertama:

| Hari | Kegiatan |
|---|---|
| 1 | Pasang Node.js (LTS), Git, VS Code. Buat akun GitHub. Buat repo (private dulu), salin `prd.md` dan `design.md` ke folder `docs/`. |
| 2 sampai 3 | Wawancara 5 orang yang pernah jadi panitia (15 menit): "Bagaimana kamu membuat sertifikat? Bagian mana yang paling menyebalkan? Berapa lama untuk 100 nama?" Catat jawaban apa adanya. |
| 4 | Teardown kompetitor 1 sampai 2 jam: coba Canva Bulk Create, CertifyALot, Orshot, satu add-on Google dengan 20 nama. Catat jumlah langkah dan titik bingung. |
| 5 | Siapkan bahan uji (fixture): 3 desain sertifikat (PNG A4 landscape, PDF dari Canva, JPG potret) dan 3 berkas data (rapi, kotor, CSV dengan titik koma). Buat desain contoh sendiri agar bebas hak cipta; ini juga dipakai untuk tombol "Coba dengan contoh". |
| 6 sampai 7 | Ikuti tutorial resmi Next.js (`nextjs.org/learn`) dan dasar React (komponen, state, effect). Belajar secukupnya, jangan menunggu paham semuanya. Putuskan nama produk dan cek ketersediaan domain (**belum dibeli**). |

**Keluaran:** repo, 5 catatan wawancara, ringkasan teardown, fixture, nama produk.

**Gerbang:** sedikitnya 3 dari 5 narasumber menyebut pembuatan sertifikat massal sebagai masalah yang nyata. Jika tidak, tinjau ulang masalah dan target pengguna sebelum lanjut.

**Biaya:** Rp0.

### Fase 1. Fondasi dan deploy pertama (minggu 2)

**Tujuan:** situs sudah online sejak awal, supaya proses deploy tidak menjadi kejutan di akhir.

- [ ] Buat proyek: `npx create-next-app@latest` dengan TypeScript, Tailwind, ESLint, App Router.
- [ ] Atur `next.config`: `output: 'export'`, `images: { unoptimized: true }`, `trailingSlash: true` (lihat 15.4).
- [ ] Pasang token CSS dari `design.md` dan font Plus Jakarta Sans lewat `next/font`.
- [ ] Bangun komponen dasar (Button, Input, Segmented, Slider, Alert) dan halaman internal `/dev/components` untuk melihat semua keadaan komponen.
- [ ] Susun kerangka halaman: header, judul, dua kolom, panggung kosong dengan dropzone (tanpa logika).
- [ ] Aturan Git: `main` adalah produksi; fitur dikerjakan di branch; commit kecil dengan pesan jelas.
- [ ] **Deploy pertama ke Cloudflare Pages**: hubungkan repo GitHub; framework preset Next.js (Static HTML Export); build command `npm run build`; output directory `out`; set `NODE_VERSION`.
- [ ] Tambahkan `<meta name="robots" content="noindex">` **sementara** agar halaman setengah jadi tidak terindeks. Dihapus pada Fase 7.
- [ ] Siapkan Vitest dengan satu tes contoh, ESLint, dan Prettier.

**Keluaran:** situs berdesain (belum berfungsi) di alamat `*.pages.dev`.

**Gerbang:** build dan deploy otomatis berhasil saat `git push`; skor Lighthouse awal dicatat sebagai pembanding.

**Biaya:** Rp0. Catatan: paket gratis membatasi 500 build per bulan dan setiap push memicu build, jadi jangan mendorong kode puluhan kali per hari.

### Fase 2. Desain, preview, dan teks (minggu 3 sampai 4)

**Cakupan:** F1 (tombol contoh), F2, F5, F7.

- [ ] Pemuat desain gambar dan PDF dengan validasi (T1 sampai T12 yang relevan) dan bitmap preview.
- [ ] `coords`, `layoutText`, `drawCanvas` beserta uji unit.
- [ ] Katalog 12 font, `loadFont`, `glyphCheck`.
- [ ] Panel teks nama: slider X dan Y, ukuran, font, warna, rata teks, kecilkan otomatis. Preview berubah seketika.
- [ ] Tombol **Coba dengan contoh**.

**Gerbang:** preview terasa mulus saat slider digeser pada desain 3000 px; uji unit hijau; contoh bisa dijalankan dalam 5 detik.

### Fase 3. Penerima dan Excel (minggu 5 sampai 6)

**Cakupan:** F3, F4, F6.

- [ ] Input manual dengan `normalizeName`.
- [ ] Impor Excel dan CSV (pilih sheet, baris judul, pilih kolom nama, ringkasan data).
- [ ] Pilih sebagian: daftar bercentang, pencarian, rentang (`parseRange`), virtualisasi.
- [ ] Teks tambahan: teks tetap, kolom Excel, nomor urut.

**Gerbang:** semua fixture data (rapi dan kotor) terbaca benar; kasus D1 sampai D17 punya tes atau penanganan yang terdokumentasi.

### Fase 4. Ekspor (minggu 7 sampai 8)

**Cakupan:** F8, F9.

- [ ] Ekspor PNG dan JPG dengan ZIP terlebih dulu (lebih sederhana), lalu PDF.
- [ ] Aturan nama file (bagian 8.5), progres, tombol batal, laporan hasil.
- [ ] Optimasi memori (bagian 8.6) dan panel **Periksa sebelum unduh**.
- [ ] **Uji paritas preview dan PDF** (bagian 12).

**Gerbang:** 100 PDF selesai kurang dari 20 detik; uji paritas lulus; 300 file tidak membuat tab crash di laptopmu dan satu HP.

### Fase 5. Penguatan dan uji (minggu 9 sampai 10)

**Cakupan:** F10 dan edge case.

- [ ] Selesaikan edge case T, D, X, P, E yang masih terbuka.
- [ ] Aksesibilitas: keyboard, kontras, pembaca layar, zoom 200%.
- [ ] Uji di HP (Android dan iPhone), perbaiki tata letak seluler.
- [ ] Uji 5 pengguna tanpa dibantu (tugas: "buat sertifikat untuk 30 nama ini"). Perbaiki tiga masalah teratas.
- [ ] Skor Lighthouse mobile 90 atau lebih untuk Performance, Accessibility, Best Practices, dan SEO pada halaman utama.

**Gerbang:** definisi selesai MVP terpenuhi (semua "Diterima jika" F1 sampai F10).

### Fase 6. SEO, konten, dan analitik (minggu 10 sampai 11, dimulai paralel sejak Fase 4)

Detail ada di bagian 16.

- [ ] Selesaikan daftar periksa SEO teknis (16.4).
- [ ] Tulis 3 artikel panduan pertama dengan tangkapan layar nyata (16.3).
- [ ] Buat halaman Privasi dan Tentang.
- [ ] Pasang analitik (Umami) dan peristiwa di bagian 11; verifikasi tidak ada nama atau isi file yang terkirim (cek tab Network).
- [ ] Buat gambar Open Graph 1200x630.

### Fase 7. Domain dan peluncuran (minggu 11 sampai 12)

- [ ] Beli domain (rekomendasi `.my.id` atau `.web.id`, lihat 15.2). Cek harga perpanjangan sebelum membayar. Pasang pengingat kalender satu bulan sebelum jatuh tempo.
- [ ] Tambahkan custom domain di Cloudflare Pages dan ikuti panduan resmi untuk DNS (untuk domain utama tanpa `www`, nameserver biasanya dipindah ke Cloudflare yang gratis). HTTPS aktif otomatis.
- [ ] Tentukan satu bentuk alamat (dengan atau tanpa `www`), arahkan yang lain dengan redirect 301.
- [ ] Atur `canonical` ke domain final; cegah alamat `*.pages.dev` terindeks ganda (canonical dan, bila perlu, aturan redirect di Cloudflare).
- [ ] **Hapus `noindex`.** Perbarui URL di `sitemap`.
- [ ] Verifikasi properti di Google Search Console dan Bing Webmaster Tools, kirim sitemap (16.5).
- [ ] **Soft launch:** kirim ke 5 narasumber dan sekitar 20 orang terdekat. Perbaiki masukan dalam satu minggu.
- [ ] **Peluncuran publik:** distribusi gratis (16.6).

**Daftar periksa peluncuran**

- [ ] Semua "Diterima jika" F1 sampai F10 terpenuhi.
- [ ] Lighthouse mobile 90 atau lebih untuk empat kategori.
- [ ] `noindex` sudah dihapus, canonical dan sitemap benar.
- [ ] HTTPS aktif dan alamat dengan atau tanpa `www` konsisten.
- [ ] Tab Network: tidak ada permintaan yang membawa file atau nama pengguna.
- [ ] Analitik mencatat peristiwa dengan benar.
- [ ] Halaman Privasi, Tentang, dan cara mengirim masukan tersedia.
- [ ] Diuji di Chrome, Firefox, Safari, Android, iPhone.
- [ ] Tahu cara rollback (deployment sebelumnya masih tersimpan di Cloudflare Pages).

### Fase 8. Operasi dan iterasi (setelah rilis)

| Rutinitas | Isi |
|---|---|
| Mingguan | Lihat corong analitik, kueri dan halaman terindeks di Search Console, kotak masukan. Catat tiga masalah terbanyak. |
| Dua mingguan | Satu rilis kecil (perbaikan atau satu fitur P1). |
| Bulanan | Cek pemakaian terhadap batas gratis (jumlah build, jumlah event analitik). Tulis satu artikel panduan baru. |
| Tiga bulanan | Perbarui dependensi (`npm outdated`, `npm audit`), cek jatuh tempo domain, tinjau metrik 90 hari di bagian 11. |

**Saluran masukan:** tombol **Kirim masukan** di footer yang membuka Google Form gratis atau `mailto:`. Sertakan kolom opsional "Boleh dihubungi untuk uji coba".

**Memilih fitur berikutnya:** urutkan P1 berdasarkan keluhan nyata yang berulang, bukan tebakan.

---

## 15. Hosting, domain, dan biaya

Prinsip: gratis bila bisa; bila harus berbayar, ambil yang termurah. Harga dan batas di bawah dicek pada 18 November 2026 dan bisa berubah. Verifikasi ulang di halaman resmi saat akan membeli.

### 15.1 Keputusan hosting: Cloudflare Pages dengan static export

Karena MVP tidak punya backend, situs bisa dibangun sebagai berkas statis (`output: 'export'`) dan disajikan dari jaringan CDN.

| Opsi | Biaya | Batas gratis | Catatan |
|---|---|---|---|
| **Cloudflare Pages (dipilih)** | Rp0 | Bandwidth statis tak terbatas; 500 build per bulan; 1 build bersamaan; maks 20.000 berkas dan 25 MB per berkas | Fungsi server (bila nanti perlu, mis. QR verifikasi) memakai Workers; paket berbayar mulai sekitar $5 per bulan |
| Vercel Hobby | Rp0 | Sekitar 100 GB bandwidth per bulan | Beberapa sumber perbandingan menyebut paket gratisnya untuk penggunaan pribadi non-komersial. Baca ketentuan resminya bila nanti ada donasi atau iklan |
| Netlify Free | Rp0 | Sistem kredit sejak September 2025 (sekitar 300 kredit per bulan) | Pemakaian build, bandwidth, dan fungsi dihitung dari kredit yang sama |
| GitHub Pages | Rp0 | Batas lunak sekitar 100 GB per bulan | Kebijakannya mengecualikan situs bisnis dan SaaS komersial; kurang aman bila kelak ada monetisasi |

Cloudflare juga mendukung penyajian aset statis lewat Workers dengan batas gratis serupa. Periksa halaman "get started" Cloudflare saat menyiapkan proyek untuk melihat alur yang direkomendasikan saat itu.

### 15.2 Domain

**Strategi:**
1. Fase 1 sampai 6: pakai `nama-proyek.pages.dev` (Rp0).
2. **Beli domain sebelum peluncuran publik.** Alasannya, mengganti alamat setelah terindeks Google memaksa kamu membuat redirect dan membangun ulang sinyal SEO.

**Perkiraan harga** (harga promo tahun pertama dan harga perpanjangan berbeda; selalu cek perpanjangan di keranjang):

| Ekstensi | Perkiraan | Catatan |
|---|---|---|
| `.my.id` | Rp25.000 per tahun (perpanjangan sama di ID CloudHost) | Termurah; bisa didaftarkan perorangan |
| `.web.id` | Rp55.000 per tahun di ID CloudHost; ada promo tahun pertama Rp9.900 di DomaiNesia | Bisa didaftarkan perorangan |
| `.id` | Sekitar Rp210.000 per tahun | Lebih "resmi", lebih mahal |
| `.com` | Promo tahun pertama sekitar Rp110.000 sampai Rp140.000; perpanjangan sekitar Rp195.000 sampai Rp210.000 | Paling dikenal, jebakan harga perpanjangan |

**Rekomendasi:** `.my.id` atau `.web.id`. Keduanya berakhiran `.id`, sesuai target pengguna Indonesia, dan jauh lebih murah dari `.com`. Beli domain saja, **tidak perlu** paket hosting tambahan.

### 15.3 Ringkasan biaya

| Komponen | Pilihan gratis (dipakai) | Pilihan berbayar termurah | Kapan perlu bayar |
|---|---|---|---|
| Hosting dan CDN | Cloudflare Pages | Workers Paid sekitar $5 per bulan | Ada backend (P2) atau butuh lebih dari 500 build per bulan |
| Domain | `*.pages.dev` | `.my.id` sekitar Rp25.000 per tahun | Sebelum rilis publik (disarankan) |
| HTTPS (SSL) | Otomatis dan gratis | Tidak ada | Tidak ada |
| Analitik | Umami Cloud paket Hobby (sekitar 100.000 event per bulan); Cloudflare Web Analytics (hanya kunjungan halaman) | Umami Pro sekitar $20 per bulan | Melebihi 100.000 event per bulan |
| Alat SEO | Google Search Console, Bing Webmaster Tools, PageSpeed Insights, Lighthouse | Tidak ada | Tidak ada |
| Umpan balik | Google Form | Tidak ada | Tidak ada |
| Font dan ikon | Google Fonts (OFL), Lucide | Tidak ada | Tidak ada |
| Desain contoh | Buat sendiri | Tidak ada | Tidak ada |

**Total:**
- Minimum mutlak: **Rp0** (alamat `*.pages.dev`).
- Direkomendasikan: **sekitar Rp25.000 per tahun** (sekitar Rp2.100 per bulan) dengan domain `.my.id`, atau sekitar Rp55.000 per tahun dengan `.web.id`.

**Catatan analitik.** Umami menghitung setiap kunjungan halaman dan setiap peristiwa kustom sebagai satu event. Satu sesi lengkap (buka, unggah desain, penerima, mulai, selesai) memakai sekitar 6 sampai 8 event, jadi kuota gratis cukup untuk kira-kira 12.000 sesi per bulan. Jumlah situs yang diizinkan di paket gratis berbeda di tiap sumber (satu atau tiga), jadi cek halaman harga saat mendaftar.

### 15.4 Konfigurasi deploy

**`next.config.ts`**

```ts
const nextConfig = {
  output: 'export',            // hasil build: folder `out/` berisi berkas statis
  images: { unoptimized: true }, // optimasi gambar bawaan butuh server; kompres gambar sendiri
  trailingSlash: true,         // /panduan/abc/ -> abc/index.html, ramah hosting statis
};
export default nextConfig;
```

**Cloudflare Pages:** build command `npm run build`, output directory `out`, environment variable `NODE_VERSION` (sama dengan `.nvmrc`). Setiap push ke `main` menjadi rilis produksi; branch lain menjadi pratinjau.

**`public/_headers`** (disalin ke hasil build). Mulai dengan `Content-Security-Policy-Report-Only` untuk melihat pelanggaran sebelum memberlakukannya.

```
/*
  X-Content-Type-Options: nosniff
  Referrer-Policy: strict-origin-when-cross-origin
  Permissions-Policy: camera=(), microphone=(), geolocation=()
  Content-Security-Policy-Report-Only: default-src 'self'; script-src 'self' 'unsafe-inline' https://cloud.umami.is; connect-src 'self' https://api-gateway.umami.dev; img-src 'self' data: blob:; style-src 'self' 'unsafe-inline'; font-src 'self'; worker-src 'self' blob:; frame-ancestors 'none'

/_next/static/*
  Cache-Control: public, max-age=31536000, immutable
```

Catatan: alamat yang dipakai Umami dan kebutuhan `pdfjs-dist` (worker, kemungkinan WebAssembly) dapat berubah antarversi. Sesuaikan daftar di atas dengan dokumentasi masing-masing. Situs statis tidak bisa memakai nonce, sehingga `script-src` perlu `'unsafe-inline'`. Artinya CSP di sini hanya perlindungan tambahan; perlindungan utamanya tetap tidak memakai `innerHTML` untuk data pengguna dan tidak memuat skrip pihak ketiga selain analitik.

**Fitur Next.js yang tidak tersedia pada static export:** route handler dinamis, `cookies()` dan `headers()`, middleware, server action, dan optimasi gambar bawaan. MVP tidak membutuhkannya. Jika kelak butuh backend (P2), tambahkan layanan terpisah (Cloudflare Workers) tanpa mengubah situs statis.

**Sitemap dan robots.** Pastikan `sitemap.ts` dan `robots.ts` dibuat statis saat build (`export const dynamic = 'force-static'`). Verifikasi hasilnya ada di folder `out/` dan dokumentasi Next.js untuk static export pada versi yang dipakai.

### 15.5 Kapan harus mulai membayar atau pindah

| Pemicu | Tindakan |
|---|---|
| Perlu backend (QR verifikasi, akun) | Tambah Cloudflare Workers (sekitar $5 per bulan) atau layanan gratis dengan batas, situs tetap statis |
| Lebih dari 300 build per bulan | Kurangi frekuensi push atau gabungkan commit |
| Lebih dari 100.000 event analitik per bulan | Kurangi peristiwa kustom, pindah ke Umami self-hosted, atau bayar Pro |
| Ingin donasi atau iklan | Periksa ketentuan penggunaan komersial platform hosting yang dipakai |
| Domain mendekati jatuh tempo | Perpanjang; domain yang terlewat bisa hilang beserta peringkatnya |

---

## 16. Rencana SEO

### 16.1 Ekspektasi realistis

Domain baru butuh waktu untuk dipercaya mesin pencari. Biasanya perlu berminggu-minggu agar halaman terindeks dan berbulan-bulan agar mulai mendapat lalu lintas organik berarti. Tidak ada jaminan peringkat. Karena itu dua sumber lalu lintas dijalankan bersamaan: distribusi langsung (16.6) untuk pengguna awal dan SEO untuk pertumbuhan jangka panjang.

### 16.2 Riset kata kunci (gratis)

Cara: saran otomatis Google saat mengetik, kotak "Orang juga bertanya", Google Trends, dan komentar di video tutorial. Setelah live, Search Console menunjukkan kueri nyata.

| Niat pengguna | Kata kunci awal (verifikasi sendiri) | Halaman sasaran |
|---|---|---|
| Ingin alatnya | generate sertifikat massal dari excel; buat sertifikat massal gratis; sertifikat otomatis tanpa login | `/` |
| Ingin caranya | cara membuat sertifikat otomatis dari excel; cara membuat sertifikat webinar banyak sekaligus | Panduan 1 |
| Butuh data rapi | format excel daftar nama sertifikat | Panduan 2 |
| Butuh ukuran | ukuran sertifikat a4 pixel | Panduan 3 |
| Mencari pengganti | canva bulk create gratis; alternatif canva bulk create | Panduan 4 |

### 16.3 Struktur halaman

| URL | Tujuan | Isi |
|---|---|---|
| `/` | Alat + konten ringkas | H1, penjelasan singkat, alat, cara kerja 3 langkah, FAQ, privasi |
| `/panduan/cara-membuat-sertifikat-massal-dari-excel/` | Tutorial lengkap | Langkah dengan tangkapan layar, 600 sampai 1.200 kata |
| `/panduan/format-excel-untuk-sertifikat/` | Membantu data rapi | Contoh tabel, kesalahan umum, berkas Excel contoh untuk diunduh |
| `/panduan/ukuran-sertifikat-a4-pixel/` | Pencarian ukuran | Tabel ukuran dan dpi, saran ekspor dari Canva |
| `/panduan/alternatif-canva-bulk-create-gratis/` | Perbandingan jujur | Kelebihan dan batasan tiap opsi, termasuk produkmu |
| `/privasi/` | Kepercayaan | Penjelasan bahwa file tidak diunggah |
| `/tentang/` | Siapa pembuatnya | Latar belakang singkat, cara menghubungi |

Tulis artikel untuk pembaca, dengan tangkapan layar sungguhan dan bahasa alami. Tiga artikel pertama selesai sebelum rilis, sisanya menyusul.

### 16.4 Daftar periksa SEO teknis

**Dasar halaman**
- [ ] `<title>` unik per halaman, sekitar 60 karakter (contoh: "Generate Sertifikat Massal dari Excel, Gratis Tanpa Login").
- [ ] Meta description 140 sampai 160 karakter yang menjelaskan manfaat.
- [ ] Satu `<h1>` per halaman, hierarki heading rapi.
- [ ] `<html lang="id">`.
- [ ] URL pendek, huruf kecil, memakai tanda hubung.
- [ ] `rel="canonical"` yang menunjuk ke dirinya sendiri di domain final.
- [ ] Halaman 404 kustom dengan tautan kembali ke alat.
- [ ] Favicon dan `manifest`.

**Konten terlihat oleh mesin pencari**
- [ ] H1, penjelasan, cara kerja, dan FAQ ada di HTML yang dihasilkan saat build (cek dengan "lihat sumber halaman"). Alatnya sendiri berjalan di klien.
- [ ] Teks FAQ yang ditandai sebagai FAQ benar-benar terlihat oleh pengguna di halaman.

**Berkas dan data terstruktur**
- [ ] `sitemap.xml` dan `robots.txt` statis (15.4).
- [ ] Open Graph dan Twitter Card, dengan gambar 1200x630 yang dibuat statis.
- [ ] JSON-LD: `WebApplication` atau `SoftwareApplication` (harga 0), `FAQPage` (hanya untuk FAQ yang tampil), `BreadcrumbList` untuk halaman panduan. Jangan menandai sesuatu yang tidak ada di halaman.

**Performa (Core Web Vitals)**
- [ ] LCP di bawah 2,5 detik, CLS di bawah 0,1, INP di bawah 200 ms.
- [ ] Pustaka berat dimuat malas; font memakai `display: swap`; tinggi dropzone tetap agar tidak ada layout shift.
- [ ] Gambar dikompres manual (WebP atau AVIF) karena optimasi bawaan Next dimatikan; atribut `width`, `height`, dan `alt` deskriptif.

**Tautan internal**
- [ ] Header dan footer menaut ke panduan; setiap panduan menaut ke alat.
- [ ] Teks jangkar deskriptif ("generate sertifikat massal dari Excel"), bukan "klik di sini".

**Hindari duplikat**
- [ ] `noindex` aktif selama pengembangan dan **dihapus saat rilis**.
- [ ] Alamat `*.pages.dev` tidak bersaing dengan domain utama (canonical, dan bila perlu redirect).

### 16.5 Setelah live

- [ ] Search Console: verifikasi properti domain (lewat catatan DNS TXT), kirim sitemap, pantau laporan "Pages indexing", "Core Web Vitals", dan kueri.
- [ ] Bing Webmaster Tools: impor properti dari Search Console (gratis).
- [ ] Minta pengindeksan untuk halaman terpenting (beranda dan tiga panduan).
- [ ] Mingguan: lihat kueri yang muncul, perbarui artikel agar menjawab kueri nyata.
- [ ] Tambah satu atau dua artikel per bulan berdasarkan kueri yang muncul.

### 16.6 Distribusi dan tautan masuk (gratis)

1. **Kirim langsung ke 10 panitia atau grup** (BEM, HMJ, UKM, komunitas, alumni) dengan pesan personal yang menjelaskan manfaatnya. Jangan menyebar ke banyak grup sekaligus.
2. **Tulis studi kasus** (LinkedIn, Medium, atau dev.to): "Membangun generator sertifikat yang memproses 300 PDF di browser". Ini sekaligus portofolio.
3. **Daftarkan di direktori produk** seperti Product Hunt dan AlternativeTo, serta komunitas pengembang Indonesia.
4. **Jawab pertanyaan nyata** di grup dan forum tempat orang menanyakan cara membuat sertifikat; tautkan panduanmu hanya bila relevan dan sesuai aturan grup.
5. **Video demo 60 sampai 90 detik** (YouTube Shorts, Reels, atau TikTok) dengan alur sebelum dan sesudah. YouTube juga mesin pencari.
6. **Minta pengguna awal menautkan** atau menyebut produkmu bila mereka puas (dengan izin mereka).

**Hindari:** membeli tautan, spam komentar, dan menerbitkan artikel massal tanpa disunting. Risikonya penalti mesin pencari dan hilangnya kepercayaan.

### 16.7 Metrik SEO (patokan awal, sesuaikan setelah ada data)

| Metrik | Patokan 90 hari |
|---|---|
| Halaman terindeks | 7 halaman (semua halaman di 16.3) |
| Impresi di Google | 1.000 per bulan |
| Klik dari pencarian | 100 per bulan |
| Posisi rata-rata kata kunci utama | masuk 20 besar |
| Pengguna organik yang berhasil mengunduh ZIP | dicatat sebagai segmen sendiri di analitik |

---

## 17. Keputusan hasil klarifikasi dan pertanyaan terbuka

### 17.1 Keputusan yang telah disepakati (Grill-Me 18 Nov 2026)
1. **Nama Produk:** **Certify** (menggantikan nama kerja sebelumnya).
2. **Kapitalisasi Nama File & Teks:** Menggunakan format **Title Case / Kapital Tiap Kata** (misal `sertifikat_Budi_Santoso.pdf`). Disediakan pula sakelar "Ubah ke Title Case" pada kontrol teks yang memperbarui cetakan sertifikat dan nama file.
3. **Ketebalan Font (Bold):** Ditambahkan sakelar `Tebal (Bold)` di kontrol teks (aktif untuk varian font Serif & Sans, dinonaktifkan untuk font script/tulisan tangan yang hanya punya Regular).
4. **Format Bawaan:** **PDF** menjadi pilihan bawaan saat pertama membuka aplikasi.
5. **Toleransi Karakter Asing:** Ekspor PDF toleran terhadap glyph tak didukung font (buang/ganti simbol asing, tetap buat sertifikatnya, laporkan di ringkasan akhir).
6. **Nomor Urut Pilihan Sebagian:** Ditambahkan opsi basis nomor urut: "Ikuti urutan hasil terpilih" (mencegah nomor lompat) atau "Ikuti baris Excel".
7. **Jalur Eksekusi & Hosting:** Dikerjakan dan diuji di **lingkungan lokal** terlebih dahulu. Konfigurasi hosting (Cloudflare Pages) dan pembelian domain murah (misal `.my.id` sekitar Rp25.000/tahun) dilakukan pada tahap akhir menjelang peluncuran.
8. **Mekanisme Posisi Teks:** Tetap mematuhi MVP dengan Slider X/Y + input angka presisi. Fitur drag langsung di kanvas disimpan untuk P1.

### 17.2 Pertanyaan terbuka tersisa untuk fase berikutnya
1. Validasi batas performa baris (500 lunak, 2000 keras) saat pengujian lokal dengan fixture data besar.
2. Penyediaan jalur dukungan sukarela (Trakteer/Saweria) setelah rilis jika ada minat pengguna.
3. Fitur undangan multi-halaman untuk P2.

---

## Referensi (dicek 18 November 2026)

Harga dan batas gratis bisa berubah. Anggap daftar ini titik awal dan verifikasi di halaman resmi sebelum membeli atau mengandalkannya.

- Batas Cloudflare Pages: `developers.cloudflare.com/pages/platform/limits/`
- Perbandingan hosting gratis (Cloudflare Pages, Vercel, Netlify, GitHub Pages): `hosting-ranked.pages.dev/cloudflare-pages-vs-vercel-vs-netlify`, `macmyths.com/best-free-website-hosting-compared-2026/`
- Harga domain `.id`, `.my.id`, `.web.id`, `.com` di registrar Indonesia: `whtop.com/id/plans/idcloudhost.com/105648`, `whtop.com/id/plans/domainesia.com/105653`, `hostinger.com/id/domain`
- Analitik: `cloudzy.com/blog/umami-review/`, `loopwerk.io/articles/2026/umami-vs-plausible`
