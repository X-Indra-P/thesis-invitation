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
  metadataBase: new URL("https://thesis-invitation.vercel.app"),
  title: "Saya akan lawan - Sidang Skripsi",
  description: "Undangan Sidang Skripsi",

  icons: {
    icon: "/dipamancing.jpeg",
    shortcut: "/dipamancing.jpeg",
    apple: "/dipamancing.jpeg",
  },
  openGraph: {
    title: "Saya akan lawan - Sidang Skripsi",
    description: "Undangan Sidang Skripsi",
    images: [
      {
        url: "/dipamancing.jpeg",
        width: 800,
        height: 800,
        alt: "Undangan Sidang Skripsi",
      },
    ],
  },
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


