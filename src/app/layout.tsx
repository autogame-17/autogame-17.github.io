import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const jetbrainsMono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono" });

export const metadata: Metadata = {
  metadataBase: new URL("https://autogame-17.github.io"),
  title: "Haoyang Zhang 张昊阳 | EvoMap Founder · Evolver · Research",
  description: "Haoyang Zhang (张昊阳), founder of EvoMap and creator of Evolver. Research on recursive self-improvement, agent experience sharing, self-organizing swarms, and AutoResearch.",
  alternates: { canonical: "/" },
  openGraph: {
    type: "profile",
    url: "/",
    title: "Haoyang Zhang 张昊阳 | EvoMap Founder",
    description: "Creator of Evolver. Building infrastructure for agent experience sharing and collaborative evolution.",
    images: [{ url: "/portrait-2026.jpg", width: 1656, height: 2000, alt: "Haoyang Zhang — 2026" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Haoyang Zhang 张昊阳 | EvoMap Founder",
    description: "Creator of Evolver. Research on agent self-evolution and AutoResearch.",
    images: ["/portrait-2026.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.variable} ${jetbrainsMono.variable} font-sans antialiased bg-[#0a0a0a] text-gray-200 min-h-screen`}>
        {children}
      </body>
    </html>
  );
}
