import type { Metadata } from "next";
import { Fraunces, Plus_Jakarta_Sans, Caveat } from "next/font/google";
import "./globals.css";

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700", "800", "900"],
});

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700", "800"],
});

const caveat = Caveat({
  variable: "--font-caveat",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Hospitelle — Akademi & Pelatihan Perhotelan Standar Bintang Lima",
  description:
    "Platform akselerasi karier perhotelan dan kapal pesiar berstandar industri bintang 5 global (BNSP & ACCSTP) dengan mentoring 1-on-1 praktisi senior.",
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/hospitelle-icon.png", type: "image/png" },
    ],
    apple: "/apple-icon.png",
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
      className={`${fraunces.variable} ${jakarta.variable} ${caveat.variable} scroll-smooth antialiased`}
    >
      <body className="min-h-screen bg-[#FBF8F4] text-[#191B26] font-sans selection:bg-[#5B3FFF]/20 selection:text-[#5B3FFF]">
        {children}
      </body>
    </html>
  );
}
