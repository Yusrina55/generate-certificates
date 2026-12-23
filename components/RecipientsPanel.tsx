"use client";

import React from "react";
import { Users, TriangleAlert } from "lucide-react";

interface RecipientsPanelProps {
  mode: "manual" | "excel";
  onModeChange: (mode: "manual" | "excel") => void;
  manualText: string;
  onManualTextChange: (text: string) => void;
  recipientCount: number;
  skippedEmptyCount: number;
  excelContent?: React.ReactNode; 
}

export default function RecipientsPanel({
  mode,
  onModeChange,
  manualText,
  onManualTextChange,
  recipientCount,
  skippedEmptyCount,
  excelContent,
}: RecipientsPanelProps) {
  // Deteksi apakah pengguna tidak sengaja menempel tabel Excel (mengandung karakter Tab \t)
  const hasTabWarning = manualText.includes("\t");

  return (
    <div className="bg-surface rounded-2xl border border-line-soft p-6 shadow-sm space-y-4">
      {/* Judul Langkah (2) */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Users className="w-5 h-5 text-blue-600" />
          <h2 className="font-semibold text-lg text-ink">(2) Penerima</h2>
        </div>
        <span className="text-xs font-medium text-blue-600 bg-blue-50 px-2.5 py-1 rounded-lg tabular-nums">
          {recipientCount} nama
        </span>
      </div>

      {/* Kontrol Segmen: Ketik Manual vs Unggah Excel (Sesuai design.md 8.3) */}
      <div
        role="radiogroup"
        aria-label="Sumber data penerima"
        className="grid grid-cols-2 p-0.5 bg-line-soft rounded-[10px]"
      >
        <button
          type="button"
          role="radio"
          aria-checked={mode === "manual"}
          onClick={() => onModeChange("manual")}
          className={`h-9 rounded-[8px] text-sm transition-all cursor-pointer ${
            mode === "manual"
              ? "bg-surface text-ink font-semibold shadow-[0_1px_2px_rgba(0,0,0,0.12)]"
              : "text-ink-2 font-medium hover:text-ink"
          }`}
        >
          Ketik manual
        </button>

        <button
          type="button"
          role="radio"
          aria-checked={mode === "excel"}
          onClick={() => onModeChange("excel")}
          className={`h-9 rounded-[8px] text-sm transition-all cursor-pointer ${
            mode === "excel"
              ? "bg-surface text-ink font-semibold shadow-[0_1px_2px_rgba(0,0,0,0.12)]"
              : "text-ink-2 font-medium hover:text-ink"
          }`}
        >
          Unggah Excel
        </button>
      </div>

      {/* Isi berdasarkan mode terpilih */}
      {mode === "manual" ? (
        <div className="space-y-2">
          <label
            htmlFor="manual-names-input"
            className="block text-sm font-medium text-ink"
          >
            Daftar nama (satu nama per baris)
          </label>

          {/* Penting: text-base (16px) agar iOS Safari tidak otomatis zoom saat diketik! */}
          <textarea
            id="manual-names-input"
            rows={5}
            value={manualText}
            onChange={(e) => onManualTextChange(e.target.value)}
            placeholder={"Budi Santoso, S.Kom.\nSiti Nur'aini, S.Pd.\nDr. Ahmad Fauzi"}
            className="w-full p-3 rounded-[10px] border border-line bg-surface-2 text-ink text-base leading-relaxed placeholder:text-ink-3 focus:border-blue-600 focus:ring-2 focus:ring-blue-100 outline-none transition-all resize-y"
          />

          <div className="flex items-center justify-between text-xs text-ink-2">
            <span>
              {skippedEmptyCount > 0
                ? `${skippedEmptyCount} baris kosong dilewati`
                : "Tekan Enter untuk baris baru"}
            </span>
            <span className="tabular-nums font-medium">{recipientCount} nama terbaca</span>
          </div>

          {/* Peringatan ramah jika user copy-paste banyak kolom dari Excel (kasus D13 di PRD) */}
          {hasTabWarning && (
            <div
              role="status"
              className="flex items-start gap-2.5 p-3 rounded-[14px] bg-[#FFF6D6] text-[#8A5A00] text-xs leading-relaxed"
            >
              <TriangleAlert className="w-4 h-4 shrink-0 mt-0.5" />
              <span>
                Terdeteksi beberapa kolom (tab). Gunakan tab <strong>Unggah Excel</strong> agar tiap kolom bisa dipilih rapi.
              </span>
            </div>
          )}
        </div>
      ) : (
        excelContent
      )}  
    </div>
  );
}