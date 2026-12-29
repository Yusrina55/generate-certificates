import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Certify - Buat Sertifikat Massal dari Excel Gratis",
  description:
    "Unggah desain sertifikat, masukkan daftar nama atau Excel, lalu unduh semua hasil PDF/PNG dalam satu ZIP. Tanpa akun & 100% diproses di browser.",
  openGraph: {
    title: "Certify - Buat Sertifikat Massal dari Excel Gratis",
    description:
      "Unggah desain sertifikat, masukkan nama dari Excel, unduh satu ZIP. Tanpa akun & 100% privat di browser.",
    type: "website",
    locale: "id_ID",
  },
  twitter: {
    card: "summary_large_image",
    title: "Certify - Buat Sertifikat Massal dari Excel Gratis",
    description:
      "Buat puluhan hingga ratusan sertifikat otomatis dari Excel langsung di browser.",
  },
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