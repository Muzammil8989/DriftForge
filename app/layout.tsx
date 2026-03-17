import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";
import Navbar from "./components/Navbar";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const fontDisplay = localFont({
  src: "../public/american-captain-font/AmericanCaptain-MdEY.otf",
  variable: "--font-display",
  display: "swap",
});

export const metadata: Metadata = {
  title: "DriftForge | Performance Drift Cars",
  description:
    "DriftForge builds precision-engineered drift machines with raw power. Explore our lineup of high-performance cars built to dominate every corner.",
  keywords: [
    "drift cars",
    "performance cars",
    "drift machines",
    "high performance",
    "DriftForge",
    "sports cars",
    "900hp",
  ],
  authors: [{ name: "DriftForge" }],
  creator: "DriftForge",
  openGraph: {
    title: "DriftForge | Performance Drift Cars",
    description:
      "Precision engineering meets raw power. Machines built to dominate every corner.",
    url: "https://driftforge.vercel.app",
    siteName: "DriftForge",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "DriftForge | Performance Drift Cars",
    description:
      "Precision engineering meets raw power. Machines built to dominate every corner.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${fontDisplay.variable} antialiased`}
        suppressHydrationWarning
      >
        <Navbar />
        {children}
      </body>
    </html>
  );
}
