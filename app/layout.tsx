import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Certify - Buat Sertifikat Massal dari Excel",
  description: "Unggah desain sertifikat, masukkan nama dari Excel, unduh satu ZIP. Cepat, privat, dan gratis tanpa login.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body className={`${plusJakartaSans.variable} font-sans antialiased bg-bg text-ink`}>
        {children}
      </body>
    </html>
  );
}