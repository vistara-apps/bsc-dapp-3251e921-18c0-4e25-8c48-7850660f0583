import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Providers } from "./providers";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "AlphaBeacon - AI-Driven Crypto Insights for BSC",
  description: "Discover 100x potential BEP20 tokens with AI-powered analysis on Binance Smart Chain",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.className} bg-bg text-text-light antialiased`}>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
