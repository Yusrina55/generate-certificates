"use client";

import React, { useRef, useEffect } from "react";
import { ensureFontLoaded } from "@/lib/fonts";

interface CertificateCanvasProps {
  imageUrl: string;
  text: string;
  xpercent: number;
  ypercent: number;
  fontSizeRatio: number;
  fontId: string;
  bold: boolean;
  color?: string;
}

export default function CertificateCanvas({
  imageUrl,
  text,
  xpercent,
  ypercent,
  fontSizeRatio,
  fontId,
  bold,
  color = "#1D1D1F",
}: CertificateCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Mencegah race condition jika user mengganti font dengan cepat berturut-turut
    let cancelled = false;

    const loadImage = new Promise<HTMLImageElement>((resolve, reject) => {
      const img = new Image();
      img.onload = () => resolve(img);
      img.onerror = reject;
      img.src = imageUrl;
    });

    async function draw() {
      try {
        // Tunggu gambar sertifikat DAN file font .ttf selesai dimuat bersamaan
        const [img, fontFamilyCss] = await Promise.all([
          loadImage,
          ensureFontLoaded(fontId, bold),
        ]);

        if (cancelled || !ctx || !canvas) return;

        canvas.width = img.naturalWidth;
        canvas.height = img.naturalHeight;

        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(img, 0, 0);

        const actualX = (xpercent / 100) * canvas.width;
        const actualY = (ypercent / 100) * canvas.height;
        const actualFontSize = (fontSizeRatio / 1000) * canvas.width;

        // Ketebalan sudah diatur oleh file TTF (Regular vs Bold) yang dimuat
        ctx.font = `${actualFontSize}px ${fontFamilyCss}`;
        ctx.fillStyle = color;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";

        if (text) {
          ctx.fillText(text, actualX, actualY);
        }
      } catch (err) {
        console.error("Gagal menggambar kanvas:", err);
      }
    }

    draw();

    return () => {
      cancelled = true;
    };
  }, [imageUrl, text, xpercent, ypercent, fontSizeRatio, fontId, bold, color]);

  return (
    <div className="w-full flex items-center justify-center">
      <canvas
        ref={canvasRef}
        style={{
          maxWidth: "100%",
          maxHeight: "65vh",
          width: "auto",
          height: "auto",
        }}
        className="object-contain rounded-[2px] shadow-[0_1px_2px_rgba(0,0,0,0.08),0_8px_24px_rgba(0,0,0,0.10)]"
      />
    </div>
  );
}