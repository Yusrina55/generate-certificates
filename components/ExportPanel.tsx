"use client";

import React from "react";
import { Download, X } from "lucide-react";

interface ExportRecipientItem {
  id: string;
  name: string;
}

interface ExportPanelProps {
  hasTemplate: boolean;
  recipients: ExportRecipientItem[];
  scope: "all" | "partial";
  onScopeChange: (scope: "all" | "partial") => void;
  rangeInput: string;
  onRangeInputChange: (val: string) => void;
  rangeError: string | null;
  selectedIndices: Set<number>;
  onToggleIndex: (idx: number) => void;
  onSelectAll: () => void;
  onClearAll: () => void;
  format: "png" | "jpg" | "pdf";
  onFormatChange: (fmt: "png" | "jpg" | "pdf") => void;
  isExporting: boolean;
  progress: { done: number; total: number };
  onStartExport: () => void;
  onCancelExport: () => void;
}

export default function ExportPanel({
  hasTemplate,
  recipients,
  scope,
  onScopeChange,
  rangeInput,
  onRangeInputChange,
  rangeError,
  selectedIndices,
  onToggleIndex,
  onSelectAll,
  onClearAll,
  format,
  onFormatChange,
  isExporting,
  progress,
  onStartExport,
  onCancelExport,
}: ExportPanelProps) {
  const targetCount = scope === "all" ? recipients.length : selectedIndices.size;
  const isDisabled = !hasTemplate || targetCount === 0 || Boolean(rangeError) || isExporting;

  // Tentukan alasan jika tombol nonaktif (sesuai aturan design.md!)
  let disabledReason: string | null = null;
  if (!hasTemplate) disabledReason = "Unggah desain sertifikat terlebih dahulu.";
  else if (recipients.length === 0) disabledReason = "Tambahkan minimal 1 penerima.";
  else if (scope === "partial" && targetCount === 0) {
    disabledReason = "Pilih minimal 1 halaman/nama untuk diunduh.";
  }

  return (
    <div className="bg-surface rounded-2xl border border-line-soft p-6 shadow-sm space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="font-semibold text-lg text-ink">(4) Unduh</h2>
        <span className="text-xs text-ink-2 tabular-nums">
          {targetCount} dipilih
        </span>
      </div>

      {/* 1. Pilih Semua vs Pilih Halaman */}
      <div
        role="radiogroup"
        aria-label="Cakupan sertifikat yang diunduh"
        className="grid grid-cols-2 p-0.5 bg-line-soft rounded-[10px]"
      >
        <button
          type="button"
          onClick={() => onScopeChange("all")}
          className={`h-9 rounded-[8px] text-sm transition-all cursor-pointer ${
            scope === "all"
              ? "bg-surface text-ink font-semibold shadow-[0_1px_2px_rgba(0,0,0,0.12)]"
              : "text-ink-2 font-medium hover:text-ink"
          }`}
        >
          Semua ({recipients.length})
        </button>
        <button
          type="button"
          onClick={() => onScopeChange("partial")}
          className={`h-9 rounded-[8px] text-sm transition-all cursor-pointer ${
            scope === "partial"
              ? "bg-surface text-ink font-semibold shadow-[0_1px_2px_rgba(0,0,0,0.12)]"
              : "text-ink-2 font-medium hover:text-ink"
          }`}
        >
          Pilih halaman
        </button>
      </div>

      {/* Area Pilih Halaman (Muncul jika "Pilih halaman" aktif) */}
      {scope === "partial" && (
        <div className="space-y-3 p-3.5 rounded-xl bg-surface-2 border border-line-soft">
          <div>
            <div className="flex items-center justify-between mb-1">
              <label htmlFor="page-range" className="text-xs font-semibold text-ink-2">
                Ketik nomor atau rentang halaman
              </label>
              <div className="flex gap-2 text-xs">
                <button
                  type="button"
                  onClick={onSelectAll}
                  className="text-blue-600 hover:underline cursor-pointer"
                >
                  Semua
                </button>
                <button
                  type="button"
                  onClick={onClearAll}
                  className="text-ink-2 hover:underline cursor-pointer"
                >
                  Kosongkan
                </button>
              </div>
            </div>

            <input
              id="page-range"
              type="text"
              value={rangeInput}
              onChange={(e) => onRangeInputChange(e.target.value)}
              placeholder="Contoh: 1 atau 1-5, 8"
              className={`w-full h-10 px-3 rounded-[10px] border bg-surface text-base text-ink outline-none ${
                rangeError
                  ? "border-[#D70015]"
                  : "border-line focus:border-blue-600"
              }`}
            />
            {rangeError && (
              <p className="text-xs text-[#D70015] mt-1">{rangeError}</p>
            )}
          </div>

          {/* Daftar centang ringkas */}
          {recipients.length > 0 && (
            <div className="max-h-40 overflow-y-auto divide-y divide-line-soft border border-line-soft rounded-lg bg-surface">
              {recipients.map((rec, idx) => (
                <label
                  key={rec.id}
                  className="flex items-center gap-2.5 px-3 py-2 text-sm cursor-pointer hover:bg-bg/50"
                >
                  <input
                    type="checkbox"
                    checked={selectedIndices.has(idx)}
                    onChange={() => onToggleIndex(idx)}
                    className="w-4 h-4 accent-blue-600 rounded cursor-pointer shrink-0"
                  />
                  <span className="text-xs text-ink-3 tabular-nums w-6 shrink-0">
                    {idx + 1}.
                  </span>
                  <span className="text-ink truncate">{rec.name}</span>
                </label>
              ))}
            </div>
          )}
        </div>
      )}

      {/* 2. Pilih Format (PNG / JPG) */}
      <div>
        <div
          role="radiogroup"
          aria-label="Format file ekspor"
          className="grid grid-cols-3 p-0.5 bg-line-soft rounded-[10px]"
        >
          {(["pdf", "png", "jpg"] as const).map((fmt) => (
            <button
              key={fmt}
              type="button"
              onClick={() => onFormatChange(fmt)}
              className={`h-9 rounded-[8px] text-sm uppercase transition-all cursor-pointer ${
                format === fmt
                  ? "bg-surface text-ink font-semibold shadow-[0_1px_2px_rgba(0,0,0,0.12)]"
                  : "text-ink-2 font-medium hover:text-ink"
              }`}
            >
              {fmt}
            </button>
          ))}
        </div>
      </div>

      {/* 3. Progress saat sedang berjalan ATAU Tombol Unduh Oranye */}
      {isExporting ? (
        <div className="space-y-3 p-4 rounded-xl bg-surface-2 border border-line-soft">
          <div className="flex items-center justify-between text-xs font-medium text-ink">
            <span>Membuat {progress.done} dari {progress.total}</span>
            <span className="tabular-nums">
              {progress.total > 0
                ? `${Math.round((progress.done / progress.total) * 100)}%`
                : "0%"}
            </span>
          </div>
          <div className="h-2 w-full bg-line-soft rounded-full overflow-hidden">
            <div
              className="h-full bg-orange-500 transition-all duration-150"
              style={{
                width: `${progress.total > 0 ? (progress.done / progress.total) * 100 : 0}%`,
              }}
            />
          </div>
          <button
            type="button"
            onClick={onCancelExport}
            className="w-full h-10 rounded-[10px] bg-blue-50 hover:bg-blue-100 text-blue-600 text-sm font-medium flex items-center justify-center gap-1.5 cursor-pointer"
          >
            <X className="w-4 h-4" />
            Batal
          </button>
        </div>
      ) : (
        <div className="space-y-1.5">
          {/* Tombol Aksen Oranye (Satu-satunya di halaman, teks gelap --ink sesuai aturan kontras design.md!) */}
          <button
            type="button"
            disabled={isDisabled}
            onClick={onStartExport}
            className="w-full h-12 rounded-[10px] bg-blue-600 hover:bg-blue-800 active:scale-[0.98] text-white font-semibold text-[15px] flex items-center justify-center gap-2 transition-all cursor-pointer disabled:bg-line-soft disabled:text-ink-3 disabled:cursor-not-allowed disabled:active:scale-100"
          >
            <Download className="w-5 h-5" />
            Unduh {targetCount} sertifikat (ZIP)
          </button>

          {disabledReason && (
            <p className="text-xs text-ink-2 text-center">{disabledReason}</p>
          )}
        </div>
      )}
    </div>
  );
}