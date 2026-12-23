"use client";

import React, { useRef } from "react";
import { ImageUp, Lock } from "lucide-react";


interface TemplateDropzoneProps {
  onFileSelect?: (file: File) => void;
  onSampleClick?: () => void;
}

export default function TemplateDropzone({
  onFileSelect,
  onSampleClick,
}: TemplateDropzoneProps) {
  // Referensi ke elemen <input type="file"> tersembunyi
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Menangani ketika pengguna memilih file lewat dialog komputer
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file && onFileSelect) {
      onFileSelect(file);
    }
  };

  // Menangani drag and drop (seret dan lepas file)
  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    const file = e.dataTransfer.files?.[0];
    if (file && onFileSelect) {
      onFileSelect(file);
    }
  };

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault(); // Wajib agar browser mengizinkan 'drop'
  };

  return (
    <div
      onDrop={handleDrop}
      onDragOver={handleDragOver}
      className="w-full h-full min-h-[460px] border-2 border-dashed border-blue-200 bg-blue-50/50 rounded-2xl flex flex-col items-center justify-center p-8 text-center transition-colors hover:border-blue-500 hover:bg-blue-100/50"
    >
      {/* Input file bawaan browser yang kita sembunyikan */}
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleInputChange}
        accept="image/png,image/jpeg,image/webp,application/pdf"
        className="hidden"
      />

      {/* Ikon Unggah */}
      <div className="w-14 h-14 rounded-full bg-blue-50 flex items-center justify-center text-blue-600 mb-4 shadow-sm border border-blue-200">
        <ImageUp className="w-7 h-7" />
      </div>

      {/* Judul & Keterangan */}
      <h3 className="text-lg font-bold text-ink mb-1">
        Tarik desain sertifikat ke sini
      </h3>
      <p className="text-sm text-ink-2 mb-6">
        PNG, JPG, atau PDF (1 halaman), maksimal 20 MB
      </p>

      {/* Tombol Aksi */}
      <div className="flex flex-col sm:flex-row items-center gap-3 mb-6">
        <button
          type="button"
          onClick={() => fileInputRef.current?.click()}
          className="h-11 px-6 rounded-[10px] bg-blue-600 hover:bg-blue-700 active:scale-[0.98] text-white font-medium text-sm transition-all shadow-sm cursor-pointer"
        >
          Pilih file
        </button>
      </div>
    </div>
  );
}