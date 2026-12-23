# Design Guide: Certify

Dokumen pendamping `prd.md`. Berisi arah desain, token, aturan layout, dan spesifikasi komponen. Jika ada keputusan baru yang tidak tercantum di sini, tambahkan ke dokumen ini terlebih dahulu, baru dibuat di kode.

| | |
|---|---|
| Status | v1.0 (diselaraskan setelah grill-me arsitektur & desain) |
| Tanggal | 18 November 2026 |
| Tema warna | Biru (struktur dan aksi) + oranye (satu momen aksi akhir) |
| Acuan | Prinsip Apple Human Interface Guidelines (HIG), diterjemahkan ke web |

---

## 1. Arah desain

**Subjek.** Alat kerja untuk panitia dan admin yang ingin menyelesaikan tugas berulang dengan cepat dan tanpa salah.

**Tugas utama.** Menempatkan teks di atas desain sertifikat dengan tepat, memastikan semua nama muat, lalu mengunduh.

**Konsep: kertas di atas meja kerja.** Sertifikat adalah pusat perhatian: sehelai kertas dengan bayangan lembut di atas permukaan abu kebiruan yang tenang. Semua kontrol berada di panel samping yang netral dan menepi. Pengguna selalu melihat hasil langsung, kontrol hanya sarana.

**Karakter.** Tenang, presisi, tanpa hiasan. Terasa seperti alat ukur yang rapi, bukan situs pemasaran.

**Satu hal yang berani.** Kertas sertifikat di panggung preview (satu-satunya objek dengan bayangan dan kedalaman di halaman) dan satu tombol oranye untuk mengunduh. Sisanya dibuat sengaja diam.

---

## 2. Prinsip HCI dari Apple HIG dan wujudnya di produk ini

| Prinsip HIG | Wujud di Certify |
|---|---|
| **Clarity** (jelas) | Teks minimal 14 px untuk isi, 12 px hanya untuk keterangan. Ikon dengan label. Satu aksi utama per area. |
| **Deference** (konten di depan, UI menepi) | Preview sertifikat menempati ruang terbesar. Kontrol tidak pernah menutupi preview. Warna UI netral agar warna desain pengguna tidak terganggu. |
| **Depth** (lapisan bermakna) | Bayangan hanya untuk benda yang melayang atau menjadi fokus: kertas sertifikat, popover, dialog. Kartu dan panel datar. |
| **Direct manipulation** (manipulasi langsung) | Geser slider, teks bergerak seketika. Teks yang sedang diedit diberi garis tepi di preview. Geser langsung di kanvas masuk P1. |
| **Feedback** (umpan balik) | Setiap aksi merespons dalam 100 ms. Progres ekspor determinate ("37 dari 142"). Hasil diringkas di akhir. |
| **User control** (kendali pengguna) | Proses panjang bisa **Batal**. Penghapusan punya **Urungkan**. Tidak ada aksi otomatis tanpa pemberitahuan. |
| **Consistency** (konsisten) | Teks nama dan teks tambahan memakai satu komponen yang sama. Satu istilah untuk satu hal (lihat glosarium, bagian 12). |
| **Progressive disclosure** (ungkap bertahap) | Pengaturan jarang dipakai (lebar maksimum, kualitas JPG) ada di bagian **Lanjutan** yang bisa dilipat. |
| **Accessibility** (aksesibel) | Target sentuh 44x44 px, kontras AA, keyboard penuh, `prefers-reduced-motion` dihormati, ukuran teks mengikuti pengaturan browser. |
| **Aesthetic integrity** (tampilan sesuai tugas) | Alat kerja yang serius tetapi ramah. Tanpa dekorasi pemasaran di area alat. |

Catatan: tabel ini merangkum prinsip HIG sebagaimana umum dikenal. Sebelum finalisasi, baca halaman resmi di `developer.apple.com/design/human-interface-guidelines` dan cocokkan istilahnya, karena Apple memperbarui panduannya secara berkala.

---

## 3. Daftar periksa anti "AI slop"

Gunakan sebagai tinjauan setiap kali selesai membuat halaman atau komponen.

**Jangan:**
- Gradien ungu-biru, gradien sebagai latar atau teks, kilau (glow) pada tombol.
- Semua konten dipotong menjadi kartu identik dengan radius sama dan bayangan abu yang sama. Pakai hierarki bentuk (bagian 7).
- Label huruf kapital berjarak lebar di atas setiap judul (eyebrow).
- Satu kata di dalam judul diberi warna atau miring sebagai penekanan.
- Penomoran bergaya `01 / 02 / 03` pada konten yang bukan urutan. (Empat langkah di panel ini memang urutan, jadi boleh bernomor.)
- Tanda panah `→` ditempel di semua tombol dan tautan.
- Emoji sebagai ikon, atau hiasan seperti ✨.
- Baris keterangan berpemisah titik tengah (`A · B · C`) sebagai pengisi.
- Animasi masuk geser-naik di setiap bagian, atau hover transisi di setiap kartu.
- Ilustrasi stok, foto orang tertawa memegang laptop, tiga kolom ikon fitur di atas lipatan.
- Teks contoh Lorem ipsum atau salinan generik ("Tingkatkan produktivitas Anda").
- Tinted near-black (`#0B0B0B`, `#111`) sebagai pengganti hitam pada tema terang tanpa alasan.
- Krem hangat dengan aksen terakota (`#D97757`), serta latar hitam dengan satu aksen hijau neon. Dua kombinasi ini sudah terlalu umum.

**Lakukan:**
- Pakai konten nyata dari produk (nama peserta, nomor sertifikat, pesan error yang sebenarnya) di setiap mockup.
- Biarkan hierarki dibentuk oleh ukuran, bobot, dan jarak, bukan warna.
- Kurangi satu aksesori sebelum selesai: hapus satu dekorasi yang tidak membawa informasi.
- Setiap garis, nomor, atau pembatas harus membawa makna (urutan, pengelompokan, status).
- Salinan ditulis dari sudut pandang pengguna, dengan kata kerja aktif (bagian 12).

---

## 4. Warna

### 4.1 Proporsi

Sekitar **60% netral, 30% biru, 10% oranye** per layar. Oranye muncul paling banyak di satu tempat.

### 4.2 Token (mode terang)

**Biru** (struktur, tautan, kontrol, fokus)

| Token | Hex | Penggunaan |
|---|---|---|
| `--blue-50` | `#EAF2FF` | Latar tombol sekunder, area pilih, dropzone |
| `--blue-100` | `#D4E4FF` | Hover latar sekunder, dropzone saat file di atasnya |
| `--blue-200` | `#A9C8FF` | Garis tepi dropzone, garis pada area biru |
| `--blue-500` | `#2F7BF5` | Isi slider, cincin fokus, indikator non-teks |
| `--blue-600` | `#0A5CCC` | **Primer:** tombol utama, tautan, teks biru |
| `--blue-700` | `#084BA6` | Hover tombol primer |
| `--blue-800` | `#063A82` | Ditekan (pressed) |

**Oranye** (aksi akhir dan penanda elemen aktif)

| Token | Hex | Penggunaan |
|---|---|---|
| `--orange-50` | `#FFF3E6` | Latar lembut penanda aktif (jarang) |
| `--orange-100` | `#FFE2C2` | Hover latar lembut |
| `--orange-500` | `#FF8A1F` | **Isi** tombol Unduh, garis tepi teks aktif di preview, isi progres |
| `--orange-600` | `#EE7600` | Hover tombol oranye |
| `--orange-700` | `#D66900` | Ditekan (pressed) |
| `--orange-text` | `#B84A00` | Teks atau ikon oranye di atas putih |

**Netral**

| Token | Hex | Penggunaan |
|---|---|---|
| `--bg` | `#F5F5F7` | Latar halaman |
| `--surface` | `#FFFFFF` | Panel, input, dialog |
| `--surface-2` | `#FBFBFD` | Area cekung (isi tabel, textarea) |
| `--stage` | `#E3E6EB` | Panggung preview (meja kerja, sedikit kebiruan agar selaras) |
| `--ink` | `#1D1D1F` | Teks utama |
| `--ink-2` | `#6E6E73` | Teks sekunder, keterangan |
| `--ink-3` | `#8E8E93` | Placeholder dan elemen nonaktif saja |
| `--line` | `#D2D2D7` | Garis tepi kontrol |
| `--line-soft` | `#E8E8ED` | Pemisah di dalam daftar |

**Semantik**

| Token | Teks/ikon | Latar | Catatan |
|---|---|---|---|
| Sukses | `#1A7F37` | `#E6F4EA` | Selesai, valid |
| Galat | `#D70015` | `#FFECEE` | Gagal, tidak valid |
| Peringatan | `#8A5A00` | `#FFF6D6` | Selalu dengan ikon segitiga. Sengaja kuning-amber agar tidak tertukar dengan oranye merek |
| Info | `#0A5CCC` | `#EAF2FF` | Catatan netral |

### 4.3 Kontras

Perhitungan perkiraan terhadap latar putih; **verifikasi ulang dengan alat kontras** sebelum rilis.

| Pasangan | Rasio | Aturan |
|---|---|---|
| `--ink` di atas putih | sekitar 16:1 | Aman untuk semua teks |
| `--ink-2` di atas putih | sekitar 5,1:1 | Aman untuk teks kecil |
| `--blue-600` di atas putih (dan putih di atas biru) | sekitar 6,1:1 | Aman untuk teks dan tombol |
| `--blue-500` di atas putih | sekitar 4:1 | **Hanya** untuk elemen non-teks (isi slider, cincin fokus) |
| `--orange-text` di atas putih | sekitar 5,2:1 | Satu-satunya oranye untuk teks di atas putih |
| `--ink` di atas `--orange-500` | sekitar 7:1 | Teks tombol oranye memakai **ink gelap**, bukan putih |
| `--ink-3` di atas putih | sekitar 3,3:1 | Tidak boleh untuk teks yang harus dibaca |

**Aturan keras:** putih di atas oranye `--orange-500` tidak boleh dipakai (kontras terlalu rendah). Oranye murni tidak boleh jadi warna teks di atas putih; gunakan `--orange-text`.

### 4.4 Aturan penggunaan oranye

Oranye hanya muncul di tiga tempat:
1. Tombol **Unduh N sertifikat** (satu per layar).
2. Garis tepi dan label teks yang sedang diedit di preview.
3. Isi batang progres ekspor (melanjutkan aksi yang dipicu tombol oranye).

Selain itu tidak ada oranye: bukan di tautan, ikon, lencana, atau judul.

### 4.5 Mode gelap (P1)

Token disiapkan sekarang agar kode tidak perlu ditulis ulang. Kontras belum diverifikasi.

| Token | Nilai gelap |
|---|---|
| `--bg` | `#111214` |
| `--surface` | `#1C1C1E` |
| `--surface-2` | `#2C2C2E` |
| `--stage` | `#0B0C0E` |
| `--ink` | `#F5F5F7` |
| `--ink-2` | `#A1A1A6` |
| `--line` | `#38383A` |
| `--blue-600` (primer) | `#4C8DFF` |
| `--orange-500` | `#FF9A3D` |

---

## 5. Tipografi

### 5.1 Font

**Plus Jakarta Sans** (variable, bobot 400 sampai 800, lisensi OFL, dirancang oleh Tokotype di Indonesia), di-host sendiri lewat `next/font`.

Alasan: huruf sans geometris-humanis yang bersih dan hangat, dekat nuansanya dengan font sistem Apple, mendukung Latin dan Latin-extended untuk nama Indonesia, bukan Inter yang menjadi pilihan bawaan banyak antarmuka. Font sistem Apple (SF) tidak boleh di-embed di web, jadi kita memakai satu font yang sama di semua perangkat agar pengalaman dan lebar teks konsisten.

```css
--font-ui: "Plus Jakarta Sans", system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;
```

Satu keluarga untuk semua. Hierarki dibangun dari ukuran dan bobot.

### 5.2 Skala

| Peran | Ukuran / tinggi baris | Bobot | Jarak huruf | Dipakai untuk |
|---|---|---|---|---|
| Display | 40 / 46 (mobile 30 / 36) | 700 | -0,025em | Judul halaman satu-satunya |
| Title 1 | 28 / 34 | 700 | -0,02em | Judul bagian konten (cara pakai, FAQ) |
| Title 2 | 20 / 26 | 600 | -0,01em | Judul langkah di panel, judul dialog |
| Headline | 16 / 22 | 600 | 0 | Judul grup, label tombol besar |
| Body | 16 / 24 | 400 | 0 | Teks isi, input |
| Control | 15 / 20 | 500 | 0 | Label kontrol, tombol |
| Subhead | 14 / 20 | 400 | 0 | Teks bantu, keterangan |
| Footnote | 13 / 18 | 400 | 0 | Catatan kecil, pesan validasi |
| Caption | 12 / 16 | 500 | 0 | Penanda di preview. **Tidak boleh lebih kecil.** |

### 5.3 Aturan

- Kalimat huruf kecil di awal (sentence case) di mana pun. **Tidak ada huruf kapital semua** untuk label.
- Panjang baris isi maksimal 65 karakter.
- `<input>` dan `<textarea>` memakai **16 px atau lebih**. Di bawah itu, Safari iOS akan memperbesar halaman saat fokus.
- Angka yang berubah (nilai slider, hitungan) memakai angka tabular (`font-variant-numeric: tabular-nums`) agar tidak bergoyang. Periksa apakah font mendukung; jika tidak, tampilkan dalam kolom berlebar tetap.
- Maksimal dua bobot pada satu tampilan (misalnya 400 dan 600).
- Ukuran dalam `rem`, bukan `px` tetap, agar mengikuti pengaturan ukuran teks pengguna.

---

## 6. Layout

### 6.1 Titik putus dan ruang

| Titik putus | Lebar | Susunan |
|---|---|---|
| Mobile | kurang dari 768 px | Satu kolom; preview menempel di atas |
| Tablet | 768 sampai 1023 px | Satu kolom; preview menempel di atas dengan tinggi lebih besar |
| Desktop | 1024 px ke atas | Dua kolom: panel kontrol 440 px + panggung preview fleksibel |
| Lebar maksimum isi | 1280 px | Dipusatkan |

**Skala jarak (kelipatan 4):** 4, 8, 12, 16, 20, 24, 32, 40, 48, 64. Jarak antar langkah di panel 24. Jarak di dalam grup 12 sampai 16. Margin halaman 16 (mobile), 24 (tablet), 32 (desktop).

### 6.2 Wireframe desktop

```
+------------------------------------------------------------------+
| Certify                                                   Panduan |  header 56 px, tembus pandang
+------------------------------------------------------------------+
|  Buat sertifikat massal dari daftar nama                          |  Display
|  Unggah desain, tempel nama, unduh ZIP. Tanpa akun.               |  Body, ink-2
|                                                                   |
|  +-- Panel kontrol, 440 px ---+   +-- Panggung preview ---------+ |
|  | (1) Desain sertifikat      |   |  menempel (sticky) di atas  | |
|  |     [info file]  [Ganti]   |   |                             | |
|  | (2) Penerima               |   |   +---------------------+   | |
|  |     [Ketik | Excel]        |   |   |                     |   | |
|  |     [Semua | Sebagian]     |   |   |   Budi Santoso      |   | |
|  | (3) Teks                   |   |   |   No. 001/2026      |   | |
|  |     Nama          v        |   |   +---------------------+   | |
|  |     Nomor sertif. >        |   |   <  Budi Santoso (1/142) > | |
|  |     + Tambah teks          |   |   [Nama terpanjang]  [Pas]  | |
|  | (4) Unduh                  |   |                             | |
|  |     [PDF | PNG | JPG]      |   +-----------------------------+ |
|  |     [ Unduh 142 sertifikat]|                                    |
|  +----------------------------+                                    |
+------------------------------------------------------------------+
|  Cara kerja     Tanya jawab     Privasi   (konten statis, SEO)    |
+------------------------------------------------------------------+
```

### 6.3 Wireframe mobile

```
+------------------------+
| Certify                |
+------------------------+
| +--------------------+ |  menempel, tinggi maks 34vh
| |   Budi Santoso     | |  ketuk = layar penuh
| +--------------------+ |
| <  Budi (1/142)      > |
+------------------------+
| (1) Desain sertifikat  |
| (2) Penerima           |
| (3) Teks               |
| (4) Unduh              |
|                        |
+------------------------+
| [ Unduh 142 sertifikat ]|  bilah bawah menempel, safe-area
+------------------------+
```

### 6.4 Aturan layout

- **Rata kiri** untuk panel kontrol dan semua teks isi. Hanya preview dan keadaan kosong yang dipusatkan.
- **Empat langkah bernomor** karena memang urutan. Nomor di dalam lingkaran 24 px (`--blue-50` latar, `--blue-600` angka). Langkah selesai menampilkan tanda centang biru. Langkah belum terpenuhi tetap bisa dibuka (tidak dikunci), hanya diberi keterangan apa yang masih dibutuhkan.
- Judul langkah memakai Title 2. Tidak ada eyebrow di atas judul.
- Panel kontrol **datar**: pembatas berupa garis `--line-soft`, bukan kartu bayangan.
- Panggung preview menempel (`position: sticky; top: 72px`) agar tetap terlihat saat panel di-scroll.
- Di mobile, tombol **Unduh** menempel di bawah hanya setelah syarat minimal terpenuhi (ada desain dan penerima).
- Area kosong adalah undangan bertindak: dropzone besar di panggung, bukan ilustrasi.

### 6.5 Header

Tinggi 56 px. Latar `rgba(255,255,255,0.72)` dengan `backdrop-filter: blur(20px) saturate(180%)` (satu-satunya tempat efek blur dipakai), garis bawah 1 px `--line-soft`. Isi: nama produk di kiri (Headline, bukan logo ilustratif), satu tautan "Panduan" di kanan. Tidak ada tombol Daftar atau Masuk.

---

## 7. Bentuk, garis, dan kedalaman

### 7.1 Radius (berjenjang menurut peran)

| Peran | Radius |
|---|---|
| Chip, penanda kecil | 8 px |
| Kontrol (tombol, input, segmen) | 10 px |
| Grup, alert, dropzone | 14 px |
| Dialog, panggung preview | 20 px |
| Kertas sertifikat di preview | 2 px (kertas tidak membulat) |

Jangan memakai satu radius untuk semuanya. Elemen yang lebih besar dan lebih jarang dipakai mendapat radius lebih besar.

### 7.2 Garis

Garis tepi 1 px. Kontrol: `--line`. Pemisah di dalam daftar: `--line-soft`. Fokus menggantikan garis tepi dengan `--blue-600` ditambah cincin.

### 7.3 Bayangan

| Elemen | Bayangan |
|---|---|
| Kertas sertifikat | `0 1px 2px rgba(0,0,0,.08), 0 8px 24px rgba(0,0,0,.10)` |
| Popover (pemilih warna, daftar font) | `0 4px 16px rgba(0,0,0,.12)` |
| Dialog | `0 12px 40px rgba(0,0,0,.18)` + lapisan gelap `rgba(0,0,0,.35)` |
| Panel, kartu, tombol, input | **tidak ada** |

---

## 8. Komponen

Semua komponen memiliki keadaan: **default, hover, pressed, focus-visible, disabled, loading, error** (jika relevan). Dokumentasikan tiap keadaan di kode (Storybook atau halaman `/dev/components`).

### 8.1 Tombol

| Varian | Tampilan | Dipakai untuk |
|---|---|---|
| Primer | Latar `--blue-600`, teks putih | Aksi utama di tiap langkah (mis. **Pilih file**) |
| **Aksen** | Latar `--orange-500`, teks `--ink` | **Hanya Unduh N sertifikat** |
| Sekunder | Latar `--blue-50`, teks `--blue-600` | Aksi pendukung (mis. **Tambah teks**) |
| Polos | Tanpa latar, teks `--blue-600` | Aksi tersier (mis. **Coba dengan contoh**) |
| Berbahaya | Tanpa latar, teks `#D70015` | **Hapus** |

| Ukuran | Tinggi | Padding | Catatan |
|---|---|---|---|
| Besar | 48 px | 0 24 px | Tombol Unduh |
| Standar | 44 px | 0 16 px | Bawaan |
| Kecil | 36 px | 0 12 px | Hanya di dalam baris padat; area sentuh tetap diperluas ke 44 px |

- Radius 10 px. Label 15/20, bobot 500 atau 600. Ikon 20 px di kiri label (opsional), jarak 8 px. Tanpa tanda panah di label.
- **Hover:** warna satu tingkat lebih gelap (`-700` untuk biru, `-600` untuk oranye).
- **Pressed:** satu tingkat lagi lebih gelap dan `transform: scale(0.98)` selama 100 ms.
- **Focus-visible:** cincin 3 px `rgba(47,123,245,.45)` dengan jarak 2 px dari tepi. Tombol oranye memakai cincin yang sama (biru), agar fokus tetap terlihat.
- **Disabled:** latar `--line-soft`, teks `--ink-3`, tanpa hover. **Wajib ada teks penjelas di dekatnya** ("Pilih minimal satu penerima").
- **Loading:** label diganti spinner 16 px + teks aksi ("Membuat 37 dari 142"). Lebar tombol tetap agar tidak melompat.
- Hanya **satu tombol aksen** dan **satu tombol primer paling menonjol** per area pandang.

### 8.2 Input teks dan textarea

- Tinggi 44 px (textarea minimal 3 baris), radius 10, garis `--line`, latar `--surface`, padding 0 12, teks 16 px.
- Label di atas (Control 15/500, `--ink`), tidak di dalam sebagai placeholder. Teks bantu di bawah (Footnote, `--ink-2`).
- Placeholder memakai `--ink-3` dan berupa contoh nyata ("Budi Santoso").
- **Fokus:** garis `--blue-600` + cincin 3 px `rgba(47,123,245,.25)`.
- **Galat:** garis `#D70015`, ikon dan pesan di bawah ("Rentang tidak dikenali: 10-"). Pesan menjelaskan cara memperbaiki, tidak hanya "tidak valid".
- Textarea nama: latar `--surface-2`, penghitung "N nama" di kanan bawah (Footnote).

### 8.3 Kontrol segmen

Untuk dua sampai empat pilihan yang saling eksklusif: **Ketik manual / Unggah Excel**, **Semua / Pilih sebagian**, **PDF / PNG / JPG**, **Kiri / Tengah / Kanan**.

- Tinggi 40 px, latar `--line-soft`, radius 10, padding 2 px. Segmen terpilih: latar putih, bayangan `0 1px 2px rgba(0,0,0,.12)`, teks `--ink` bobot 600. Tidak terpilih: teks `--ink-2`.
- Perpindahan dengan geser latar putih 180 ms.
- Akses: `role="radiogroup"`, panah kiri/kanan berpindah, setiap segmen minimal 44 px lebar sentuh.
- Untuk rata teks, gunakan ikon (rata kiri, tengah, kanan) dengan `aria-label` yang jelas.

### 8.4 Slider dengan input angka

Pola baris: `[Label]   [——o——————]   [ 52,5 % ]`

- Trek 4 px, `--line`; bagian terisi `--blue-500`. Thumb 24 px putih, garis 1 px `--line`, bayangan `0 1px 3px rgba(0,0,0,.25)`; area sentuh 44 px.
- Input angka di kanan (lebar 72 px, rata kanan, satuan `%` sebagai teks tetap), bisa diketik, panah atas/bawah mengubah.
- Keyboard pada slider: panah = 0,1; `Shift` + panah = 1; `PageUp/PageDown` = 5; `Home/End` = batas.
- Saat digerakkan, preview diperbarui seketika (tanpa transisi pada kanvas).
- Tersedia untuk: Posisi X, Posisi Y, Ukuran, Lebar maksimum.

### 8.5 Pemilih warna

- Pemicu: kotak 44x44, radius 10, garis `--line`, berisi warna terpilih dan kode hex di sampingnya.
- Popover (lebar 264): input hex (16 px) + 10 warna cepat ramah sertifikat: hitam `#1D1D1F`, biru tua `#14213D`, emas `#B8860B`, merah marun `#8B1E2D`, hijau tua `#1B4332`, coklat `#5C3D2E`, abu `#555B66`, putih `#FFFFFF`, dan dua slot warna terakhir yang dipakai (P1).
- Input hex divalidasi (3 atau 6 digit) dan dinormalkan ke `#RRGGBB`. Nilai tidak valid tidak mengubah warna dan menampilkan pesan.
- Sediakan input `type="color"` bawaan peramban sebagai pilihan **Pilih warna lain**.

### 8.6 Pemilih font

- Pemicu berbentuk input 44 px yang menampilkan nama font terpilih dalam fontnya sendiri.
- Daftar (popover, maks tinggi 6 baris, bisa di-scroll): tiap baris 52 px memuat contoh "Budi Santoso" 18 px dalam font tersebut dan nama font 13 px `--ink-2` di bawahnya.
- Keyboard: panah, ketik huruf awal untuk melompat, `Enter` memilih, `Esc` menutup.
- Font dimuat malas; baris menampilkan placeholder abu singkat sampai font siap.

### 8.7 Area unggah (dropzone)

Dalam keadaan kosong, **panggung preview itu sendiri adalah dropzone**.

- Garis putus 1,5 px `--blue-200`, latar `--blue-50` 50%, radius 14.
- Isi dipusatkan: ikon unggah gambar 32 px (`--blue-600`), judul "Tarik desain sertifikat ke sini" (Headline), keterangan "PNG, JPG, atau PDF, maksimal 20 MB" (Subhead), tombol **Pilih file** (primer) dan **Coba dengan contoh** (polos).
- Di bawahnya: "Filemu diproses di browser dan tidak pernah diunggah." (Footnote, `--ink-2`, dengan ikon gembok kecil).
- **Seret di atasnya:** garis jadi solid `--blue-500`, latar `--blue-100`, judul berubah menjadi "Lepaskan untuk mengunggah".
- **Setelah berisi:** dropzone digantikan preview. Di panel langkah 1 muncul baris info file: nama, dimensi, ukuran, tombol **Ganti desain**.

### 8.8 Tabel pratinjau Excel dan daftar pilihan penerima

- Tabel pratinjau: 5 baris pertama, header lengket, kolom nama disorot `--blue-50` dan diberi tanda "Kolom nama".
- Daftar pilihan: baris 44 px, checkbox visual 20 px dengan area sentuh 44 px, nomor baris (`--ink-3`, tabular), nama. Pemisah `--line-soft`. Tanpa zebra.
- Baris yang bermasalah (kosong atau kembar) memiliki ikon peringatan dan teks pendek.
- Bilah atas daftar menempel: pencarian (ikon kaca pembesar), input rentang, **Pilih semua**, **Kosongkan**, penghitung "12 dipilih".
- Virtualisasi untuk lebih dari 200 baris.

### 8.9 Akordeon teks (teks nama dan teks tambahan)

- Satu komponen untuk semua teks. Judul baris 52 px: nama teks (Headline), ringkasan isi (Subhead, `--ink-2`, mis. "Kolom: Nama Lengkap"), tanda panah buka/tutup.
- Membuka satu teks menjadikannya **teks aktif**: preview memberi garis tepi oranye dan label kecil dengan nama teks (Caption, latar `--orange-500`, teks `--ink`, radius 8).
- Isi akordeon:
  - Sumber isi: Teks tetap, Kolom Excel, atau Nomor urut (dilengkapi sakelar basis penomoran: **Ikuti urutan hasil** atau **Ikuti baris Excel**).
  - Posisi X dan Y (slider + input angka).
  - Ukuran font (slider + input angka).
  - Pilihan font dan sakelar **Tebal (Bold)** (aktif untuk font Serif & Sans, dinonaktifkan untuk font script).
  - Warna (pemilih warna popover + hex).
  - Rata teks (kiri, tengah, kanan).
  - Sakelar **Ubah ke Title Case** (mengubah teks sertifikat dan nama file ke format Kapital Tiap Kata yang rapi).
  - Bagian **Lanjutan** (bisa dilipat): lebar maksimum, sakelar kecilkan otomatis jika terlalu panjang, ukuran font minimum.
- Teks nama terbuka secara bawaan; teks nama tidak bisa dihapus. Teks tambahan punya tombol **Hapus** (berbahaya) di bawah dengan **Urungkan** di toast.
- **Tambah teks** (tombol sekunder) berada di bawah daftar; menjadi nonaktif pada 10 teks dengan keterangan "Maksimal 10 teks".

### 8.10 Panggung preview

- Panggung: latar `--stage`, radius 20, padding 24. Kertas sertifikat dipasang dengan skala "pas", bayangan lihat bagian 7.3.
- Bilah kontrol di **bawah** kertas (tidak menutupi): tombol sebelumnya `<`, nama penerima + "(1/142)" yang dapat diklik untuk membuka daftar, tombol berikutnya `>`, **Nama terpanjang**, **Pas** (sesuaikan ukuran).
- Teks aktif: garis tepi 1,5 px `--orange-500` dan label nama. Garis ini hanya muncul di layar, tidak masuk ke hasil.
- Saat font atau desain belum siap: kerangka abu berdenyut halus; jangan tampilkan font cadangan tanpa penanda.
- Preview tidak punya transisi pada perubahan; perubahan harus terasa seketika.

### 8.11 Alert dan panel "Periksa sebelum unduh"

- Banner satu baris sampai tiga baris: ikon 20 px di kiri, judul 14/600, isi 14/400, radius 14, tanpa garis tepi, latar sesuai semantik (bagian 4.2).
- Peringatan dan galat di panel **Periksa sebelum unduh** dapat diklik untuk melompat ke penerima terkait.
- Galat memakai `role="alert"`; info dan peringatan memakai `role="status"`.
- Pesan persisten tidak memakai toast.

### 8.12 Dialog progres ekspor

- Dialog 420 px, radius 20, lapisan gelap di belakang.
- Judul "Membuat sertifikat" (Title 2). Batang progres 8 px, radius 4, trek `--line-soft`, isi `--orange-500`. Teks "37 dari 142" (Body, tabular) di bawahnya.
- Tombol **Batal** (sekunder). Teks bantu: "Biarkan tab ini terbuka sampai selesai."
- Selesai: ikon centang sukses, ringkasan ("139 berhasil, 3 perlu diperiksa"), daftar singkat yang bisa dibuka, tombol **Unduh lagi** (primer) dan **Tutup** (polos).
- Fokus dipindah ke dialog saat dibuka dan dikembalikan ke tombol Unduh saat ditutup. `Esc` sama dengan **Batal** selama proses berjalan, dengan konfirmasi singkat.

### 8.13 Toast

Hanya untuk konfirmasi singkat: "Desain diganti", "Teks dihapus" + **Urungkan**, "ZIP diunduh". Bawah tengah di desktop, atas di mobile. 4 detik, jeda saat dihover atau difokus. `role="status"`.

### 8.14 Ikon

Lucide (garis 1,75 px, ukuran 20 px, sudut membulat), warna `--ink-2` secara bawaan. Selalu ditemani label atau `aria-label`. Tidak ada emoji. Daftar awal: `image-up`, `file-spreadsheet`, `type`, `plus`, `trash-2`, `chevron-left`, `chevron-right`, `chevron-down`, `align-left`, `align-center`, `align-right`, `lock`, `triangle-alert`, `circle-check`, `download`, `x`.

---

## 9. Keadaan dan umpan balik

| Keadaan | Perilaku |
|---|---|
| Kosong (belum ada desain) | Panggung = dropzone; langkah 2 sampai 4 tetap bisa dibuka dan menampilkan apa yang dibutuhkan |
| Memuat (decode PDF, baca Excel) | Spinner 16 px + teks ("Membaca Excel…"); skeleton pada preview |
| Berhasil | Ringkasan hasil di tempat (mis. "142 nama terbaca, 3 baris kosong dilewati") |
| Peringatan | Banner kuning-amber dengan tindakan yang bisa dilakukan |
| Galat | Banner merah + cara memperbaiki; fokus tidak dicuri |
| Ditolak | Tombol nonaktif disertai alasan |

---

## 10. Gerak

- Gerak hanya menjawab aksi pengguna (membuka, menutup, mengonfirmasi). Tanpa animasi masuk otomatis di bagian halaman, tanpa paralaks, tanpa animasi dekoratif.
- Durasi: tekan 100 ms; buka/tutup akordeon 200 ms; dialog 240 ms; perpindahan segmen 180 ms.
- Easing: `cubic-bezier(0.2, 0, 0, 1)` (keluar cepat, berhenti halus).
- `@media (prefers-reduced-motion: reduce)`: matikan transformasi dan geser; sisakan perubahan opasitas.
- **Kanvas preview tidak dianimasikan.** Slider harus terasa tanpa jeda.

---

## 11. Aksesibilitas (wajib sebelum rilis)

- Semua kontrol bisa dioperasikan dengan keyboard; urutan tab mengikuti urutan visual.
- `:focus-visible` selalu terlihat (cincin biru 3 px). Jangan pernah `outline: none` tanpa pengganti.
- Target sentuh minimal 44x44 px, jarak antar target minimal 8 px.
- Kontras teks 4,5:1 (3:1 untuk teks besar dan komponen non-teks).
- Warna tidak pernah menjadi satu-satunya pembeda: galat selalu berikon + teks, langkah selesai berikon centang.
- Kanvas preview diberi `role="img"` dengan `aria-label` yang diperbarui ("Pratinjau sertifikat untuk Budi Santoso, 1 dari 142").
- Pesan status dan galat diumumkan lewat `aria-live`.
- Dialog menjebak fokus dan mengembalikannya saat ditutup.
- Ukuran teks dalam `rem` dan tata letak tetap bisa dipakai pada zoom 200%.
- Setiap `input` punya `label` yang terhubung.

---

## 12. Suara dan salinan

**Nada.** Ramah, lugas, seperti rekan yang membantu. Menyapa dengan "kamu". Kalimat huruf kecil di awal. Tidak ada "Oops!", tanda seru berlebihan, atau permintaan maaf pada pesan galat.

**Aturan.**
- Tombol menyebut hasil aksinya: **Unduh 142 sertifikat**, bukan "Kirim" atau "Proses".
- Satu hal punya satu nama di seluruh produk (glosarium di bawah). Tombol "Unduh" menghasilkan toast "ZIP diunduh", bukan "File disimpan".
- Galat menjelaskan apa yang terjadi dan cara memperbaikinya.
- Keadaan kosong mengajak bertindak.

**Glosarium**

| Gunakan | Hindari |
|---|---|
| Desain sertifikat | Template (di antarmuka) |
| Penerima | Peserta, recipient, user |
| Teks nama | Field nama |
| Teks tambahan | Custom field, elemen tambahan |
| Unduh | Download, ekspor (di tombol) |
| ZIP | Arsip, paket |

**Contoh salinan**

| Konteks | Salinan |
|---|---|
| Judul halaman | Buat sertifikat massal dari daftar nama |
| Sub judul | Unggah desain, tempel nama, unduh ZIP. Tanpa akun. |
| Keadaan kosong | Tarik desain sertifikat ke sini |
| Privasi | Filemu diproses di browser dan tidak pernah diunggah. |
| Format ditolak | Format belum didukung. Ekspor desainmu dari Canva sebagai PNG atau PDF, lalu coba lagi. |
| File terlalu besar | Ukuran file melebihi 20 MB. Ekspor ulang dengan kualitas lebih rendah. |
| Excel terbaca | 142 nama terbaca, 3 baris kosong dilewati. |
| Nama terlalu panjang | 3 nama terlalu panjang untuk area ini dan diperkecil sampai ukuran minimum. Periksa lewat Nama terpanjang. |
| Karakter tidak didukung | Font ini tidak punya karakter pada 2 nama. Pilih font lain atau ganti karakternya. |
| Tombol nonaktif | Pilih minimal satu penerima untuk mengunduh. |
| Progres | Membuat 37 dari 142 |
| Selesai | 139 sertifikat berhasil dibuat. 3 perlu diperiksa. |
| Gagal | Sertifikat untuk baris 12 tidak bisa dibuat karena karakter tidak didukung. |

---

## 13. Token CSS

```css
:root {
  /* biru */
  --blue-50: #EAF2FF;  --blue-100: #D4E4FF;  --blue-200: #A9C8FF;
  --blue-500: #2F7BF5; --blue-600: #0A5CCC;  --blue-700: #084BA6;  --blue-800: #063A82;
  /* oranye */
  --orange-50: #FFF3E6;  --orange-100: #FFE2C2;  --orange-500: #FF8A1F;
  --orange-600: #EE7600; --orange-700: #D66900;  --orange-text: #B84A00;
  /* netral */
  --bg: #F5F5F7;  --surface: #FFFFFF;  --surface-2: #FBFBFD;  --stage: #E3E6EB;
  --ink: #1D1D1F; --ink-2: #6E6E73;    --ink-3: #8E8E93;
  --line: #D2D2D7; --line-soft: #E8E8ED;
  /* semantik */
  --success: #1A7F37; --success-bg: #E6F4EA;
  --error: #D70015;   --error-bg: #FFECEE;
  --warning: #8A5A00; --warning-bg: #FFF6D6;
  /* bentuk */
  --r-chip: 8px; --r-control: 10px; --r-group: 14px; --r-dialog: 20px;
  /* gerak */
  --ease: cubic-bezier(0.2, 0, 0, 1);
  /* font */
  --font-ui: "Plus Jakarta Sans", system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;
}

:focus-visible { outline: 3px solid rgba(47, 123, 245, .45); outline-offset: 2px; }

@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after { transition-duration: .01ms !important; animation-duration: .01ms !important; }
}
```

Petakan token ini ke tema Tailwind (mis. `bg-surface`, `text-ink-2`, `border-line`) agar kelas utilitas membaca nama peran, bukan angka warna acak. Cek sintaks konfigurasi pada versi Tailwind yang dipakai, karena cara mendefinisikan tema berbeda antarversi.

---

## 14. Daftar periksa desain sebelum rilis

**Visual**
- [ ] Hanya satu tombol oranye per layar, dan itu tombol Unduh.
- [ ] Tidak ada gradien, kilau, emoji, atau ilustrasi stok.
- [ ] Radius mengikuti jenjang (8 / 10 / 14 / 20), tidak satu angka untuk semua.
- [ ] Bayangan hanya pada kertas, popover, dan dialog.
- [ ] Maksimal dua bobot huruf per tampilan; tidak ada huruf kapital semua.
- [ ] Semua mockup memakai konten nyata (nama, nomor, pesan galat sebenarnya).

**Interaksi**
- [ ] Preview berubah seketika saat slider digeser.
- [ ] Setiap aksi punya umpan balik dalam 100 ms.
- [ ] Proses panjang punya progres determinate dan tombol Batal.
- [ ] Penghapusan punya Urungkan.
- [ ] Tombol nonaktif selalu disertai alasan.

**Aksesibilitas**
- [ ] Keyboard penuh dan fokus selalu terlihat.
- [ ] Kontras AA (cek ulang dengan alat).
- [ ] Target sentuh 44x44.
- [ ] `prefers-reduced-motion` diuji.
- [ ] Diuji dengan zoom 200% dan satu pembaca layar.

**Perangkat**
- [ ] Mobile 360 px, tablet 768 px, desktop 1440 px.
- [ ] Input 16 px di iOS (tanpa zoom otomatis).
- [ ] Bilah Unduh bawah di mobile menghormati safe-area.

**Uji lima detik.** Tunjukkan halaman ke seseorang selama lima detik, lalu tanya: "Ini untuk apa, dan apa yang harus dilakukan pertama?" Jika jawabannya tidak jelas, sederhanakan sebelum menambah apa pun.
