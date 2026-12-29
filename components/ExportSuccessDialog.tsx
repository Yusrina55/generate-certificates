"use client";

import React, { useEffect } from "react";
import { CircleCheck, Download, X } from "lucide-react";

export interface ExportSuccessInfo {
  count: number;
  format: "pdf" | "png" | "jpg";
  fileName: string;
  adjustedCount: number;
  downloadUrl: string;
}

interface ExportSuccessDialogProps {
  info: ExportSuccessInfo | null;
  onDownloadAgain: () => void;
  onClose: () => void;
}

export default function ExportSuccessDialog({
  info,
  onDownloadAgain,
  onClose,
}: ExportSuccessDialogProps) {
  // Tutup dialog jika pengguna menekan tombol Escape (Esc)
  useEffect(() => {
    if (!info) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };

    window.addEventListener("keydown", handleKeyDown);
    // Wajib bersihkan listener saat dialog tertutup agar tidak menumpuk di memori
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [info, onClose]);

  if (!info) return null;

  return (
    /* Lapisan gelap di belakang dialog; klik area gelap = tutup */
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 bg-black/35 flex items-center justify-center p-4"
    >
      {/* Kotak Dialog (max 420px, radius 20px, bayangan lembut sesuai design.md) */}
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="export-success-title"
        onClick={(e) => e.stopPropagation()} // Jangan tutup jika klik di dalam kotak dialog
        className="w-full max-w-[420px] bg-surface rounded-[20px] p-6 shadow-[0_12px_40px_rgba(0,0,0,0.18)] space-y-5 relative"
      >
        {/* Tombol silang kecil di pojok kanan atas */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Tutup dialog"
          className="absolute top-4 right-4 w-9 h-9 rounded-lg flex items-center justify-center text-ink-2 hover:text-ink hover:bg-bg cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Ikon Sukses + Ringkasan */}
        <div className="flex flex-col items-center text-center pt-2">
          <div className="w-12 h-12 rounded-full bg-[#E6F4EA] text-[#1A7F37] flex items-center justify-center mb-3">
            <CircleCheck className="w-7 h-7" />
          </div>

          <h3 id="export-success-title" className="text-xl font-semibold text-ink">
            Sertifikat berhasil dibuat
          </h3>

          <p className="text-sm text-ink-2 mt-1.5 leading-relaxed">
            <strong className="text-ink tabular-nums">
              {info.count} sertifikat ({info.format.toUpperCase()})
            </strong>{" "}
            telah diunduh sebagai{" "}
            <span className="font-mono text-xs bg-surface-2 px-1.5 py-0.5 rounded border border-line-soft text-ink">
              {info.fileName}
            </span>
          </p>
        </div>

        {/* Catatan jika ada karakter/emoji yang disesuaikan otomatis pada PDF */}
        {info.adjustedCount > 0 && (
          <div
            role="status"
            className="p-3 rounded-[14px] bg-[#FFF6D6] text-[#8A5A00] text-xs leading-relaxed"
          >
            {info.adjustedCount} nama memiliki karakter atau emoji yang tidak didukung font terpilih sehingga disesuaikan otomatis.
          </div>
        )}

        {/* Tombol Aksi */}
        <div className="flex flex-col sm:flex-row gap-2.5 pt-1">
          <button
            type="button"
            onClick={onDownloadAgain}
            className="flex-1 h-11 px-4 rounded-[10px] bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium flex items-center justify-center gap-2 cursor-pointer transition-colors"
          >
            <Download className="w-4 h-4" />
            Unduh lagi
          </button>

          <button
            type="button"
            onClick={onClose}
            className="h-11 px-5 rounded-[10px] text-blue-600 hover:bg-blue-50 text-sm font-medium cursor-pointer transition-colors"
          >
            Tutup
          </button>
        </div>
      </div>
    </div>
  );
}