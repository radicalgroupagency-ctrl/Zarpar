import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: 'swap',
});

export const metadata: Metadata = {
  title: "ZARPAR — WhatsApp Dashboard",
  description: "Gerenciador de instâncias WhatsApp para o Evolution API e n8n",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt"
      className={`${inter.variable} h-full antialiased dark`}
    >
      <body className="min-h-full flex flex-col font-sans bg-[#011C40] text-[#A7EBF2] bg-gradient-to-br from-[#011C40] via-[#021024] to-[#011C40]">
        {children}
      </body>
    </html>
  );
}
