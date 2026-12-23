"use client";

import React, { useRef } from "react";
import { FileSpreadsheet, Upload, RefreshCw, TriangleAlert } from "lucide-react";
import type { ParsedWorkbook, ExcelColumn } from "@/lib/excelLoader";

interface ExcelImporterProps {
  workbook: ParsedWorkbook | null;
  sheetIndex: number;
  hasHeader: boolean;
  columns: ExcelColumn[];
  selectedColIndex: number;
  recipientCount: number;
  isLoading: boolean;
  error: string | null;
  onFileSelect: (file: File) => void;
  onReset: () => void;
  onSheetChange: (index: number) => void;
  onHasHeaderChange: (checked: boolean) => void;
  onColumnChange: (colIndex: number) => void;
}

export default function ExcelImporter({
  workbook,
  sheetIndex,
  hasHeader,
  columns,
  selectedColIndex,
  recipientCount,
  isLoading,
  error,
  onFileSelect,
  onReset,
  onSheetChange,
  onHasHeaderChange,
  onColumnChange,
}: ExcelImporterProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) onFileSelect(file);
    e.target.value = "";
  };

  return (
    <div className="space-y-4">
      <input
        ref={inputRef}
        type="file"
        accept=".xlsx,.xls,.csv"
        onChange={handleChange}
        className="hidden"
      />

      {error && (
        <div
          role="alert"
          className="flex items-start gap-2.5 p-3 rounded-[14px] bg-[#FFECEE] text-[#D70015] text-xs"
        >
          <TriangleAlert className="w-4 h-4 shrink-0 mt-0.5" />
          <span>{error}</span>
        </div>
      )}

      {!workbook ? (
        <div className="p-5 border border-dashed border-blue-200 bg-blue-50/40 rounded-[14px] text-center space-y-3">
          <FileSpreadsheet className="w-6 h-6 text-blue-600 mx-auto" />
          <div>
            <p className="text-sm font-medium text-ink">
              {isLoading ? "Membaca file Excel..." : "Unggah file Excel atau CSV"}
            </p>
            <p className="text-xs text-ink-2 mt-0.5">Maksimal 5 MB</p>
          </div>
          <button
            type="button"
            disabled={isLoading}
            onClick={() => inputRef.current?.click()}
            className="inline-flex items-center gap-2 h-10 px-4 rounded-[10px] bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium cursor-pointer disabled:opacity-50"
          >
            <Upload className="w-4 h-4" />
            Pilih file Excel
          </button>
        </div>
      ) : (
        <div className="space-y-3.5">
          {/* Info File + Ganti */}
          <div className="bg-surface-2 border border-line-soft rounded-xl p-3 flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 min-w-0">
              <FileSpreadsheet className="w-4 h-4 text-blue-600 shrink-0" />
              <span className="text-sm font-medium text-ink truncate">
                {workbook.fileName}
              </span>
            </div>
            <button
              type="button"
              onClick={onReset}
              className="shrink-0 flex items-center gap-1 text-xs font-medium text-blue-600 hover:text-blue-700 bg-blue-50 px-2.5 py-1.5 rounded-lg cursor-pointer"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              Ganti
            </button>
          </div>

          {/* 1. Pilih Sheet (jika lebih dari 1) */}
          {workbook.sheets.length > 1 && (
            <div>
              <label htmlFor="sheet-select" className="block text-xs font-semibold text-ink-2 mb-1">
                Pilih Sheet
              </label>
              <select
                id="sheet-select"
                value={sheetIndex}
                onChange={(e) => onSheetChange(Number(e.target.value))}
                className="w-full h-11 px-3 rounded-[10px] border border-line bg-surface text-base text-ink focus:border-blue-600 outline-none"
              >
                {workbook.sheets.map((sheet, idx) => (
                  <option key={sheet.name} value={idx}>
                    {sheet.name}
                  </option>
                ))}
              </select>
            </div>
          )}

          {/* 2. Checkbox Header */}
          <label className="flex items-center gap-2.5 text-sm text-ink cursor-pointer select-none">
            <input
              type="checkbox"
              checked={hasHeader}
              onChange={(e) => onHasHeaderChange(e.target.checked)}
              className="w-4 h-4 accent-blue-600 rounded cursor-pointer"
            />
            <span>Baris pertama adalah judul kolom</span>
          </label>

          {/* 3. Pilih Kolom */}
          {columns.length > 0 ? (
            <div>
              <label htmlFor="col-select" className="block text-xs font-semibold text-ink-2 mb-1">
                Kolom Nama
              </label>
              <select
                id="col-select"
                value={selectedColIndex}
                onChange={(e) => onColumnChange(Number(e.target.value))}
                className="w-full h-11 px-3 rounded-[10px] border border-line bg-surface text-base text-ink focus:border-blue-600 outline-none"
              >
                {columns.map((col) => (
                  <option key={col.index} value={col.index}>
                    {col.label}
                  </option>
                ))}
              </select>
              <p className="text-xs text-ink-2 mt-1.5 tabular-nums">
                {recipientCount} nama terbaca
              </p>
            </div>
          ) : (
            <p className="text-xs text-[#8A5A00]">Sheet ini kosong. Coba pilih sheet lain.</p>
          )}
        </div>
      )}
    </div>
  );
}