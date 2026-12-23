// 1. Cetakan (Type) untuk setiap satu orang penerima
export interface Recipient {
  id: string;
  rowIndex: number; // Nomor baris asli (1, 2, 3...) untuk laporan jika ada error
  values: Record<string, string>; // Contoh: { Nama: "Budi Santoso", Instansi: "ITB" }
  selected: boolean;
}

// 2. Fungsi pembersih teks nama kotor (sesuai kasus D6 di PRD)
export function normalizeName(raw: string): string {
  return raw
    .replace(/\u00A0/g, " ")      // Ganti non-breaking space (sering muncul dari copy web/Word) jadi spasi biasa
    .replace(/\u200B/g, "")       // Hapus karakter tak terlihat (zero-width space)
    .replace(/\s+/g, " ")         // Rapatkan spasi ganda/tab menjadi satu spasi
    .trim();                      // Buang spasi di ujung kiri dan kanan
}

// 3. Fungsi pengubah teks multi-baris (dari Textarea) menjadi daftar Recipient[]
export function parseManualNames(text: string): {
  recipients: Recipient[];
  skippedEmptyCount: number;
} {
  const lines = text.split(/\r?\n/); // Pecah berdasarkan tombol Enter (mendukung Windows \r\n & Mac/Linux \n)
  const recipients: Recipient[] = [];
  let skippedEmptyCount = 0;

  lines.forEach((line, index) => {
    const cleanName = normalizeName(line);

    if (!cleanName) {
      // Baris kosong tidak boleh jadi sertifikat kosong! Kita catat saja jumlahnya
      skippedEmptyCount++;
      return;
    }

    recipients.push({
      id: `manual-${index + 1}`,
      rowIndex: index + 1,
      values: { Nama: cleanName },
      selected: true,
    });
  });

  return { recipients, skippedEmptyCount };
}