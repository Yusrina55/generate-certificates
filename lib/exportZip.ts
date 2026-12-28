import { ensureFontLoaded } from "@/lib/fonts";

// Ubah teks ke Title Case (misal: "BUDI SANTOSO" -> "Budi Santoso")
function toTitleCase(text: string): string {
  return text
    .toLowerCase()
    .replace(/\b\w/g, (char) => char.toUpperCase());
}

// Sanitasi nama file agar aman dari karakter terlarang Windows/Mac & tidak bentrok
export function buildUniqueFileName(
  rawName: string,
  rowIndex: number,
  ext: "png" | "jpg" | "pdf",
  usedNames: Set<string>
): string {
  const clean = toTitleCase(rawName)
    .normalize("NFC")
    .replace(/[\\/:*?"<>|\x00-\x1f]/g, "-")
    .trim()
    .replace(/\s+/g, "_")
    .replace(/\.+$/, "")
    .slice(0, 80);

  const base = clean ? `sertifikat_${clean}` : `sertifikat_baris-${rowIndex}`;

  let candidate = `${base}.${ext}`;
  let counter = 2;
  while (usedNames.has(candidate.toLowerCase())) {
    candidate = `${base}_${counter}.${ext}`;
    counter++;
  }

  usedNames.add(candidate.toLowerCase());
  return candidate;
}

// Beri napas ke UI thread agar browser tidak macet dan tombol Batal tetap merespons
export function yieldToMain(): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, 0));
}

export interface ExportJobInput {
  imageUrl: string;
  items: { rowIndex: number; name: string }[];
  format: "png" | "jpg";
  xPercent: number;
  yPercent: number;
  fontSizeRatio: number;
  fontId: string;
  bold: boolean;
  color?: string;
}

export async function runImageZipExport(
  job: ExportJobInput,
  signal: AbortSignal,
  onProgress: (done: number, total: number) => void
): Promise<{ blob: Blob; fileName: string }> {
  // Dynamic import JSZip: baru dimuat saat tombol Unduh ditekan
  const JSZip = (await import("jszip")).default;
  const zip = new JSZip();
  const usedNames = new Set<string>();

  // 1. Muat gambar desain & font SEKALI saja sebelum masuk perulangan (loop)
  const [img, fontFamilyCss] = await Promise.all([
    new Promise<HTMLImageElement>((resolve, reject) => {
      const image = new Image();
      image.onload = () => resolve(image);
      image.onerror = () => reject(new Error("Gagal memuat gambar desain untuk ekspor."));
      image.src = job.imageUrl;
    }),
    ensureFontLoaded(job.fontId, job.bold),
  ]);

  // Siapkan satu kanvas offscreen untuk dipakai ulang tiap peserta
  const canvas = document.createElement("canvas");
  canvas.width = img.naturalWidth;
  canvas.height = img.naturalHeight;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Gagal menyiapkan kanvas ekspor.");

  const actualX = (job.xPercent / 100) * canvas.width;
  const actualY = (job.yPercent / 100) * canvas.height;
  const actualFontSize = (job.fontSizeRatio / 1000) * canvas.width;
  const fontWeight = job.bold ? "700" : "400";
  const mimeType = job.format === "jpg" ? "image/jpeg" : "image/png";

  try {
    for (let i = 0; i < job.items.length; i++) {
      if (signal.aborted) {
        throw new DOMException("Ekspor dibatalkan", "AbortError");
      }

      const item = job.items[i];

      // Jika format JPG, isi latar belakang putih dulu (mencegah area transparan PNG jadi hitam)
      if (job.format === "jpg") {
        ctx.fillStyle = "#FFFFFF";
        ctx.fillRect(0, 0, canvas.width, canvas.height);
      } else {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
      }

      // Gambar desain + teks penerima
      ctx.drawImage(img, 0, 0);
      ctx.font = `${fontWeight} ${actualFontSize}px ${fontFamilyCss}`;
      ctx.fillStyle = job.color ?? "#1D1D1F";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      if (item.name) {
        ctx.fillText(item.name, actualX, actualY);
      }

      // Encode kanvas ke file gambar (JPG kualitas 90%)
      const imageBlob = await new Promise<Blob>((resolve, reject) => {
        canvas.toBlob(
          (b) => (b ? resolve(b) : reject(new Error("Gagal membuat file gambar."))),
          mimeType,
          job.format === "jpg" ? 0.9 : undefined
        );
      });

      const fileName = buildUniqueFileName(item.name, item.rowIndex, job.format, usedNames);
      // STORE = tanpa kompresi ulang, karena PNG/JPG sudah terkompresi (jauh lebih cepat!)
      zip.file(fileName, imageBlob, { compression: "STORE" });

      onProgress(i + 1, job.items.length);

      // Setiap 5 sertifikat, beri giliran ke UI agar browser tetap responsif
      if (i % 5 === 0) {
        await yieldToMain();
      }
    }

    const zipBlob = await zip.generateAsync({ type: "blob", streamFiles: true });
    const today = new Date().toISOString().slice(0, 10);
    return { blob: zipBlob, fileName: `certify_${today}.zip` };
  } finally {
    // Bebaskan memori kanvas setelah selesai atau dibatalkan
    canvas.width = 0;
    canvas.height = 0;
  }
}