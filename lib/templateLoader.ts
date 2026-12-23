export interface LoadedTemplate {
  file: File;
  kind: "image" | "pdf";
  url: string;
  width: number;
  height: number;
  pageCount: number;
}

const MAX_FILE_SIZE_BYTES = 20 * 1024 * 1024; // 20 MB sesuai PRD

// Fungsi utama: menerima File apa saja (Gambar atau PDF), mengembalikan template siap pakai
export async function loadTemplateFile(file: File): Promise<LoadedTemplate> {
  // 1. Validasi ukuran file (kasus T1 di PRD)
  if (file.size > MAX_FILE_SIZE_BYTES) {
    throw new Error(
      "Ukuran file melebihi 20 MB. Ekspor ulang dengan kualitas lebih rendah."
    );
  }

  const fileName = file.name.toLowerCase();
  const isPdf = file.type === "application/pdf" || fileName.endsWith(".pdf");

  if (isPdf) {
    return loadPdfTemplate(file);
  }

  const isSupportedImage =
    file.type === "image/png" ||
    file.type === "image/jpeg" ||
    file.type === "image/webp" ||
    fileName.endsWith(".png") ||
    fileName.endsWith(".jpg") ||
    fileName.endsWith(".jpeg") ||
    fileName.endsWith(".webp");

  if (!isSupportedImage) {
    throw new Error(
      "Format belum didukung. Ekspor desainmu sebagai PNG, JPG, WebP, atau PDF."
    );
  }

  return loadImageTemplate(file);
}

// Jalur A: Memuat file gambar (PNG / JPG / WebP)
function loadImageTemplate(file: File): Promise<LoadedTemplate> {
  return new Promise((resolve, reject) => {
    const previewUrl = URL.createObjectURL(file);
    const img = new Image();

    img.onload = () => {
      resolve({
        file,
        kind: "image",
        url: previewUrl,
        width: img.naturalWidth,
        height: img.naturalHeight,
        pageCount: 1,
      });
    };

    img.onerror = () => {
      URL.revokeObjectURL(previewUrl); // Bersihkan memori jika gagal
      reject(new Error("Gambar rusak atau tidak bisa dibuka oleh browser."));
    };

    img.src = previewUrl;
  });
}

// Jalur B: Memuat PDF halaman 1 dan merendernya jadi gambar preview
async function loadPdfTemplate(file: File): Promise<LoadedTemplate> {
  // Dynamic import: hanya dimuat di browser saat dibutuhkan
  const pdfjsLib = await import("pdfjs-dist");
  pdfjsLib.GlobalWorkerOptions.workerSrc = "/pdf.worker.min.mjs";

  try {
    const arrayBuffer = await file.arrayBuffer();
    const loadingTask = pdfjsLib.getDocument({ data: arrayBuffer });
    const pdf = await loadingTask.promise;

    // Ambil halaman pertama (indeks PDF dimulai dari 1, bukan 0)
    const page = await pdf.getPage(1);
    const baseViewport = page.getViewport({ scale: 1 });

    // Target lebar ~1600px agar preview tajam tapi ringan di memori (kasus T8 di PRD)
    const targetWidth = 1600;
    const scale = Math.min(3, Math.max(1.5, targetWidth / baseViewport.width));
    const viewport = page.getViewport({ scale });

    // Buat kanvas sementara di memori (tidak tampil di layar)
    const canvas = document.createElement("canvas");
    canvas.width = Math.round(viewport.width);
    canvas.height = Math.round(viewport.height);

    const ctx = canvas.getContext("2d");
    if (!ctx) {
      throw new Error("Browser gagal menyiapkan area gambar untuk PDF.");
    }

    // Lukis halaman 1 PDF ke kanvas sementara
    await page.render({
      canvasContext: ctx,
      canvas,
      viewport,
    }).promise;

    // Ubah kanvas sementara itu menjadi file gambar PNG di memori
    const blob = await new Promise<Blob>((resolve, reject) => {
      canvas.toBlob((result) => {
        if (result) resolve(result);
        else reject(new Error("Gagal mengubah halaman PDF menjadi gambar preview."));
      }, "image/png");
    });

    // Kosongkan kanvas sementara agar memori laptop/HP tidak penuh
    canvas.width = 0;
    canvas.height = 0;

    const previewUrl = URL.createObjectURL(blob);

    return {
      file,
      kind: "pdf",
      url: previewUrl,
      width: Math.round(viewport.width),
      height: Math.round(viewport.height),
      pageCount: pdf.numPages,
    };
  } catch (err) {
    // Tangkap PDF terkunci password atau rusak (kasus T6 di PRD)
    const message = err instanceof Error ? err.message : String(err);
    if (message.toLowerCase().includes("password")) {
      throw new Error("PDF terkunci password. Buka kuncinya dulu lalu unggah lagi.");
    }
    throw new Error("PDF rusak atau tidak bisa dibaca. Coba ekspor ulang sebagai PNG atau PDF standar.");
  }
}