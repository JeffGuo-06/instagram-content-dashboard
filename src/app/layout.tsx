import type { Metadata } from "next";
import { Playfair_Display, DM_Sans } from "next/font/google";
import "./globals.css";
import Link from "next/link";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "IG Analytics - Video Performance Dashboard",
  description: "Editorial analytics dashboard for Instagram video content",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${playfair.variable} ${dmSans.variable} antialiased bg-[#0a0a0a] text-zinc-100`}
      >
        <nav className="border-b border-zinc-800 bg-black/40 backdrop-blur-xl">
          <div className="mx-auto max-w-7xl px-6 py-4">
            <div className="flex items-center justify-between">
              <Link href="/" className="flex items-center gap-3">
                <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-amber-500 to-amber-700" />
                <span className="font-playfair text-2xl font-semibold text-amber-500">
                  IG Analytics
                </span>
              </Link>
              <div className="flex items-center gap-6">
                <Link
                  href="/dashboard"
                  className="font-dm-sans text-sm font-medium text-zinc-400 transition-colors hover:text-amber-500"
                >
                  Dashboard
                </Link>
                <Link
                  href="/"
                  className="font-dm-sans text-sm font-medium text-zinc-400 transition-colors hover:text-amber-500"
                >
                  Home
                </Link>
              </div>
            </div>
          </div>
        </nav>
        <main>{children}</main>
      </body>
    </html>
  );
}
