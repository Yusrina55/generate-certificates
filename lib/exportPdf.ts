import { getFontFileUrl } from "@/lib/fonts";
import { buildUniqueFileName, yieldToMain } from "@/lib/exportZip";

export interface PdfExportJobInput {
  templateKind: "image" | "pdf";
  templateFile: File;
  imageUrl: string; // URL gambar preview (dipakai jika templateKind === "image")
  items: { rowIndex: number; name: string }[];
  xPercent: number;
  yPercent: number;
  fontSizeRatio: number;
  fontId: string;
  bold: boolean;
  color?: string;
}

// Konversi "#1D1D1F" -> { r, g, b } rentang 0..1 untuk pdf-lib
function hexToRgbValues(hex: string): { r: number; g: number; b: number } {
  const clean = hex.replace("#", "");
  const r = parseInt(clean.slice(0, 2), 16) / 255;
  const g = parseInt(clean.slice(2, 4), 16) / 255;
  const b = parseInt(clean.slice(4, 6), 16) / 255;
  return {
    r: Number.isFinite(r) ? r : 0.11,
    g: Number.isFinite(g) ? g : 0.11,
    b: Number.isFinite(b) ? b : 0.12,
  };
}

// Hitung ukuran halaman PDF (pt) dari dimensi gambar piksel (sesuai PRD 8.4)
function getPdfPageSizeFromImage(widthPx: number, heightPx: number) {
  const ratio = widthPx / heightPx;
  const a4Landscape = 842 / 595;
  const a4Portrait = 595 / 842;

  // Jika rasio mendekati A4 (toleransi 1%), pakai ukuran cetak A4 standar
  if (Math.abs(ratio - a4Landscape) / a4Landscape < 0.01) {
    return { pageWidth: 842, pageHeight: 595 };
  }
  if (Math.abs(ratio - a4Portrait) / a4Portrait < 0.01) {
    return { pageWidth: 595, pageHeight: 842 };
  }

  // Selain A4, konversi piksel -> points dengan asumsi 150 dpi
  return {
    pageWidth: (widthPx * 72) / 150,
    pageHeight: (heightPx * 72) / 150,
  };
}

// Optimasi gambar desain SEKALI saja sebelum loop (batas 2480px + JPEG 0.85)
// Sekaligus mengubah WebP/format lain menjadi JPEG agar pasti bisa masuk ke pdf-lib
async function prepareOptimizedImageBytes(
  imageUrl: string
): Promise<{ bytes: Uint8Array; widthPx: number; heightPx: number }> {
  const img = await new Promise<HTMLImageElement>((resolve, reject) => {
    const image = new Image();
    image.onload = () => resolve(image);
    image.onerror = () => reject(new Error("Gagal memuat gambar desain untuk PDF."));
    image.src = imageUrl;
  });

  const maxSide = 2480;
  const longest = Math.max(img.naturalWidth, img.naturalHeight);
  const scale = longest > maxSide ? maxSide / longest : 1;

  const targetW = Math.round(img.naturalWidth * scale);
  const targetH = Math.round(img.naturalHeight * scale);

  const canvas = document.createElement("canvas");
  canvas.width = targetW;
  canvas.height = targetH;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Gagal menyiapkan kanvas optimasi gambar.");

  // Isi latar putih agar area transparan PNG tidak jadi hitam saat dikonversi ke JPEG
  ctx.fillStyle = "#FFFFFF";
  ctx.fillRect(0, 0, targetW, targetH);
  ctx.drawImage(img, 0, 0, targetW, targetH);

  const blob = await new Promise<Blob>((resolve, reject) => {
    canvas.toBlob(
      (b) => (b ? resolve(b) : reject(new Error("Gagal mengompres gambar untuk PDF."))),
      "image/jpeg",
      0.85
    );
  });

  canvas.width = 0;
  canvas.height = 0;

  return {
    bytes: new Uint8Array(await blob.arrayBuffer()),
    widthPx: targetW,
    heightPx: targetH,
  };
}

// Buang karakter asing/emoji yang tidak ada di font terpilih agar ekspor PDF tidak crash
function sanitizeTextForPdfFont(
  text: string,
  supportedCodePoints: Set<number>
): { safeText: string; wasAdjusted: boolean } {
  let safeText = "";
  let wasAdjusted = false;

  for (const ch of text) {
    const cp = ch.codePointAt(0);
    if (cp !== undefined && supportedCodePoints.has(cp)) {
      safeText += ch;
    } else {
      wasAdjusted = true;
    }
  }

  return { safeText, wasAdjusted };
}

export async function runPdfZipExport(
  job: PdfExportJobInput,
  signal: AbortSignal,
  onProgress: (done: number, total: number) => void
): Promise<{ blob: Blob; fileName: string; adjustedCount: number }> {
  // Dynamic import pustaka berat hanya saat tombol Unduh ditekan
  const [{ default: JSZip }, { PDFDocument, rgb }, fontkitModule] =
    await Promise.all([
      import("jszip"),
      import("pdf-lib"),
      import("@pdf-lib/fontkit"),
    ]);
  const fontkit = fontkitModule.default;

  const zip = new JSZip();
  const usedNames = new Set<string>();
  let adjustedCount = 0;

  // 1. Ambil file font .ttf SEKALI saja
  const fontUrl = getFontFileUrl(job.fontId, job.bold);
  const fontResponse = await fetch(fontUrl);
  if (!fontResponse.ok) {
    throw new Error(`File font tidak ditemukan (${fontUrl}).`);
  }
  const fontBytes = await fontResponse.arrayBuffer();

  // 2. Siapkan aset desain SEKALI saja (PDF asli atau gambar teroptimasi)
  const sourcePdfBytes =
    job.templateKind === "pdf" ? await job.templateFile.arrayBuffer() : null;
  const optimizedImage =
    job.templateKind === "image"
      ? await prepareOptimizedImageBytes(job.imageUrl)
      : null;

  const { r, g, b } = hexToRgbValues(job.color ?? "#1D1D1F");
  const textColor = rgb(r, g, b);

  // 3. Buat 1 file PDF per penerima
  for (let i = 0; i < job.items.length; i++) {
    if (signal.aborted) {
      throw new DOMException("Ekspor dibatalkan", "AbortError");
    }

    const item = job.items[i];
    let pdfDoc: Awaited<ReturnType<typeof PDFDocument.create>>;
    let page: ReturnType<typeof pdfDoc.getPages>[number];

    if (sourcePdfBytes) {
      // Desain awal adalah PDF -> muat PDF asli, ambil halaman 1
      pdfDoc = await PDFDocument.load(sourcePdfBytes);
      page = pdfDoc.getPages()[0];
    } else if (optimizedImage) {
      // Desain awal adalah Gambar -> buat halaman baru, tempel gambar
      pdfDoc = await PDFDocument.create();
      const { pageWidth, pageHeight } = getPdfPageSizeFromImage(
        optimizedImage.widthPx,
        optimizedImage.heightPx
      );
      page = pdfDoc.addPage([pageWidth, pageHeight]);
      const embeddedImg = await pdfDoc.embedJpg(optimizedImage.bytes);
      page.drawImage(embeddedImg, {
        x: 0,
        y: 0,
        width: pageWidth,
        height: pageHeight,
      });
    } else {
      throw new Error("Desain sertifikat tidak ditemukan.");
    }

    // Daftarkan fontkit & embed font .ttf dengan subsetting
    pdfDoc.registerFontkit(fontkit);
    const pdfFont = await pdfDoc.embedFont(fontBytes, { subset: true });

    // Hitung koordinat vektor agar identik dengan Preview Canvas
    const { width: pageWidth, height: pageHeight } = page.getSize();
    const actualFontSize = (job.fontSizeRatio / 1000) * pageWidth;

    const supportedChars = new Set(pdfFont.getCharacterSet());
    const { safeText, wasAdjusted } = sanitizeTextForPdfFont(
      item.name,
      supportedChars
    );
    if (wasAdjusted) adjustedCount++;

    if (safeText) {
      const textWidth = pdfFont.widthOfTextAtSize(safeText, actualFontSize);
      const capHeight = pdfFont.heightAtSize(actualFontSize, { descender: false });

      // Rata tengah horizontal + tengah vertikal (membalik sumbu Y dari atas ke bawah)
      const pdfX = (job.xPercent / 100) * pageWidth - textWidth / 2;
      const pdfY = pageHeight - (job.yPercent / 100) * pageHeight - capHeight / 2;

      page.drawText(safeText, {
        x: pdfX,
        y: pdfY,
        size: actualFontSize,
        font: pdfFont,
        color: textColor,
      });
    }

    const pdfOutBytes = await pdfDoc.save();
    const fileName = buildUniqueFileName(item.name, item.rowIndex, "pdf", usedNames);
    zip.file(fileName, pdfOutBytes, { compression: "STORE" });

    onProgress(i + 1, job.items.length);
    if (i % 5 === 0) {
      await yieldToMain();
    }
  }

  const zipBlob = await zip.generateAsync({ type: "blob", streamFiles: true });
  const today = new Date().toISOString().slice(0, 10);
  return { blob: zipBlob, fileName: `certify_${today}.zip`, adjustedCount };
}