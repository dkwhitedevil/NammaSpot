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
  title: "ProofCart - Trust-Based Marketplace",
  description: "The World's First Trust-Based Marketplace Built on Proof, Not Opinions",
  keywords: "trust, marketplace, proof, reviews, verification, ai",
  authors: [{ name: "ProofCart Team" }],
  openGraph: {
    title: "ProofCart - Trust-Based Marketplace",
    description: "Replace opinions with verifiable proof in online shopping",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-gray-50">
        {children}
      </body>
    </html>
  );
}
