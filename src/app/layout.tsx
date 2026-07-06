import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import Preloader from "./components/Preloader";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  weight: ["400", "700", "900"],
  style: ["normal", "italic"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Recep Usta — İstanbul Kapı & Dolap Montaj Uzmanı",
  description:
    "20 yıllık tecrübeyle İstanbul'un güvenilir montaj ustası. Şeffaf fiyat, temiz teslim. Armut komisyonu yok.",
  openGraph: {
    title: "Recep Usta — İstanbul Kapı & Dolap Montaj Uzmanı",
    description: "20 yıllık tecrübeyle İstanbul'un güvenilir montaj ustası.",
    locale: "tr_TR",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="tr" className={`${inter.variable} ${playfair.variable} scroll-smooth`}>
      <body className="font-sans antialiased bg-[#FDFAF5] text-[#0F0D0A] overflow-x-hidden">
        <Preloader />
        {children}
      </body>
    </html>
  );
}
