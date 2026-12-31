"use client";

import React, { useState, useMemo, useRef, useEffect} from "react";
import { FONT_CATALOG } from "@/lib/fonts";
import TemplateDropzone from "@/components/TemplateDropzone";
import CertificateCanvas from "@/components/CertificateCanvas";
import RecipientsPanel from "@/components/RecipientsPanel";
import { loadTemplateFile, type LoadedTemplate } from "@/lib/templateLoader";
import { RefreshCw, FileImage, Type, ChevronLeft, ChevronRight, TriangleAlert, Lock } from "lucide-react";
import ExcelImporter from "@/components/ExcelImporter";
import {
  readExcelFile,
  extractRecipientsFromMatrix,
  type ParsedWorkbook,
} from "@/lib/excelLoader";
import ExportPanel from "@/components/ExportPanel";
import { parseManualNames, parsePageRange } from "@/lib/recipients";
import { runImageZipExport } from "@/lib/exportZip";
import { runPdfZipExport } from "@/lib/exportPdf";
import ExportSuccessDialog, {type ExportSuccessInfo,} from "@/components/ExportSuccessDialog"; 
import { HexColorPicker } from "react-colorful";

type ColorPickerPopoverProps = {
  value: string;
  onChange: (hex: string) => void;
};

export function ColorPickerPopover({ value, onChange }: ColorPickerPopoverProps) {
  const [open, setOpen] = useState(false);
  const [draftHex, setDraftHex] = useState(value);
  const wrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setDraftHex(value);
  }, [value]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const applyHex = (raw: string) => {
    const normalized = raw.startsWith("#") ? raw : `#${raw}`;
    setDraftHex(normalized);
    if (/^#[0-9A-Fa-f]{6}$/.test(normalized)) {
      onChange(normalized.toUpperCase());
    }
  };

  return (
    <div ref={wrapperRef} className="relative inline-block">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        className="flex items-center gap-2.5 rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm hover:border-slate-400"
      >
        <span
          className="h-5 w-5 rounded border border-slate-300"
          style={{ backgroundColor: value }}
        />
        <span className="font-mono uppercase text-slate-700">{value}</span>
      </button>

      {open && (
        <div className="absolute left-0 z-50 mt-2 w-64 rounded-xl border border-slate-200 bg-white p-3 shadow-xl">
          <HexColorPicker
            color={value}
            onChange={(hex) => {
              const upper = hex.toUpperCase();
              setDraftHex(upper);
              onChange(upper);
            }}
            className="!w-full"
          />

          <div className="mt-3 flex items-center gap-2">
            <span className="text-xs font-medium text-slate-500">HEX</span>
            <input
              type="text"
              value={draftHex}
              onChange={(e) => applyHex(e.target.value)}
              onBlur={() => {
                if (!/^#[0-9A-Fa-f]{6}$/.test(draftHex)) {
                  setDraftHex(value);
                }
              }}
              placeholder="#111827"
              maxLength={7}
              className="w-full rounded-md border border-slate-300 px-2.5 py-1.5 font-mono text-xs uppercase focus:border-slate-900 focus:outline-none"
            />
          </div>
        </div>
      )}
    </div>
  );
}

export default function Home() {
  const [template, setTemplate] = useState<LoadedTemplate | null>(null);
  const [isLoadingTemplate, setIsLoadingTemplate] = useState(false);
  const [templateError, setTemplateError] = useState<string | null>(null);
  const [exportScope, setExportScope] = useState<"all" | "partial">("all");
  const [rangeInput, setRangeInput] = useState("1");
  const [manualSelectedIndices, setManualSelectedIndices] = useState<Set<number>>(new Set([0]));
  const [exportFormat, setExportFormat] = useState<"png" | "jpg" | "pdf">("pdf");
  const [isExporting, setIsExporting] = useState(false);
  const [exportProgress, setExportProgress] = useState({ done: 0, total: 0 });
  const abortControllerRef = useRef<AbortController | null>(null);
  const [exportSuccess, setExportSuccess] = useState<ExportSuccessInfo | null>(null);
  const [textColor, setTextColor] = useState("#111827");

  // State Langkah (2): Penerima
  const [recipientMode, setRecipientMode] = useState<"manual" | "excel">("manual");
  const [manualText, setManualText] = useState(
    "Budi Santoso, S.Kom.\nSiti Nur'aini, S.Pd.\nDr. Muhammad Farhan Hidayatullah, M.Kom."
  );
  const [activeIndex, setActiveIndex] = useState(0);
  // State khusus mode Excel
  const [workbook, setWorkbook] = useState<ParsedWorkbook | null>(null);
  const [sheetIndex, setSheetIndex] = useState(0);
  const [hasHeader, setHasHeader] = useState(true);
  const [preferredColIndex, setPreferredColIndex] = useState<number | null>(null);
  const [isLoadingExcel, setIsLoadingExcel] = useState(false);
  const [excelError, setExcelError] = useState<string | null>(null);

  // State Langkah (3): Pengaturan Teks Nama
  const [xPercent, setXPercent] = useState(50);
  const [yPercent, setYPercent] = useState(52);
  const [fontSizeRatio, setFontSizeRatio] = useState(42);

  const [fontId, setFontId] = useState("tinos");
  const [isBold, setIsBold] = useState(true);

  const selectedFont = FONT_CATALOG.find((f) => f.id === fontId) ?? FONT_CATALOG[0];
  const supportsBold = Boolean(selectedFont.boldUrl);

  // Hitung daftar penerima secara otomatis setiap kali manualText berubah (useMemo)
  const manualData = useMemo(() => parseManualNames(manualText), [manualText]);

  const excelData = useMemo(() => {
    if (!workbook) return null;
    const sheet = workbook.sheets[sheetIndex];
    if (!sheet) return null;
    return extractRecipientsFromMatrix(sheet.rows, hasHeader, preferredColIndex);
  }, [workbook, sheetIndex, hasHeader, preferredColIndex]);

  const recipients =
    recipientMode === "manual"
      ? manualData.recipients
      : excelData?.recipients ?? [];

  const skippedEmptyCount =
    recipientMode === "manual" ? manualData.skippedEmptyCount : 0;

  // Nama kunci kolom berubah dinamis: "Nama" di mode manual, atau label kolom di mode Excel
  const activeNameKey =
    recipientMode === "manual"
      ? "Nama"
      : excelData?.columns[excelData.selectedColIndex]?.label ?? "Nama";

  const safeIndex =
    recipients.length === 0 ? 0 : Math.min(activeIndex, recipients.length - 1);
  const activeRecipient = recipients[safeIndex];
  const activeNameText = activeRecipient?.values[activeNameKey] ?? "";

  // Cari indeks penerima dengan nama terpanjang
  const handleSelectLongestName = () => {
    if (recipients.length === 0) return;
    let longestIdx = 0;
    let maxLen = 0;

    recipients.forEach((rec, idx) => {
      const len = (rec.values[activeNameKey] ?? "").length;
      if (len > maxLen) {
        maxLen = len;
        longestIdx = idx;
      }
    });

    setActiveIndex(longestIdx);
  };

  const handleFileSelect = async (file: File) => {
    setTemplateError(null);
    setIsLoadingTemplate(true);

    try {
      const loaded = await loadTemplateFile(file);
      // Kalau sebelumnya sudah ada template, bersihkan URL memori lamanya
      if (template) URL.revokeObjectURL(template.url);
      setTemplate(loaded);
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "Gagal membaca file desain.";
      setTemplateError(message);
    } finally {
      setIsLoadingTemplate(false);
    }
  };

  const handleResetTemplate = () => {
    if (template) URL.revokeObjectURL(template.url);
    setTemplate(null);
    setTemplateError(null);
  };

  const handleExcelSelect = async (file: File) => {
    setExcelError(null);
    setIsLoadingExcel(true);
    try {
      const parsed = await readExcelFile(file);
      setWorkbook(parsed);
      setSheetIndex(0);
      setPreferredColIndex(null);
      setActiveIndex(0);
    } catch (err) {
      setExcelError(err instanceof Error ? err.message : "Gagal membaca file Excel.");
    } finally {
      setIsLoadingExcel(false);
    }
  };

  // Jika rangeInput diisi teks, hitung indeks dari parsePageRange; kalau kosong, pakai centang manual
  const parsedRange = useMemo(
    () => parsePageRange(rangeInput, recipients.length),
    [rangeInput, recipients.length]
  );

  const selectedIndices = useMemo(() => {
    if (rangeInput.trim() !== "") {
      return parsedRange.indices;
    }
    // Pastikan indeks centang manual tidak melewati jumlah penerima saat ini
    const valid = new Set<number>();
    manualSelectedIndices.forEach((idx) => {
      if (idx < recipients.length) valid.add(idx);
    });
    return valid;
  }, [rangeInput, parsedRange.indices, manualSelectedIndices, recipients.length]);

  // Helper untuk mengubah Set indeks kembali menjadi teks rentang rapi (misal "1, 3, 4")
  const handleToggleExportIndex = (idx: number) => {
    const next = new Set(selectedIndices);
    if (next.has(idx)) next.delete(idx);
    else next.add(idx);

    setManualSelectedIndices(next);
    const sortedNumbers = Array.from(next).sort((a, b) => a - b).map((i) => i + 1);
    setRangeInput(sortedNumbers.join(", "));
  };

  const handleStartExport = async () => {
    if (!template) return;

    const targetItems = recipients
      .filter((_, idx) => exportScope === "all" || selectedIndices.has(idx))
      .map((rec) => ({
        rowIndex: rec.rowIndex,
        name: rec.values[activeNameKey] ?? "",
      }));

    if (targetItems.length === 0) return;

    // 1. Jika sebelumnya ada pop-up sisa ekspor lama, bersihkan memori URL-nya dulu
    if (exportSuccess) {
      URL.revokeObjectURL(exportSuccess.downloadUrl);
      setExportSuccess(null);
    }

    const controller = new AbortController();
    abortControllerRef.current = controller;
    setIsExporting(true);
    setExportProgress({ done: 0, total: targetItems.length });

    try {
      // 2. adjustedCount dibuat opsional (?) karena hanya PDF yang punya
      let result: { blob: Blob; fileName: string; adjustedCount?: number };

      if (exportFormat === "pdf") {
        result = await runPdfZipExport(
          {
            templateKind: template.kind,
            templateFile: template.file,
            imageUrl: template.url,
            items: targetItems,
            xPercent,
            yPercent,
            fontSizeRatio,
            fontId,
            bold: supportsBold && isBold,
            color: textColor,
          },
          controller.signal,
          (done, total) => setExportProgress({ done, total })
        );
      } else {
        result = await runImageZipExport(
          {
            imageUrl: template.url,
            items: targetItems,
            format: exportFormat,
            xPercent,
            yPercent,
            fontSizeRatio,
            fontId,
            bold: supportsBold && isBold,
            color: textColor,
          },
          controller.signal,
          (done, total) => setExportProgress({ done, total })
        );
      }

      // 3. Picu unduhan ZIP
      const url = URL.createObjectURL(result.blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = result.fileName;
      a.click();

      // 4. Tampilkan pop-up berhasil (simpan url agar tombol "Unduh lagi" bisa memakainya)
      setExportSuccess({
        count: targetItems.length,
        format: exportFormat,
        fileName: result.fileName,
        adjustedCount: result.adjustedCount ?? 0,
        downloadUrl: url,
      });
    } catch (err) {
      if (err instanceof DOMException && err.name === "AbortError") {
        // Dibatalkan pengguna -> tidak perlu menampilkan pesan error
      } else {
        alert(err instanceof Error ? err.message : "Terjadi kesalahan saat ekspor.");
      }
    } finally {
      setIsExporting(false);
      abortControllerRef.current = null;
    }
  };

  const handleDownloadAgain = () => {
    if (!exportSuccess) return;
    const a = document.createElement("a");
    a.href = exportSuccess.downloadUrl;
    a.download = exportSuccess.fileName;
    a.click();
  };

  const handleCloseSuccessDialog = () => {
    if (exportSuccess) {
      URL.revokeObjectURL(exportSuccess.downloadUrl);
      setExportSuccess(null);
    }
  };

  const [visitorCount, setVisitorCount] = useState<number | null>(null);
    useEffect(() => {
      const countedKey = "certify_visit_counted";
      const namespace = "certify-yusrina-app";
      const key = "visits";

      const alreadyCounted = sessionStorage.getItem(countedKey) === "1";

      // Jika tab ini sudah pernah dihitung -> pakai /get (hanya baca, tidak nambah +1)
      // Jika tab baru -> pakai /hit (nambah +1 sekaligus ambil angka terbaru)
      const endpoint = alreadyCounted
        ? `https://abacus.jasoncameron.dev/get/${namespace}/${key}`
        : `https://abacus.jasoncameron.dev/hit/${namespace}/${key}`;

      if (!alreadyCounted) {
        sessionStorage.setItem(countedKey, "1");
      }

      fetch(endpoint)
        .then((res) => res.json())
        .then((data) => {
          if (typeof data?.value === "number") {
            setVisitorCount(data.value);
          }
        })
        .catch((err) => {
          console.error("Gagal memuat counter:", err);
          // Kalau request /hit gagal, buka lagi kuncinya supaya bisa dicoba ulang
          if (!alreadyCounted) {
            sessionStorage.removeItem(countedKey);
          }
        });
    }, []);


  return (
    <main className="min-h-screen bg-bg">
      {/* Header */}
      <header className="sticky top-0 z-50 h-14 border-b border-line-soft bg-surface/80 backdrop-blur-md px-6 flex items-center justify-between">
        <span className="font-bold text-lg text-ink">Certify</span>
      </header>

      {/* Konten Utama */}
      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="mb-6">
          <h1 className="text-3xl font-bold tracking-tight text-ink">
            Generate Sertifikat dari Template & Excel
          </h1>
          <p className="text-ink-2 mt-1">
            Unggah template sertifikat, masukkan daftar nama atau Excel, lalu unduh semua hasil dalam satu ZIP. Tanpa akun & 100% privat.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[440px_1fr] gap-8 items-start">
          {/* Kolom Kiri: Panel Kontrol */}
          <div className="space-y-6">
            {/* Langkah (1): Desain Sertifikat */}
            <div className="bg-surface rounded-2xl border border-line-soft p-6 shadow-sm">
              <h2 className="font-semibold text-lg text-ink mb-4">(1) Desain Sertifikat</h2>

              {!template ? (
                <div className="space-y-3">
                  <p className="text-sm text-ink-2">
                    {isLoadingTemplate
                      ? "Sedang memproses desain sertifikat..."
                      : "Unggah desain sertifikat terlebih dahulu di sebelah kanan."}
                  </p>

                  {templateError && (
                    <div
                      role="alert"
                      className="flex items-start gap-2.5 p-3 rounded-[14px] bg-[#FFECEE] text-[#D70015] text-xs leading-relaxed"
                    >
                      <TriangleAlert className="w-4 h-4 shrink-0 mt-0.5" />
                      <span>{templateError}</span>
                    </div>
                  )}
                </div>
              ) : (
                <div className="space-y-2.5">
                  {/* Kartu info file yang sudah kamu buat sebelumnya */}
                  <div className="bg-surface-2 border border-line-soft rounded-xl p-4 flex items-center justify-between">
                    <div className="flex items-center gap-3 overflow-hidden">
                      <div className="w-10 h-10 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
                        <FileImage className="w-5 h-5" />
                      </div>
                      <div className="truncate">
                        <p className="text-sm font-medium text-ink truncate">{template.file.name}</p>
                        <p className="text-xs text-ink-2">
                          {template.width} × {template.height} px • {(template.file.size / 1024).toFixed(0)} KB
                        </p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={handleResetTemplate}
                      className="shrink-0 flex items-center gap-1.5 text-xs font-medium text-blue-600 hover:text-blue-700 bg-blue-50 hover:bg-blue-100 px-3 py-2 rounded-lg transition-colors cursor-pointer"
                    >
                      <RefreshCw className="w-3.5 h-3.5" /> Ganti
                    </button>
                  </div>

                  {/* Info tambahan jika PDF punya lebih dari 1 halaman (kasus T5 di PRD) */}
                  {template.kind === "pdf" && template.pageCount > 1 && (
                    <p className="text-xs text-ink-2">
                      PDF memiliki {template.pageCount} halaman. Hanya halaman pertama yang dipakai.
                    </p>
                  )}
                </div>
              )}
            </div>

            {/* Langkah (2): Penerima (Selalu bisa diakses sesuai design.md) */}
            <RecipientsPanel
              mode={recipientMode}
              onModeChange={setRecipientMode}
              manualText={manualText}
              onManualTextChange={setManualText}
              recipientCount={recipients.length}
              skippedEmptyCount={skippedEmptyCount}
              excelContent={
                <ExcelImporter
                  workbook={workbook}
                  sheetIndex={sheetIndex}
                  hasHeader={hasHeader}
                  columns={excelData?.columns ?? []}
                  selectedColIndex={excelData?.selectedColIndex ?? 0}
                  recipientCount={excelData?.recipients.length ?? 0}
                  isLoading={isLoadingExcel}
                  error={excelError}
                  onFileSelect={handleExcelSelect}
                  onReset={() => {
                    setWorkbook(null);
                    setExcelError(null);
                  }}
                  onSheetChange={(idx) => {
                    setSheetIndex(idx);
                    setPreferredColIndex(null); // Reset pilihan kolom saat ganti sheet
                    setActiveIndex(0);
                  }}
                  onHasHeaderChange={(checked) => {
                    setHasHeader(checked);
                    setActiveIndex(0);
                  }}
                  onColumnChange={(colIdx) => {
                    setPreferredColIndex(colIdx);
                    setActiveIndex(0);
                  }}
                />
              }
            />

            {/* Langkah (3): Pengaturan Teks (Aktif jika template sudah diunggah) */}
            {template && (
              <div className="bg-surface rounded-2xl border border-line-soft p-6 shadow-sm space-y-4">
                <div className="flex items-center gap-2 mb-2">
                  <Type className="w-5 h-5 text-blue-600" />
                  <h2 className="font-semibold text-lg text-ink">(3) Pengaturan Teks Nama</h2>
                </div>

                {/* Pilihan Jenis Font */}
                <div>
                  <label
                    htmlFor="font-select"
                    className="block text-xs font-semibold text-ink-2 mb-1.5"
                  >
                    Jenis Huruf (Font)
                  </label>
                  <select
                    id="font-select"
                    value={fontId}
                    onChange={(e) => setFontId(e.target.value)}
                    className="w-full h-11 px-3 rounded-[10px] border border-line bg-surface text-base text-ink focus:border-blue-600 outline-none"
                  >
                    {FONT_CATALOG.map((font) => (
                      <option key={font.id} value={font.id}>
                        {font.name}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Sakelar Tebal (Bold) */}
                <div className="flex items-center justify-between">
                  <label
                    className={`flex items-center gap-2.5 text-sm select-none ${
                      supportsBold ? "text-ink cursor-pointer" : "text-ink-3 cursor-not-allowed"
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={supportsBold && isBold}
                      disabled={!supportsBold}
                      onChange={(e) => setIsBold(e.target.checked)}
                      className="w-4 h-4 accent-blue-600 rounded cursor-pointer disabled:cursor-not-allowed"
                    />
                    <span>Tebal (Bold)</span>
                  </label>

                  {!supportsBold && (
                    <span className="text-xs text-ink-2">Font ini hanya tersedia reguler</span>
                  )}
                </div>

                {/* Slider Posisi X (Horizontal) */}
                <div>
                  <div className="flex justify-between text-xs font-semibold text-ink-2 mb-1.5">
                    <span>Posisi X (Kiri - Kanan)</span>
                    <span className="font-mono text-ink tabular-nums">{xPercent.toFixed(1)}%</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="100"
                    step="0.5"
                    value={xPercent}
                    onChange={(e) => setXPercent(parseFloat(e.target.value))}
                    className="w-full accent-blue-600 cursor-pointer"
                  />
                </div>

                {/* Slider Posisi Y (Vertikal) */}
                <div>
                  <div className="flex justify-between text-xs font-semibold text-ink-2 mb-1.5">
                    <span>Posisi Y (Atas - Bawah)</span>
                    <span className="font-mono text-ink tabular-nums">{yPercent.toFixed(1)}%</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="100"
                    step="0.5"
                    value={yPercent}
                    onChange={(e) => setYPercent(parseFloat(e.target.value))}
                    className="w-full accent-blue-600 cursor-pointer"
                  />
                </div>

                {/* Slider Ukuran Huruf */}
                <div>
                  <div className="flex justify-between text-xs font-semibold text-ink-2 mb-1.5">
                    <span>Ukuran Huruf</span>
                    <span className="font-mono text-ink tabular-nums">{fontSizeRatio}</span>
                  </div>
                  <input
                    type="range"
                    min="15"
                    max="100"
                    step="1"
                    value={fontSizeRatio}
                    onChange={(e) => setFontSizeRatio(parseInt(e.target.value))}
                    className="w-full accent-blue-600 cursor-pointer"
                  />
                </div>

                {/* Warna Teks */}
                <div>
                  <label className="block text-xs font-semibold text-ink-2 mb-1.5">
                    Warna Teks
                  </label>
                  <ColorPickerPopover value={textColor} onChange={setTextColor} />
                </div>
              </div>
            )}
            <ExportPanel
              hasTemplate={Boolean(template)}
              recipients={recipients.map((r) => ({
                id: r.id,
                name: r.values[activeNameKey] ?? "",
              }))}
              scope={exportScope}
              onScopeChange={setExportScope}
              rangeInput={rangeInput}
              onRangeInputChange={(val) => setRangeInput(val)}
              rangeError={exportScope === "partial" ? parsedRange.error : null}
              selectedIndices={selectedIndices}
              onToggleIndex={handleToggleExportIndex}
              onSelectAll={() => {
                const all = new Set(recipients.map((_, i) => i));
                setManualSelectedIndices(all);
                setRangeInput(recipients.length > 0 ? `1-${recipients.length}` : "");
              }}
              onClearAll={() => {
                setManualSelectedIndices(new Set());
                setRangeInput("");
              }}
              format={exportFormat}
              onFormatChange={setExportFormat}
              isExporting={isExporting}
              progress={exportProgress}
              onStartExport={handleStartExport}
              onCancelExport={() => abortControllerRef.current?.abort()}
            />
          </div>


          {/* Kolom Kanan: Panggung Pratinjau Kanvas */}
          <div className="bg-stage rounded-2xl p-6 min-h-[460px] flex flex-col items-center justify-center border border-line-soft sticky top-20 gap-5">
            {!template ? (
              <TemplateDropzone
                onFileSelect={handleFileSelect}
                onSampleClick={() => alert("Fitur contoh akan segera kita pasang!")}
              />
            ) : (
              <>
                {/* Kanvas Kertas Sertifikat */}
                <CertificateCanvas
                  imageUrl={template.url}
                  text={activeNameText}
                  xpercent={xPercent}
                  ypercent={yPercent}
                  fontSizeRatio={fontSizeRatio}
                  fontId={fontId}
                  bold={supportsBold && isBold}
                  color={textColor}
                />

                {/* Bilah Navigasi Penerima di Bawah Kertas */}
                <div className="w-full max-w-xl flex flex-wrap items-center justify-between gap-3 bg-surface/90 backdrop-blur-sm px-4 py-2.5 rounded-xl border border-line-soft">
                  {recipients.length === 0 ? (
                    <span className="text-xs text-ink-2 mx-auto">
                      Belum ada nama penerima. Ketik nama di Langkah (2).
                    </span>
                  ) : (
                    <>
                      <div className="flex items-center gap-2 min-w-0">
                        <button
                          type="button"
                          onClick={() => setActiveIndex(Math.max(0, safeIndex - 1))}
                          disabled={safeIndex === 0}
                          aria-label="Penerima sebelumnya"
                          className="w-9 h-9 rounded-lg flex items-center justify-center border border-line bg-surface text-ink hover:bg-bg disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer transition-colors"
                        >
                          <ChevronLeft className="w-4 h-4" />
                        </button>

                        <span className="text-sm font-medium text-ink truncate max-w-[200px] sm:max-w-[260px]">
                          {activeNameText}
                        </span>
                        <span className="text-xs text-ink-2 tabular-nums shrink-0">
                          ({safeIndex + 1}/{recipients.length})
                        </span>

                        <button
                          type="button"
                          onClick={() =>
                            setActiveIndex(Math.min(recipients.length - 1, safeIndex + 1))
                          }
                          disabled={safeIndex >= recipients.length - 1}
                          aria-label="Penerima berikutnya"
                          className="w-9 h-9 rounded-lg flex items-center justify-center border border-line bg-surface text-ink hover:bg-bg disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer transition-colors"
                        >
                          <ChevronRight className="w-4 h-4" />
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={handleSelectLongestName}
                        className="h-9 px-3 rounded-lg text-xs font-medium bg-blue-50 text-blue-600 hover:bg-blue-100 transition-colors cursor-pointer shrink-0"
                      >
                        Nama terpanjang
                      </button>
                    </>
                  )}
                </div>
              </>
            )}
        </div>
      </div>
    </div>

    <div className=" px-16 mt-16 py-12 border-t border-line-soft space-y-12">
      {/* 1. Bagian Panduan */}
      <section id="panduan" className="scroll-mt-20 space-y-6">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-ink">
            Cara membuat sertifikat massal
          </h2>
          <p className="text-sm text-ink-2 mt-1">
            Cukup empat langkah singkat tanpa perlu membuat akun atau menginstal aplikasi.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <article className="bg-surface rounded-2xl border border-line-soft p-5 space-y-2">
            <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-blue-50 text-blue-600 text-xs font-semibold">
              1
            </span>
            <h3 className="font-semibold text-base text-ink">
              Siapkan & unggah desain
            </h3>
            <p className="text-sm text-ink-2 leading-relaxed">
              Gunakan desain sertifikat berformat PNG, JPG, WebP, atau PDF 1 halaman dengan area nama yang sudah dikosongkan.
            </p>
          </article>

          <article className="bg-surface rounded-2xl border border-line-soft p-5 space-y-2">
            <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-blue-50 text-blue-600 text-xs font-semibold">
              2
            </span>
            <h3 className="font-semibold text-base text-ink">
              Masukkan daftar nama
            </h3>
            <p className="text-sm text-ink-2 leading-relaxed">
              Ketik nama secara manual per baris, atau unggah file Excel (.xlsx, .xls, .csv) lalu pilih sheet dan kolom nama yang sesuai.
            </p>
          </article>

          <article className="bg-surface rounded-2xl border border-line-soft p-5 space-y-2">
            <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-blue-50 text-blue-600 text-xs font-semibold">
              3
            </span>
            <h3 className="font-semibold text-base text-ink">
              Atur posisi & gaya huruf
            </h3>
            <p className="text-sm text-ink-2 leading-relaxed">
              Geser posisi X dan Y, atur ukuran serta jenis font, lalu periksa hasilnya pada beberapa nama termasuk nama terpanjang.
            </p>
          </article>

          <article className="bg-surface rounded-2xl border border-line-soft p-5 space-y-2">
            <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-blue-50 text-blue-600 text-xs font-semibold">
              4
            </span>
            <h3 className="font-semibold text-base text-ink">
              Pilih halaman & unduh ZIP
            </h3>
            <p className="text-sm text-ink-2 leading-relaxed">
              Pilih semua penerima atau rentang halaman tertentu, lalu unduh hasilnya dalam satu file ZIP berformat PDF vektor, PNG, atau JPG.
            </p>
          </article>
        </div>
      </section>

      {/* 2. Bagian Privasi Singkat */}
      <section
        id="privasi"
        className="scroll-mt-20 bg-surface rounded-2xl border border-line-soft p-6 flex items-start gap-4"
      >
        <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
          <Lock className="w-5 h-5" />
        </div>
        <div className="space-y-1 max-w-2xl">
          <h2 className="font-semibold text-lg text-ink">
            Privasi terjaga: filemu tidak pernah tersimpan di server kami
          </h2>
          <p className="text-sm text-ink-2 leading-relaxed">
            Seluruh proses pembacaan desain sertifikat, daftar nama Excel, hingga pembuatan file PDF atau gambar dilakukan 100% di browser perangkatmu sendiri. Tidak ada dokumen atau data peserta yang diunggah, dikirim, maupun disimpan di server mana pun.
          </p>
        </div>
      </section>

      {/* Footer Sederhana */}
      <footer className="pt-4 border-t border-line-soft flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-ink-2">
        <span>Certify — Generator sertifikat massal di browser.</span>
        <div className="flex items-center gap-3">
          {visitorCount !== null && (
            <span className="tabular-nums font-medium text-ink">
              {visitorCount.toLocaleString("id-ID")} kunjungan
            </span>
          )}
          <span>Semua pemrosesan berjalan secara lokal di perangkatmu.</span>
        </div>
      </footer>
    </div>

      <ExportSuccessDialog
        info={exportSuccess}
        onDownloadAgain={handleDownloadAgain}
        onClose={handleCloseSuccessDialog}
      />
    </main>
  );
}