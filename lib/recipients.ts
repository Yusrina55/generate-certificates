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

// Mengubah input seperti "1", "1-5", atau "1-3, 8" menjadi kumpulan indeks (dimulai dari 0)
export function parsePageRange(
  input: string,
  totalCount: number
): { indices: Set<number>; error: string | null } {
  const indices = new Set<number>();
  const trimmed = input.trim();

  if (!trimmed || totalCount === 0) {
    return { indices, error: null };
  }

  const parts = trimmed.split(",");

  for (const rawPart of parts) {
    const part = rawPart.trim();
    if (!part) continue;

    // Cek apakah formatnya rentang (contoh: "1-5") atau angka tunggal (contoh: "3")
    if (part.includes("-")) {
      const [startStr, endStr, ...extra] = part.split("-");
      const start = Number(startStr.trim());
      const end = Number(endStr.trim());

      if (
        extra.length > 0 ||
        !Number.isInteger(start) ||
        !Number.isInteger(end) ||
        start < 1 ||
        end < 1
      ) {
        return { indices: new Set(), error: `Rentang tidak dikenali: "${part}"` };
      }

      // Jika user menulis terbalik seperti "5-2", balik otomatis menjadi "2-5"
      const min = Math.min(start, end);
      const max = Math.min(Math.max(start, end), totalCount);

      for (let page = min; page <= max; page++) {
        indices.add(page - 1); // Simpan sebagai indeks 0-based
      }
    } else {
      const page = Number(part);
      if (!Number.isInteger(page) || page < 1) {
        return { indices: new Set(), error: `Nomor tidak dikenali: "${part}"` };
      }
      if (page <= totalCount) {
        indices.add(page - 1);
      }
    }
  }

  return { indices, error: null };
}