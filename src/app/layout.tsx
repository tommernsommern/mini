import type { Metadata, Viewport } from "next";
import { Caveat, Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  weight: ["400", "500", "600", "700", "800", "900"],
});

const caveat = Caveat({
  subsets: ["latin"],
  variable: "--font-hand",
  weight: ["600", "700"],
});

export const metadata: Metadata = {
  title: "Mini — Estimation Rounds",
  description:
    "Guess hard-to-know numbers in 3-question rounds. Pick a category or go allrounder.",
};

export const viewport: Viewport = {
  themeColor: "#e9e6de",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${caveat.variable}`}>{children}</body>
    </html>
  );
}
