import type { Metadata } from "next";
import { Toaster } from "sonner";

import { ThemeScript } from "@/components/theme-script";

import "./globals.css";

export const metadata: Metadata = {
  title: "Kusuma Rasa Kasir",
  description: "Aplikasi kasir restoran berbasis Next.js dan localStorage.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" data-theme="kusuma">
      <body>
        <ThemeScript />
        {children}
        <Toaster richColors position="top-center" />
      </body>
    </html>
  );
}
