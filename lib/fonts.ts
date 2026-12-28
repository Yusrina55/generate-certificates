export interface FontOption {
  id: string;
  name: string;
  category: "sans" | "serif" | "script";
  regularUrl: string;
  boldUrl?: string; // Opsional, berjaga-jaga kalau nanti ada font kaligrafi tanpa Bold
  fallback: string;
}

export const FONT_CATALOG: FontOption[] = [
  {
    id: "open-sans",
    name: "Open Sans",
    category: "sans",
    regularUrl: "/fonts/OpenSans-Regular.ttf",
    boldUrl: "/fonts/OpenSans-Bold.ttf",
    fallback: "sans-serif",
  },
  {
    id: "poppins",
    name: "Poppins",
    category: "sans",
    regularUrl: "/fonts/Poppins-Regular.ttf",
    boldUrl: "/fonts/Poppins-Bold.ttf",
    fallback: "sans-serif",
  },
  {
    id: "tinos",
    name: "Tinos (Gaya Times New Roman)",
    category: "serif",
    regularUrl: "/fonts/Tinos-Regular.ttf",
    boldUrl: "/fonts/Tinos-Bold.ttf",
    fallback: "serif",
  },
];

// Cache agar file font yang sudah pernah dimuat tidak diunduh berulang-ulang
const loadedFontKeys = new Set<string>();

// Membuat nama keluarga font unik untuk Canvas (misal: "cert-tinos-bold")
export function getCanvasFontFamily(fontId: string, bold: boolean): string {
  const font = FONT_CATALOG.find((f) => f.id === fontId) ?? FONT_CATALOG[0];
  const useBold = bold && Boolean(font.boldUrl);
  return `cert-${font.id}-${useBold ? "bold" : "regular"}`;
}

export function getFontFileUrl(fontId: string, bold: boolean): string {
  const font = FONT_CATALOG.find((f) => f.id === fontId) ?? FONT_CATALOG[0];
  const useBold = bold && Boolean(font.boldUrl);
  return useBold && font.boldUrl ? font.boldUrl : font.regularUrl;
}

// Memuat file .ttf ke memori browser & menunggu sampai siap dipakai Canvas
export async function ensureFontLoaded(
  fontId: string,
  bold: boolean
): Promise<string> {
  const font = FONT_CATALOG.find((f) => f.id === fontId) ?? FONT_CATALOG[0];
  const useBold = bold && Boolean(font.boldUrl);
  const url = useBold && font.boldUrl ? font.boldUrl : font.regularUrl;
  const familyName = getCanvasFontFamily(font.id, useBold);

  // Jika sudah pernah dimuat sebelumnya, langsung pakai dari cache!
  if (loadedFontKeys.has(familyName)) {
    return `"${familyName}", ${font.fallback}`;
  }

  try {
    const face = new FontFace(familyName, `url(${url})`);
    const loadedFace = await face.load();
    document.fonts.add(loadedFace);
    await document.fonts.ready;
    loadedFontKeys.add(familyName);
    return `"${familyName}", ${font.fallback}`;
  } catch (err) {
    console.warn(`Gagal memuat font ${url}, memakai font cadangan:`, err);
    return font.fallback;
  }
}