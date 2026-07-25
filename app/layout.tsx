import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Krepis — Six ledgers. One honest back office.",
    template: "%s · Krepis",
  },
  description:
    "Krepis is a family of six event-sourced operational kernels, rendered for people through Morphe.",
  openGraph: {
    title: "Krepis — Six ledgers. One honest back office.",
    description:
      "Six bounded sources of operational truth, unified by contract and rendered through Morphe.",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Krepis — Six ledgers. One honest back office.",
    description:
      "Six bounded sources of operational truth, unified by contract and rendered through Morphe.",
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
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
