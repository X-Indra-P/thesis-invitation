import type { Metadata } from "next";
import { Playfair_Display, Manrope, Caveat } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-serif",
  subsets: ["latin"],
});

const manrope = Manrope({
  variable: "--font-sans",
  subsets: ["latin"],
});

const caveat = Caveat({
  variable: "--font-handwriting",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Akhirnya Nyampe Juga Di Titik Ini - Undangan Sidang Skripsi",
  description: "Undangan Sidang Skripsi Interaktif",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="id"
      suppressHydrationWarning
      className={`${playfair.variable} ${manrope.variable} ${caveat.variable} h-full antialiased`}
    >
      <body
        suppressHydrationWarning
        className="min-h-full flex flex-col bg-[#fbf9f4] text-[#1b1c19] selection:bg-[#8b1e2d] selection:text-white"
      >
        {children}
      </body>
    </html>
  );
}


