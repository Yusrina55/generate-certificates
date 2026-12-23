import { normalizeName, type Recipient } from "@/lib/recipients";

export interface SheetMatrix {
  name: string;
  rows: string[][]; // Matriks 2D: rows[baris][kolom]
}

export interface ParsedWorkbook {
  fileName: string;
  sheets: SheetMatrix[];
}

export interface ExcelColumn {
  index: number;
  label: string;
}

const MAX_SIZE_BYTES = 10 * 1024 * 1024; // Maksimal 10 MB

// Mengubah angka indeks kolom (0, 1, 2) menjadi huruf (A, B, C)
function toColumnLetter(index: number): string {
  let letter = "";
  let n = index;
  while (n >= 0) {
    letter = String.fromCharCode((n % 26) + 65) + letter;
    n = Math.floor(n / 26) - 1;
  }
  return letter;
}

// 1. Baca file Excel/CSV sekali saja menjadi Matriks 2D
export async function readExcelFile(file: File): Promise<ParsedWorkbook> {
  if (file.size > MAX_SIZE_BYTES) {
    throw new Error("Ukuran file melebihi batas maksimal 5 MB.");
  }

  // Dynamic import agar library berat ini hanya dimuat di browser saat dibutuhkan
  const XLSX = await import("xlsx");
  const buffer = await file.arrayBuffer();
  const workbook = XLSX.read(buffer, { type: "array" });

  const sheets: SheetMatrix[] = workbook.SheetNames.map((name) => {
    const sheet = workbook.Sheets[name];

    // header: 1 -> hasil berupa array 2D string[][]
    // raw: false -> tanggal/angka dibaca sesuai teks yang terlihat di Excel (bukan 45231)
    // defval: "" -> sel kosong jadi string kosong "", bukan undefined
    const rawRows = XLSX.utils.sheet_to_json<unknown[]>(sheet, {
      header: 1,
      raw: false,
      defval: "",
    });

    const cleanRows = rawRows.map((row) =>
      Array.isArray(row) ? row.map((cell) => normalizeName(String(cell ?? ""))) : []
    );

    return { name, rows: cleanRows };
  });

  if (sheets.length === 0) {
    throw new Error("File Excel tidak memiliki sheet yang bisa dibaca.");
  }

  return { fileName: file.name, sheets };
}

// 2. Ekstrak daftar kolom & daftar penerima berdasarkan checkbox header dan pilihan kolom
export function extractRecipientsFromMatrix(
  rows: string[][],
  hasHeader: boolean,
  preferredColIndex: number | null
): {
  columns: ExcelColumn[];
  selectedColIndex: number;
  recipients: Recipient[];
} {
  if (rows.length === 0) {
    return { columns: [], selectedColIndex: 0, recipients: [] };
  }

  const maxCols = Math.max(...rows.map((r) => r.length), 1);
  const firstRow = rows[0] ?? [];

  // Tentukan nama kolom: ambil dari baris 1 jika hasHeader=true, atau "Kolom A, B, C..." jika false
  const columns: ExcelColumn[] = Array.from({ length: maxCols }, (_, idx) => {
    const fallback = `Kolom ${toColumnLetter(idx)}`;
    if (!hasHeader) return { index: idx, label: fallback };
    const text = firstRow[idx]?.trim();
    return { index: idx, label: text || fallback };
  });

  // Tentukan kolom yang terpilih: pakai pilihan user, atau cari otomatis yang mengandung kata "nama"
  let selectedColIndex = 0;
  if (preferredColIndex !== null && preferredColIndex < columns.length) {
    selectedColIndex = preferredColIndex;
  } else if (hasHeader) {
    const autoMatch = columns.find((c) => /nama|name|peserta/i.test(c.label));
    selectedColIndex = autoMatch ? autoMatch.index : 0;
  }

  // Jika baris 1 adalah header, data peserta mulai dari indeks 1 (baris ke-2). Jika bukan, mulai dari 0.
  const startRow = hasHeader ? 1 : 0;
  const recipients: Recipient[] = [];

  for (let i = startRow; i < rows.length; i++) {
    const row = rows[i];
    const nameValue = row[selectedColIndex] ?? "";

    // Lewati baris yang kolom namanya kosong agar tidak membuat sertifikat kosong
    if (!nameValue) continue;

    const values: Record<string, string> = {};
    columns.forEach((col) => {
      values[col.label] = row[col.index] ?? "";
    });

    recipients.push({
      id: `excel-${i + 1}`,
      rowIndex: i + 1,
      values,
      selected: true,
    });
  }

  return { columns, selectedColIndex, recipients };
}